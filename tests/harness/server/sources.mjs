// Resolves what a test asks for ("these widgets or modules, in this locale") into the ordered list of
// classic scripts and style sheets to load, straight from the sources. Runs in Node, inside the
// Vitest server; the browser side asks for it through the `igResolve` command (see plugin.mjs).
//
// The sources are laid over each other the way build/build.mjs does it: a module in `src/` wins over
// the one the xplatform package has under the same name.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { globSync } from 'tinyglobby';
import { jqueryFiles } from './jquery.mjs';

/** The repository root. Every path handed to the browser is relative to it. */
export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');

/**
 * The script sources, highest precedence first. `dir` holds `js/` (and `css/` for `src`): the
 * controls of this repository, open-source and commercial, and the data visualization modules of
 * the xplatform package.
 */
export const SOURCES = [
    { name: 'src', dir: 'src' },
    { name: 'xplat', dir: 'node_modules/@infragistics/ignite-ui-xplatform/Debug' },
];

const CSS_ROOT = 'src/css';

// Module files whose localization file does not follow the `<module>-<locale>.js` naming.
const LOCALE_FILE_NAMES = {
    'infragistics.ui.shared': 'infragistics.shared',
    'infragistics.ui.grid.framework': 'infragistics.ui.grid',
};

// Modules whose structure style sheet is named otherwise than the module.
const STYLE_FILE_NAMES = {
    'infragistics.ui.layoutmanager': 'infragistics.ui.layout',
};

// AMD dependency names that are not files of the product.
const VENDOR = {
    jquery: 'jquery',
    'jquery.js': 'jquery',
    'jquery-ui': 'jquery-ui',
    'jquery-ui.js': 'jquery-ui',
};

/**
 * Third-party libraries the product works with but does not depend on, which a test can ask for
 * with `libraries`: the templating engines it supports next to its own (`templatingEngine: "jsRender"`),
 * and Knockout with its mapping plugin, which pages use to build view models. A module whose AMD
 * wrapper names one of them (the Knockout extensions ask for "knockout") loads it without being asked.
 */
export const LIBRARIES = {
    jsrender: 'node_modules/jsrender/jsrender.js',
    knockout: 'node_modules/knockout/build/output/knockout-latest.debug.js',
    'knockout.mapping': 'node_modules/knockout.mapping/knockout.mapping.js',
};

/** The library each plugin in LIBRARIES extends, which loads with it, before it. */
const PLUGIN_OF = {
    'knockout.mapping': 'knockout',
};

let index;

/**
 * Maps every script of the sources by its lower-cased path under `js/`, without extension
 * (`modules/infragistics.ui.grid.paging`), to its file relative to ROOT. AMD dependencies and file
 * names do not always agree on case (`./infragistics.datasource` is `infragistics.dataSource.js`).
 * Built once per test server: restart watch mode after adding a module file.
 */
export function scriptIndex() {
    if (!index) {
        index = new Map();
        for (const source of SOURCES) {
            const cwd = path.join(ROOT, source.dir, 'js');
            for (const file of globSync('**/*.js', { cwd })) {
                const key = file.slice(0, -3).toLowerCase();
                if (!index.has(key)) {
                    index.set(key, { file: `${source.dir}/js/${file}`, source: source.name });
                }
            }
        }
    }
    return index;
}

let widgets;

/** Maps widget names (`igGridPaging`) to module keys by scanning the `$.widget("ui.…")` calls. */
function widgetIndex() {
    if (!widgets) {
        widgets = new Map();
        for (const [key, { file }] of scriptIndex()) {
            // Widgets live in top-level modules; the xplatform package's large generated files
            // define none, so only its `infragistics.ui.*` wrappers are read.
            if (!/^modules\/[^/]+$/.test(key) || (file.includes('xplatform') && !key.startsWith('modules/infragistics.ui.'))) {
                continue;
            }
            const text = fs.readFileSync(path.join(ROOT, file), 'utf8');
            for (const match of text.matchAll(/\$\.widget\(\s*["']ui\.(\w+)["']/g)) {
                if (!widgets.has(match[1])) {
                    widgets.set(match[1], key);
                }
            }
        }
    }
    return widgets;
}

const dependencyCache = new Map();

/** The `define([…])` dependency lists in the first `size` bytes of a file, in order. */
function defineLists(file, size) {
    const fd = fs.openSync(path.join(ROOT, file), 'r');
    const head = Buffer.alloc(size);
    const length = fs.readSync(fd, head, 0, head.length, 0);
    fs.closeSync(fd);
    return [...head.toString('utf8', 0, length).matchAll(/define\s*\(\s*\[([\s\S]*?)\]/g)]
        .map((match) => [...match[1].matchAll(/["']([^"']+)["']/g)].map((m) => m[1]));
}

/**
 * Reads the dependency list of a module's AMD wrapper: `define([ "./a", "jquery" ], factory)`.
 * Some files of the xplatform package (infragistics.excel_core, infragistics.documents.core_core)
 * start with their locale strings in a wrapper of their own, `define([], factory)`, which can be
 * tens of kilobytes long; the module's own wrapper, with its dependencies, comes after it.
 */
function amdDependencies(key) {
    if (!dependencyCache.has(key)) {
        const { file } = scriptIndex().get(key);
        let [names = []] = defineLists(file, 8192);
        if (names.length === 0) {
            names = defineLists(file, 256 * 1024).find((list) => list.length > 0) ?? [];
        }
        dependencyCache.set(key, names);
    }
    return dependencyCache.get(key);
}

/** Turns a module name as a test writes it into an index key. */
function moduleKey(name) {
    if (/^ig[A-Z]/.test(name)) {
        const key = widgetIndex().get(name);
        if (!key) {
            throw new Error(`No module defines the widget "${name}".`);
        }
        return key;
    }
    let key = name.replace(/\\/g, '/').replace(/\.js$/i, '').toLowerCase();
    if (!key.includes('/')) {
        key = `modules/${key}`;
    }
    if (!scriptIndex().has(key)) {
        throw new Error(`No module "${name}" in the sources (looked for js/${key}.js).`);
    }
    return key;
}

/** Resolves an AMD dependency of `fromKey` to a module key or a vendor library name. */
function resolveDependency(fromKey, name) {
    if (name.startsWith('jquery-ui/')) {
        return { vendor: 'jquery-ui' };
    }
    if (VENDOR[name]) {
        return { vendor: VENDOR[name] };
    }
    if (LIBRARIES[name]) {
        return { library: name };
    }
    if (!name.startsWith('.')) {
        return { external: name };
    }
    // Module keys have no extension, but some modules name a dependency with it
    // (infragistics.templating.advanced asks for "./infragistics.templating.js").
    const key = path.posix.join(path.posix.dirname(fromKey), name.replace(/\.js$/i, '')).toLowerCase();
    if (!scriptIndex().has(key)) {
        throw new Error(`js/${fromKey}.js depends on "${name}", which is in none of the sources.`);
    }
    return { key };
}

/** The localization file of a module for a locale, if there is one. */
function localeKey(key, locale) {
    const dir = path.posix.dirname(key);
    const base = path.posix.basename(key);
    const name = LOCALE_FILE_NAMES[base] ?? base;
    const candidate = `${dir}/i18n/${name}-${locale}`.toLowerCase();
    return scriptIndex().has(candidate) ? candidate : null;
}

/** The structure style sheet of a module: `infragistics.ui.grid.paging` uses `infragistics.ui.grid.css`. */
function styleFor(key) {
    const base = path.posix.basename(key);
    const match = (STYLE_FILE_NAMES[base] ?? base).match(/^infragistics\.ui\.([a-z]+)/);
    if (!match) {
        return null;
    }
    const file = `${CSS_ROOT}/structure/modules/infragistics.ui.${match[1]}.css`;
    return fs.existsSync(path.join(ROOT, file)) ? file : null;
}

/** The style sheets of the modules in `ordered`, with the theme first. */
function stylesFor(ordered, theme) {
    const styles = [];
    if (theme) {
        styles.push(`${CSS_ROOT}/themes/${theme}/infragistics.theme.css`);
    }
    for (const key of ordered) {
        const style = styleFor(key);
        if (style && !styles.includes(style)) {
            styles.push(style);
        }
    }
    return styles.map((file) => `/${file}`);
}

/**
 * The ES module line: what to import from the ES module build. Only the requested modules are
 * named; each module imports what it depends on, jQuery UI included.
 */
function resolveEsModules({ lib, requested, ordered, locale, libraries, theme }) {
    // A module of the build has the same path under esm/ as its source has under js/.
    const url = (key) => `/${lib.esm}/${scriptIndex().get(key).file.replace(/^.*?\/js\//, '')}`;
    // The build puts the English resources into each module. Those of another locale are imported
    // first, as a page does that loads a localization file before the product.
    const localeKeys = locale === 'en' ? [] : ordered.map((key) => localeKey(key, locale)).filter(Boolean);
    return {
        esm: {
            jquery: `/${lib.jquery}`,
            libraries: libraries.map((name) => `/${LIBRARIES[name]}`),
            imports: [...new Set([...localeKeys, ...requested])].map(url),
        },
        scripts: [],
        styles: stylesFor(ordered, theme),
        modules: ordered.map((key) => scriptIndex().get(key)),
    };
}

/**
 * Resolves the lists of combined files (build/bundles.mjs) into the scripts to load, in the order they
 * list them and with no dependency resolution: the page has only what the bundles carry, the way a
 * page with `infragistics.core.js` and `infragistics.dv.js` has it. Entries are `<root>/js/<module>.js`.
 * A listed file that is in none of the sources fails the call, as it fails the build.
 *
 * @param {object} request
 * @param {string[][]} request.bundles The lists of files of the bundles, in the order they are loaded.
 * @param {string[]} [request.then=[]] Modules loaded after the bundles, on their own, such as
 *   `modules/encoding/infragistics.encoding_shift_jis`. Their own dependencies are not loaded.
 * @param {string} [request.locale="en"] Localization to load for the modules of the bundles.
 * @param {string} [request.jquery] jQuery line (see jquery.mjs).
 * @returns {{ scripts: string[] }} URLs relative to the server root, jQuery and jQuery UI first.
 */
export function resolveBundles({ bundles, then = [], locale = 'en', jquery } = {}) {
    const keys = bundles.flat()
        // The combined localization file is made from the localization files of the modules.
        .filter((entry) => !/\/js\/i18n\//.test(entry))
        .map((entry) => {
            const key = entry.slice(entry.indexOf('/js/') + '/js/'.length).replace(/\.js$/i, '').toLowerCase();
            if (!scriptIndex().has(key)) {
                throw new Error(`The bundle lists "${entry}", which is in none of the sources.`);
            }
            return key;
        });
    const lib = jqueryFiles(jquery);
    const files = [
        ...keys.map((key) => localeKey(key, locale)).filter(Boolean),
        ...keys,
        ...then.map(moduleKey),
    ].map((key) => scriptIndex().get(key).file);
    return { scripts: [lib.jquery, lib.jqueryUi, ...new Set(files)].map((file) => `/${file}`) };
}

/**
 * Resolves a test's request into the files to load, in order.
 *
 * @param {object} request
 * @param {string[]} request.modules Widget names (`igGridPaging`) or module names
 *   (`infragistics.ui.grid.paging`, `modules/i18n/regional/infragistics.ui.regional-ja`).
 * @param {string} [request.locale="en"] Localization resources to load for every module.
 * @param {string[]} [request.regional=[]] Extra regional settings (`ja`, `de`, …) to load.
 * @param {string[]} [request.libraries=[]] Third-party libraries to load after jQuery (see LIBRARIES).
 * @param {string|false} [request.theme="infragistics"] Theme folder under css/themes, or false.
 * @param {string} [request.jquery] jQuery line (see jquery.mjs).
 * @returns {{ scripts: string[], styles: string[], modules: { file: string, source: string }[] }}
 *   URLs relative to the server root.
 */
export function resolve({ modules, locale = 'en', regional = [], libraries = [], theme = 'infragistics', jquery } = {}) {
    if (!Array.isArray(modules) || modules.length === 0) {
        throw new Error('Name at least one widget or module to load.');
    }
    for (const name of libraries) {
        if (!LIBRARIES[name]) {
            throw new Error(`Unknown library "${name}". Known: ${Object.keys(LIBRARIES).join(', ')}.`);
        }
    }
    const ordered = [];
    const seen = new Set();
    const vendors = new Set();
    const neededLibraries = new Set(libraries.flatMap((name) => (PLUGIN_OF[name] ? [PLUGIN_OF[name], name] : [name])));
    const visiting = [];

    const visit = (key) => {
        if (seen.has(key)) {
            return;
        }
        if (visiting.includes(key)) {
            throw new Error(`Circular AMD dependency: ${[...visiting, key].join(' -> ')}`);
        }
        visiting.push(key);
        for (const name of amdDependencies(key)) {
            const dep = resolveDependency(key, name);
            if (dep.vendor) {
                vendors.add(dep.vendor);
            } else if (dep.library) {
                neededLibraries.add(dep.library);
            } else if (dep.external) {
                throw new Error(`js/${key}.js depends on "${dep.external}", which the test harness does not provide yet.`);
            } else {
                visit(dep.key);
            }
        }
        visiting.pop();
        seen.add(key);
        ordered.push(key);
    };

    const requested = [
        ...modules.map(moduleKey),
        ...regional.map((code) => moduleKey(`modules/i18n/regional/infragistics.ui.regional-${code}`)),
    ];
    requested.forEach(visit);

    const lib = jqueryFiles(jquery);
    if (lib.esm) {
        return resolveEsModules({ lib, requested, ordered, locale, libraries: [...neededLibraries], theme });
    }

    // jQuery always comes first; jQuery UI when any module in the set asks for it.
    const scripts = [lib.jquery];
    if (vendors.has('jquery-ui')) {
        scripts.push(lib.jqueryUi);
    }
    // Libraries extend the jQuery that is already there ($.templates, $.render), or pick it up
    // when they load (Knockout); the Knockout mapping plugin extends the `ko` of Knockout.
    scripts.push(...[...neededLibraries].map((name) => LIBRARIES[name]));

    // Localization resources go first, the way the combined files carry them.
    const localeKeys = ordered.map((key) => localeKey(key, locale)).filter(Boolean);
    const files = [...new Set([...localeKeys, ...ordered])].map((key) => scriptIndex().get(key));
    scripts.push(...files.map(({ file }) => file));

    return {
        scripts: scripts.map((file) => `/${file}`),
        styles: stylesFor(ordered, theme),
        modules: files,
    };
}
