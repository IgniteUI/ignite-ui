// Loads Ignite UI from its sources into the test page.
//
//   const $ = await loadIgnite({ modules: ['igGridPaging', 'igGridUpdating'] });
//
// The server works out the dependencies of the named widgets or modules from their AMD wrappers,
// in the order the build would combine them, and adds jQuery, jQuery UI, the localization files
// and the structure style sheets they need. See server/sources.mjs.
import { inject } from 'vitest';
import { commands } from 'vitest/browser';

const loaded = new Set();

function addElement(element, url) {
    return new Promise((resolve, reject) => {
        element.addEventListener('load', () => resolve(), { once: true });
        element.addEventListener('error', () => reject(new Error(`Could not load ${url}`)), { once: true });
        document.head.appendChild(element);
    });
}

function loadStyle(url) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = url;
    return addElement(link, url);
}

/**
 * Adds classic scripts that download in parallel and run in the given order. A script that throws
 * while it runs fails the load with that error.
 */
async function loadScripts(urls) {
    const errors = [];
    const onError = (event) => {
        if (urls.some((url) => event.filename?.endsWith(url))) {
            errors.push(event.error ?? new Error(event.message));
            event.preventDefault();
        }
    };
    window.addEventListener('error', onError);
    try {
        await Promise.all(urls.map((url) => {
            const script = document.createElement('script');
            script.src = url;
            script.async = false;
            return addElement(script, url);
        }));
    } finally {
        window.removeEventListener('error', onError);
    }
    if (errors.length) {
        throw errors[0];
    }
}

// The browser's own import(). Vite rewrites an import() it sees and adds a query to the URL, which
// would make the jQuery the specs get another module instance than the one the product imports.
const nativeImport = new Function('url', 'return import(url)');

let esmJQuery;

/**
 * Loads the ES module build (the `4-esm` line): jQuery 4 as an ES module, which the modules find
 * through an import map, as a page without a bundler would set it up. There is no global jQuery
 * while the product modules are set up, so a module that still needs one fails here.
 */
async function loadEsModules({ jquery, libraries, imports }, global) {
    if (!esmJQuery) {
        const map = document.createElement('script');
        map.type = 'importmap';
        map.textContent = JSON.stringify({ imports: { jquery } });
        document.head.appendChild(map);
        esmJQuery = (await nativeImport(jquery)).default;
    }
    const $ = esmJQuery;
    const fresh = (url) => !loaded.has(url) && loaded.add(url);
    const scripts = libraries.filter(fresh);
    if (scripts.length) {
        // The libraries are classic scripts that extend a global jQuery. A page built with a
        // bundler hands them jQuery instead (`require('jsrender')($)`).
        window.jQuery = $;
        await loadScripts(scripts);
    }
    delete window.jQuery;
    delete window.$;
    for (const url of imports.filter(fresh)) {
        await nativeImport(url);
    }
    // The helpers and the specs reach jQuery through the global, so it is there once the product
    // is loaded. tests/spec/esm checks the build with no global jQuery at all (`global: false`).
    if (global) {
        window.jQuery = window.$ = $;
    }
    return $;
}

/**
 * Loads widgets or modules with everything they depend on.
 *
 * @param {object} request
 * @param {string[]} request.modules Widget names (`igGridPaging`) or module file names
 *   (`infragistics.ui.grid.paging`); both resolve to the same file.
 * @param {string} [request.locale="en"] Localization to load for each module (`en`, `ja`, …).
 * @param {string[]} [request.regional] Extra regional settings to load (`ja`, `de`, …).
 * @param {string[]} [request.libraries] Third-party libraries to load after jQuery (`jsrender`).
 * @param {string|false} [request.theme="infragistics"] Theme under css/themes, or false for none.
 * @param {boolean} [request.global=true] On the ES module line only: false leaves the page without
 *   a global jQuery after loading too. The helpers that use `window.jQuery` do not work then.
 * @returns {Promise<JQueryStatic>} The page's jQuery.
 */
export async function loadIgnite({ global = true, ...request } = {}) {
    const { scripts, styles, esm } = await commands.igResolve({ ...request, jquery: inject('jquery') });
    const fresh = (url) => !loaded.has(url) && loaded.add(url);
    await Promise.all(styles.filter(fresh).map(loadStyle));
    if (esm) {
        return loadEsModules(esm, global);
    }
    await loadScripts(scripts.filter(fresh));
    return window.jQuery;
}

/**
 * Loads combined files the way a page with them has it: the files the build puts into each bundle, in
 * the order the bundle lists them, with no dependency resolution, so a module the bundle does not carry
 * is missing, as it is on that page. Use it to check what a bundle carries; `loadIgnite` is for the rest.
 *
 * @param {object} request
 * @param {string[]} request.bundles Bundle names (`core`, `dv`), in the order they are loaded.
 * @param {string[]} [request.then] Modules loaded on their own after the bundles, such as
 *   `modules/encoding/infragistics.encoding_shift_jis`; their dependencies are not loaded.
 * @param {string} [request.locale="en"] Localization of the modules of the bundles.
 * @returns {Promise<JQueryStatic>} The page's jQuery.
 */
export async function loadBundles(request) {
    const { scripts } = await commands.igResolveBundles({ ...request, jquery: inject('jquery') });
    await loadScripts(scripts.filter((url) => !loaded.has(url) && loaded.add(url)));
    return window.jQuery;
}
