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
 * @returns {Promise<JQueryStatic>} The page's jQuery.
 */
export async function loadIgnite(request) {
    const { scripts, styles } = await commands.igResolve({ ...request, jquery: inject('jquery') });
    const fresh = (url) => !loaded.has(url) && loaded.add(url);
    await Promise.all(styles.filter(fresh).map(loadStyle));
    await loadScripts(scripts.filter(fresh));
    return window.jQuery;
}
