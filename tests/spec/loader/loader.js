// Helpers for the igLoader specs: a page that holds only jQuery, jQuery UI and the loader, and a record
// of what a $.ig.loader call added to it.
//
// The loader builds every URL from `scriptPath` and `cssPath`, the `js/` and `css/` folders of the
// shipped package. The test server lays the sources out that way under /product
// (harness/server/product-folder.mjs), with the files loadIgnite would load. The loader skips files
// that are already on the page and what it loaded stays loaded, so each spec file is one scenario: one
// loader call at the top (and a call nested in its `ready` at most), whose record the tests read.
import { inject } from 'vitest';
import { commands } from 'vitest/browser';
import { jqueryFiles } from '../../harness/server/jquery.mjs';

/** Where the loader finds the product: PRODUCT_FOLDER of harness/server/product-folder.mjs. */
export const PRODUCT = { scriptPath: '/product/js/', cssPath: '/product/css/' };

// How long `ready` may take before callLoader gives up, so that a loader that waits forever fails with a
// message. It is no measure of the loader: igTreeGrid.* and igDataChart.* are 78 scripts, which take 2 to 3 s
// on a machine with nothing else to do and took over 10 s in a full run on a busy one.
const TIMEOUT = 60000;

// Scripts and style sheets that have loaded; a classic script fires `load` after it has run. `load`
// does not bubble and never reaches window, so it is caught on the way down at document.
const loaded = new WeakSet();
document.addEventListener('load', ({ target }) => loaded.add(target), true);

function addScript(url) {
    return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = url;
        script.addEventListener('load', () => resolve(), { once: true });
        script.addEventListener('error', () => reject(new Error(`Could not load ${url}`)), { once: true });
        document.head.appendChild(script);
    });
}

/** Loads jQuery and jQuery UI of the tested line, then the loader, the way a page does. Returns `$`. */
export async function loadLoader() {
    const { jquery, jqueryUi } = jqueryFiles(inject('jquery'));
    for (const url of [`/${jquery}`, `/${jqueryUi}`, `${PRODUCT.scriptPath}infragistics.loader.js`]) {
        await addScript(url);
    }
    return window.jQuery;
}

/** A file's path under the product's js/ or css/ folder (`modules/infragistics.util.js`). */
function productPath(element) {
    const { pathname } = new URL(element.src || element.href);
    const folder = element.tagName === 'SCRIPT' ? PRODUCT.scriptPath : PRODUCT.cssPath;
    return pathname.startsWith(folder) ? pathname.slice(folder.length) : pathname;
}

/**
 * Calls `$.ig.loader(options)` with the product's folders and resolves when its `ready` fires, with what
 * the page held at that moment:
 * - `scripts`, `styles`: the scripts and style sheets the call added to <head>, in order, by their
 *   paths under js/ and css/ (`modules/i18n/infragistics.util-en.js`);
 * - `pending`: the scripts it added that had not loaded and run yet;
 * - `links`: the <link> elements of its style sheets, which the loader does not wait for
 *   (see `unloadedStyles`);
 * - `widgets`: the Ignite UI widgets jQuery UI knew (`igGrid`, …);
 * - `errors`: errors thrown in the page while it loaded.
 * `inReady()` runs inside `ready`, for a nested loader call. Rejects when a file the loader asked for
 * does not load (the loader would wait for it forever) or when `ready` does not fire in time.
 */
export function callLoader(options, inReady) {
    const $ = window.jQuery;
    const before = new Set(document.head.children);
    const errors = [];
    const onError = (event) => errors.push(event.error ?? new Error(event.message));
    window.addEventListener('error', onError);
    return new Promise((resolve, reject) => {
        const onFailedFile = ({ target }) => {
            if (target.tagName === 'SCRIPT' || target.tagName === 'LINK') {
                finish();
                reject(new Error(`The loader asked for ${target.src || target.href}, which could not be loaded.`));
            }
        };
        const timer = setTimeout(() => {
            finish();
            reject(new Error(`ready did not fire within ${TIMEOUT} ms.`));
        }, TIMEOUT);
        function finish() {
            clearTimeout(timer);
            window.removeEventListener('error', onError);
            document.removeEventListener('error', onFailedFile, true);
        }
        document.addEventListener('error', onFailedFile, true);
        $.ig.loader({
            ...PRODUCT,
            ...options,
            ready() {
                finish();
                const added = [...document.head.children].filter((element) => !before.has(element));
                const scripts = added.filter(({ tagName }) => tagName === 'SCRIPT');
                const links = added.filter(({ tagName }) => tagName === 'LINK');
                const record = {
                    scripts: scripts.map(productPath),
                    styles: links.map(productPath),
                    pending: scripts.filter((script) => !loaded.has(script)).map(productPath),
                    links,
                    widgets: Object.keys($.ui).filter((name) => /^ig[A-Z]/.test(name)),
                    errors,
                };
                inReady?.();
                resolve(record);
            },
        });
    });
}

/**
 * Checks the order of loaded scripts against the modules' own dependencies: their AMD wrappers, as
 * loadIgnite reads them, and the localization files that go before them. Returns "<script> before
 * <file>" for each file a script depends on that was loaded after it. Files that were not loaded at
 * all are not checked: the loader's resource map can need less than a wrapper names (the en regional
 * settings are built into infragistics.util; the hierarchical grid's wrapper names every grid feature).
 */
export async function dependencyProblems(scripts) {
    const position = new Map(scripts.map((script, index) => [script.toLowerCase(), index]));
    const lists = await Promise.all(scripts.filter((script) => !script.includes('/i18n/')).map(async (script) => {
        const { modules } = await commands.igResolve({ modules: [script], theme: false, jquery: inject('jquery') });
        const own = position.get(script.toLowerCase());
        return modules
            .map(({ file }) => file.slice(file.indexOf('/js/') + '/js/'.length).toLowerCase())
            .filter((file) => position.get(file) > own)
            .map((file) => `${script} before ${file}`);
    }));
    return lists.flat();
}

/** The style sheets of a loader call that have not loaded (yet), by their paths under css/. */
export function unloadedStyles({ links }) {
    return links.filter((link) => !loaded.has(link)).map(productPath);
}

/** The entries that occur more than once. */
export function duplicates(list) {
    return list.filter((item, index) => list.indexOf(item) !== index);
}
