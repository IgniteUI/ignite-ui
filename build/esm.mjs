// ES module build (prototype): the scripts of a built output again as ES modules, in `esm/` next
// to the classic `js/` folder, which is left as it is.
//
//   dist/RELEASE/en/js/modules/infragistics.ui.grid.paging.js      classic script (AMD or globals)
//   dist/RELEASE/en/esm/modules/infragistics.ui.grid.paging.js     the same code as an ES module
//   dist/RELEASE/en/esm/infragistics.lob.js                        imports the modules of the bundle
//   dist/RELEASE/en/esm/controls/grid.js                           imports igGrid and its features
//   dist/RELEASE/esm/vendor/jquery-ui/                             jQuery UI as ES modules, once for the package
//   dist/RELEASE/package.json                                      gets `exports`: "./grid", "./ja/grid", "./jquery-ui", …
//
// Every product script, and every jQuery UI source file, is a UMD wrapper around a factory:
//
//   (function (factory) {
//       if (typeof define === "function" && define.amd) {
//           define(["./infragistics.ui.grid.framework", "./infragistics.ui.editors"], factory);
//       } else {
//           factory(jQuery);
//       }
//   }(function ($) { … }));
//
// Only the wrapper needs a global jQuery; the factory works on the `$` it is given. So the wrapper
// is replaced and the factory is kept character for character:
//
//   import jQuery from "jquery";
//   import "./infragistics.ui.grid.framework.js";
//   import "./infragistics.ui.editors.js";
//   (function ($) { … })(jQuery);
//   export default jQuery;
//
// jQuery UI has no ES module build and upstream does not plan one, so its sources (MIT) are
// converted the same way and shipped with the modules. They are read from the `jquery-ui`
// dependency at build time; nothing of jQuery UI is committed.
//
// A page must have jQuery UI once: a second copy defines the widgets again and replaces what they
// share ($.ui.ddmanager, $.datepicker). So a package has one copy, which the modules of all its
// outputs import, and a path to it for the application that uses jQuery UI itself:
//
//   import '@infragistics/ignite-ui-full/jquery-ui';                    // all of jQuery UI
//   import '@infragistics/ignite-ui-full/jquery-ui/widgets/sortable';   // one module of jquery-ui/ui
//
// A control also gets an entry point, a module that imports what the control needs, and the
// package a short path to it:
//
//   import $ from 'jquery';
//   import '@infragistics/ignite-ui-full/grid';       // dist/RELEASE/en/esm/controls/grid.js
//   import '@infragistics/ignite-ui-full/ja/grid';    // the same with the Japanese resources
//
// The entry points come from the loader's table of resources (`$.ig.dependencies` in
// infragistics.loader.js), which already names every control, its features, its scripts and what
// they depend on. The short paths need `exports` in the package's package.json; the map also lists
// every path the package had before, so those keep resolving.
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'acorn';
import { analyze } from 'eslint-scope';
import { pairNameFromLocale } from './bundles.mjs';
import { expand, readText, writeText } from './fs-utils.mjs';

const JQUERY_UI = './node_modules/jquery-ui/';

// Where jQuery UI goes, relative to a package's folder: one copy for all the outputs of the package.
const VENDOR_JQUERY_UI = 'esm/vendor/jquery-ui/';

// The path a package gives its jQuery UI in `exports`: all of it, and below it every module by the
// path it has under jquery-ui/ui ("./jquery-ui/widgets/sortable").
const JQUERY_UI_PATH = './jquery-ui';

// Where the entry points of the controls go, relative to an output's `esm/` folder.
const CONTROLS = 'controls/';

// Controls the loader still lists although the product does not ship their scripts any more. They
// get no entry point; any other script the loader names and the output does not have is an error.
const NOT_SHIPPED = new Set(['igReportViewer']);

// AMD names of jQuery itself. Every ES module imports it, so these need no import of their own.
const JQUERY_NAMES = new Set(['jquery', 'jquery.js']);

// AMD names of the whole of jQuery UI, as a page that loads jquery-ui.js has it.
const JQUERY_UI_NAMES = new Set(['jquery-ui', 'jquery-ui.js']);

// Libraries a script can depend on that do not work on a page without a global jQuery. A script
// that names one in its AMD wrapper gets no ES module; applications that use it stay on the classic
// scripts. Knockout is published as a script only, and it takes jQuery from `window.jQuery` alone:
// without that global it works without jQuery, so it neither sees the events jQuery triggers nor
// cleans up jQuery's data when it removes elements, and the Knockout extensions need both.
const NO_ES_MODULE = new Set(['knockout']);

// Modules no ES module imports, although a script names them as a dependency. The grid framework
// names the English regional settings. They are the ones the product starts with, and the module
// also makes them current again, which would undo the Japanese settings of the Japanese output or
// the ones an application chose before it imported the grid. The combined files never carried it.
const NOT_IMPORTED = new Set(['modules/i18n/regional/infragistics.ui.regional-en.js']);

// What the globals branch of a wrapper may pass to its factory, and what each is in an ES module.
const FACTORY_ARGUMENTS = {
    jQuery: 'jQuery',
    // The namespace root infragistics.util.js keeps in window.igRoot. It is the page's jQuery.
    igRoot: 'jQuery',
    undefined: 'undefined',
};

// The places that look for a global jQuery while a module is set up. In an ES module the namespace
// root must be the imported jQuery, even when the page has another jQuery in a global. The patterns
// allow for the whitespace and parentheses the minifier removes.
const GLOBAL_JQUERY_LOOKUPS = [
    {
        name: 'infragistics.util.js',
        find: /if\s*\(\s*window\.jQuery\s*!==\s*undefined\s*\|\|\s*typeof jQuery\s*===\s*"function"\s*\)\s*\{\s*window\.igRoot\s*=\s*window\.jQuery\s*\|\|\s*jQuery;?\s*\}/g,
        replace: 'window.igRoot=jQuery;',
    },
    {
        name: 'infragistics.util-<locale>.js',
        find: /if\s*\(\s*window\.\$\s*!==\s*undefined\s*\|\|\s*typeof \$\s*===\s*"function"\s*\)\s*\{\s*window\.igRoot\s*=\s*window\.\$\s*\|\|\s*\$;?\s*\}/g,
        replace: 'window.igRoot=jQuery;',
    },
    {
        name: 'infragistics.util.jquery.js',
        find: /\(?\s*window\.jQuery\s*&&\s*window\.jQuery\.ig\s*\)?\s*\|\|\s*/g,
        replace: '',
    },
];

// Dependency names the sources misspell. An AMD loader fails on them as well; they are corrected
// here until the sources are (two modules of the data visualization package, and
// infragistics.ui.treegrid.multicolumnheaders.js).
const MISSPELLED_DEPENDENCIES = {
    './infragistucs.util.jquery': './infragistics.util.jquery',
    './infragistics.ui.grid.mullticolumnheaders': './infragistics.ui.grid.multicolumnheaders',
};

function children(node) {
    const result = [];
    for (const value of Object.values(node)) {
        if (Array.isArray(value)) {
            result.push(...value.filter((item) => item && typeof item.type === 'string'));
        } else if (value && typeof value.type === 'string') {
            result.push(value);
        }
    }
    return result;
}

function walk(node, visit) {
    if (visit(node) !== false) {
        children(node).forEach((child) => walk(child, visit));
    }
}

/** The names a node reads as variables: `root.jQuery` reads `root`, not `jQuery`. */
function variablesRead(nodes) {
    const names = new Set();
    for (const root of nodes) {
        walk(root, (node) => {
            if (node.type === 'Identifier') {
                names.add(node.name);
            } else if (node.type === 'MemberExpression' && !node.computed) {
                walk(node.object, (inner) => {
                    if (inner.type === 'Identifier') {
                        names.add(inner.name);
                    }
                });
                return false;
            }
            return true;
        });
    }
    return names;
}

/**
 * Reads a top-level statement as a UMD wrapper: a function called at once with a factory, which
 * hands the factory to `define` when there is an AMD loader. Returns null for anything else.
 */
function readWrapper(statement, file) {
    const call = statement.type === 'ExpressionStatement' ? statement.expression : null;
    if (call?.type !== 'CallExpression' || call.callee.type !== 'FunctionExpression') {
        return null;
    }
    const index = call.arguments.findLastIndex((argument) => argument.type === 'FunctionExpression');
    const parameter = call.callee.params[index];
    if (index < 0 || parameter?.type !== 'Identifier') {
        return null;
    }
    const factory = call.arguments[index];
    let defined = false;
    let dependencies = [];
    let fallback = null;
    walk(call.callee.body, (node) => {
        if (node.type !== 'CallExpression' || node.callee.type !== 'Identifier') {
            return true;
        }
        if (node.callee.name === 'define') {
            defined = true;
            const list = node.arguments.find((argument) => argument.type === 'ArrayExpression');
            dependencies = (list?.elements ?? []).map((element) => {
                if (element?.type !== 'Literal' || typeof element.value !== 'string') {
                    throw new Error(`${file}: a dependency of define() is not a string.`);
                }
                return element.value;
            });
            return false;
        }
        if (node.callee.name === parameter.name) {
            // The last call is the globals branch; a CommonJS branch, if any, comes before it.
            fallback = node;
        }
        return true;
    });
    return defined ? { statement, factory, dependencies, fallback } : null;
}

/** The arguments an ES module calls the factory of a wrapper with. */
function factoryArguments({ factory, fallback }, code, file) {
    // What the globals branch passes, when it only names things an ES module has too.
    if (fallback && [...variablesRead(fallback.arguments)].every((name) => name in FACTORY_ARGUMENTS)) {
        return fallback.arguments.map((argument) => {
            const source = code.slice(argument.start, argument.end);
            return argument.type === 'Identifier' ? FACTORY_ARGUMENTS[argument.name] : source;
        });
    }
    // Otherwise by the names of the factory's parameters (jQuery Color: `factory(root.jQuery)`).
    return factory.params.map((parameter) => {
        const value = { $: 'jQuery', jQuery: 'jQuery', undefined: 'undefined' }[parameter.name];
        if (!value) {
            throw new Error(`${file}: cannot tell what the factory parameter "${parameter.name}" is.`);
        }
        return value;
    });
}

// Names an ES module must declare or import before it uses them. A script finds them in globals;
// a page that imports jQuery has no such globals, and `define` there would be another loader's.
const NO_GLOBALS = ['$', 'jQuery', 'ko', 'define'];

/**
 * Checks a generated ES module: it must be valid, must not look jQuery up on `window`, and returns
 * the names it uses without declaring them.
 */
function undeclaredNames(code, file) {
    let module;
    try {
        module = parse(code, { ecmaVersion: 'latest', sourceType: 'module', ranges: true });
    } catch (error) {
        throw new Error(`${file}: the ES module is not valid JavaScript (${error.message}).`, { cause: error });
    }
    walk(module, (node) => {
        if (node.type === 'MemberExpression' && !node.computed && node.object.type === 'Identifier' &&
            node.object.name === 'window' && ['jQuery', '$'].includes(node.property.name)) {
            throw new Error(`${file}: looks for a global jQuery (window.${node.property.name}), which a page ` +
                'that imports jQuery does not have. Add the lookup to GLOBAL_JQUERY_LOOKUPS in build/esm.mjs.');
        }
        return true;
    });
    const scopes = analyze(module, { ecmaVersion: 2022, sourceType: 'module' });
    return new Set(scopes.globalScope.through.map((reference) => reference.identifier.name));
}

/**
 * Turns a script made of UMD wrappers into an ES module.
 *
 * @param {string} code The script.
 * @param {object} options
 * @param {string} options.file The script's name, for error messages.
 * @param {(name: string) => string} options.resolve Turns an AMD dependency name, other than
 *   jQuery's, into the specifier to import.
 * @param {string[]} [options.dependencies] Dependency names no wrapper of the script has. The
 *   module imports them after the ones the wrappers name.
 * @param {string} [options.jquery="jquery"] The specifier jQuery is imported from.
 * @returns {{ code: string, imports: string[], lookups: string[] } | { needs: string }} The module,
 *   the specifiers it imports besides jQuery, and the names of the global jQuery lookups that were
 *   replaced. Or, for a script that gets no ES module, the library it needs (see NO_ES_MODULE).
 */
export function toEsModule(code, { file, resolve, dependencies = [], jquery = 'jquery' }) {
    let ast;
    try {
        ast = parse(code, { ecmaVersion: 'latest', sourceType: 'script' });
    } catch (error) {
        throw new Error(`${file}: not valid JavaScript (${error.message}).`, { cause: error });
    }
    const wrappers = ast.body.map((statement) => readWrapper(statement, file)).filter(Boolean);
    if (!wrappers.length) {
        throw new Error(`${file}: no UMD wrapper found, so it cannot be made an ES module.`);
    }
    const needs = wrappers.flatMap((wrapper) => wrapper.dependencies).find((name) => NO_ES_MODULE.has(name));
    if (needs) {
        return { needs };
    }

    const imports = [];
    const edits = [];
    for (const statement of ast.body) {
        if (statement.directive === 'use strict') {
            // ES modules are always strict.
            edits.push({ start: statement.start, end: statement.end, text: '' });
        }
    }
    const addImport = (name) => {
        const specifier = JQUERY_NAMES.has(name) ? null : resolve(name);
        if (specifier && !imports.includes(specifier)) {
            imports.push(specifier);
        }
    };
    for (const wrapper of wrappers) {
        wrapper.dependencies.forEach(addImport);
        const args = factoryArguments(wrapper, code, file);
        const { statement, factory } = wrapper;
        edits.push({
            start: statement.start,
            end: statement.end,
            text: `(${code.slice(factory.start, factory.end)})(${args.join(', ')});`,
        });
    }
    dependencies.forEach(addImport);
    edits.sort((a, b) => a.start - b.start);

    const lookups = [];
    const render = (outerDollar) => {
        const head = [`import jQuery from ${JSON.stringify(jquery)};`];
        head.push(...imports.map((specifier) => `import ${JSON.stringify(specifier)};`));
        if (outerDollar) {
            head.push('let $ = jQuery;');
        }
        // Leading comments (the license) stay on top; the imports go where the code starts.
        let result = code.slice(0, ast.body[0].start) + head.join('\n') + '\n';
        let position = ast.body[0].start;
        for (const edit of edits) {
            result += code.slice(position, edit.start) + edit.text;
            position = edit.end;
        }
        result += `${code.slice(position).trimEnd()}\nexport default jQuery;\n`;
        lookups.length = 0;
        for (const { name, find, replace } of GLOBAL_JQUERY_LOOKUPS) {
            result = result.replace(find, () => {
                lookups.push(name);
                return replace;
            });
        }
        return result;
    };

    let result = render(false);
    let undeclared = undeclaredNames(result, file);
    if (undeclared.has('$')) {
        // A factory without parameters that uses the page's `$`, as the locale files of the data
        // visualization package do (`$ = $ || {}`). In the module that `$` is the imported jQuery.
        result = render(true);
        undeclared = undeclaredNames(result, file);
    }
    const missing = NO_GLOBALS.filter((name) => undeclared.has(name));
    if (missing.length) {
        throw new Error(`${file}: the ES module would read ${missing.join(', ')} from a global.`);
    }
    return { code: result, imports, lookups: [...lookups] };
}

function relativeSpecifier(from, to) {
    const specifier = path.posix.relative(path.posix.dirname(from), to);
    return specifier.startsWith('.') ? specifier : `./${specifier}`;
}

/**
 * jQuery UI's sources as ES modules, by their path under `ui/`, plus `jquery-ui.js`, which imports
 * all of them the way the combined jquery-ui.js carries them. Converted and minified once.
 */
async function jqueryUiModules(minify) {
    const cwd = `${JQUERY_UI}ui/`;
    const files = expand('**/*.js', { cwd });
    const known = new Set(files);
    const modules = new Map();
    for (const file of files) {
        const resolve = (name) => {
            const target = path.posix.join(path.posix.dirname(file), `${name}.js`);
            if (!name.startsWith('.') || !known.has(target)) {
                throw new Error(`jquery-ui/ui/${file} depends on "${name}", which is not in jquery-ui/ui.`);
            }
            return relativeSpecifier(file, target);
        };
        const { code } = toEsModule(readText(cwd + file), { file: `jquery-ui/ui/${file}`, resolve });
        modules.set(file, await minify(code, `jquery-ui/ui/${file}`));
    }
    // The datepicker localizations are opt-in, as they are next to the combined jquery-ui.js.
    const all = files.filter((file) => !file.startsWith('i18n/'));
    modules.set('jquery-ui.js', 'import jQuery from "jquery";\n' +
        all.map((file) => `import "./${file}";\n`).join('') + 'export default jQuery;\n');
    return modules;
}

const jqueryUiNotice = (version, name) => `jQuery UI ${version} as ES modules
${'='.repeat(`jQuery UI ${version} as ES modules`.length)}

These files are the sources of jQuery UI ${version} (https://jqueryui.com, the "ui" folder of the
"jquery-ui" npm package), converted to ES modules by the Ignite UI for jQuery build. jQuery UI
itself is published as AMD modules and scripts that need a global jQuery.

Only the module wrapper of each file was changed: the AMD "define" call became "import"
statements, and jQuery is imported instead of read from a global. The code inside is unchanged,
apart from whitespace and comments removed by minification.

jquery-ui.js imports every module, like the combined jquery-ui.js of the original package.

The ES modules of Ignite UI for jQuery import these files, in every language of the package. A
page must have jQuery UI only once, so an application that uses jQuery UI itself imports these
files too, by the path the package gives them:

    import "${name}/jquery-ui";                     all of jQuery UI
    import "${name}/jquery-ui/widgets/sortable";    one module, by its path under jquery-ui/ui

jQuery UI is licensed under the MIT license; see LICENSE.txt in this folder.
`;

/**
 * Writes jQuery UI to a package: one copy, which the modules of every output of the package import.
 *
 * @param {string} root The package folder, with a trailing slash (`./dist/RELEASE/`).
 * @param {Map<string, string>} jqueryUi What jqueryUiModules() returned.
 * @returns {number} How many modules were written.
 */
function writeJqueryUi(root, jqueryUi) {
    const folder = root + VENDOR_JQUERY_UI;
    for (const [file, code] of jqueryUi) {
        writeText(folder + file, code);
    }
    const { version } = JSON.parse(readText(`${JQUERY_UI}package.json`));
    const { name } = JSON.parse(readText(`${root}package.json`));
    writeText(`${folder}LICENSE.txt`, readText(`${JQUERY_UI}LICENSE.txt`));
    writeText(`${folder}README.txt`, jqueryUiNotice(version, name));
    // As in the `esm/` folder of an output: the .js files below are ES modules.
    writeText(`${root}esm/package.json`, `${JSON.stringify({ type: 'module' }, null, 2)}\n`);
    return jqueryUi.size;
}

/** The value of a literal in the loader's table; undefined for anything that is computed. */
function literalValue(node) {
    if (node.type === 'Literal') {
        return node.value;
    }
    if (node.type === 'ArrayExpression') {
        return node.elements.map(literalValue);
    }
    if (node.type === 'ObjectExpression') {
        return Object.fromEntries(node.properties.map((property) =>
            [property.key.name ?? property.key.value, literalValue(property.value)]));
    }
    return undefined;
}

/**
 * The loader's table of resources, `$.ig.dependencies` in infragistics.loader.js. An entry names a
 * control, a feature of one (`parentWidget`) or all features of one (`igGrid.*`), with its
 * `scripts` and the entries it depends on.
 */
function readLoaderTable(code, file) {
    let table = null;
    walk(parse(code, { ecmaVersion: 'latest', sourceType: 'script' }), (node) => {
        if (node.type === 'AssignmentExpression' && node.right.type === 'ArrayExpression' &&
            code.slice(node.left.start, node.left.end) === '$.ig.dependencies') {
            table = literalValue(node.right);
        }
        return !table;
    });
    if (!table?.length || table.some((entry) => typeof entry?.widget !== 'string')) {
        throw new Error(`${file}: the loader's table of resources ($.ig.dependencies) was not found.`);
    }
    return table;
}

/** igTreeGrid → tree-grid, igQRCodeBarcode → qr-code-barcode, VisualData → visual-data. */
function shortName(widget) {
    return widget.replace(/^ig(?=[A-Z])/, '')
        .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
        .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
        .toLowerCase();
}

/**
 * The entry points of an output: for every control the loader offers, the modules that make it up,
 * in the order the loader loads them. A control that has features gets all of them, as the loader
 * resource `igGrid.*` does: the features are found by name when a control is created, so nothing
 * can tell which of them an application uses.
 *
 * @param {object} options
 * @param {object[]} options.table What readLoaderTable() returned.
 * @param {string} options.file The loader's name, for error messages.
 * @param {string[]} options.regional The regional settings the combined files of this output carry.
 * @param {(script: string) => string | undefined} options.resolve The ES module of the output for
 *   a script the loader names, if it has one.
 * @returns {Map<string, { widget: string, features: boolean, modules: string[] }>} By short name.
 */
function controlEntryPoints({ table, file, regional, resolve }) {
    // As the loader finds a resource (_findWidgetScriptData): by name, and for a feature by the
    // control it belongs to, because "Filtering" is one module for igGrid and another for igTreeGrid.
    const find = (name, parent) => table.find((entry) => entry.widget === name &&
        (parent === undefined || parent === name || entry.parentWidget?.includes(parent)));

    // As the loader queues scripts (_loadFeatureItem): what an entry depends on, then its own.
    const collect = (entry, scripts, seen) => {
        if (seen.has(entry)) {
            return;
        }
        seen.add(entry);
        for (const { name, parentWidget } of entry.dependency ?? []) {
            const dependency = find(name, parentWidget);
            if (!dependency) {
                throw new Error(`${file}: "${entry.widget}" depends on "${name}", which the loader does not have.`);
            }
            collect(dependency, scripts, seen);
        }
        for (const script of entry.scripts ?? []) {
            scripts.add(script.replace('$path$/', ''));
        }
        // The loader takes the regional settings from its own option. Here they are the ones the
        // combined files of the output carry: none in English, Japanese in the Japanese output.
        if (entry.regional?.length) {
            regional.forEach((script) => scripts.add(script));
        }
    };

    const controls = new Map();
    for (const entry of table) {
        const { widget } = entry;
        if (entry.internal || widget.startsWith('_') || entry.parentWidget !== undefined ||
            widget.endsWith('.*') || NOT_SHIPPED.has(widget)) {
            continue;
        }
        const scripts = new Set();
        const seen = new Set();
        collect(entry, scripts, seen);
        const features = find(`${widget}.*`);
        if (features) {
            collect(features, scripts, seen);
        }
        const missing = [...scripts].filter((script) => !resolve(script));
        if (missing.length) {
            throw new Error(`${file}: the loader names scripts for ${widget} that have no ES module:\n  ${missing.join('\n  ')}`);
        }
        const name = shortName(widget);
        if (!/^[a-z][a-z0-9-]*$/.test(name) || controls.has(name)) {
            throw new Error(`${file}: cannot make a path of its own for ${widget} ("${name}").`);
        }
        if (scripts.size) {
            const modules = [...new Set([...scripts].map(resolve))];
            controls.set(name, { widget, features: Boolean(features), modules });
        }
    }
    return controls;
}

const entryPoint = ({ widget, features, modules }) =>
    `// ${features ? `${widget} and all its features` : widget}: what the loader loads for ` +
    `"${widget}${features ? '.*' : ''}".\n` +
    'import jQuery from "jquery";\n' +
    modules.map((module) => `import "../${module}";\n`).join('') +
    'export default jQuery;\n';

/**
 * Gives a package short paths to the entry points of its controls, by adding `exports` to its
 * package.json: "./grid" for the first language, "./ja/grid" for a named one. Its jQuery UI gets
 * "./jquery-ui", and "./jquery-ui/widgets/sortable" for one module.
 *
 * With `exports`, a path that is not in the map does not resolve any more, in Node and in the
 * bundlers that follow it. So the map also lists everything the package has, by its own path, and
 * the scripts without their extension too, as `require` and the bundlers found them before.
 *
 * @param {object} options
 * @param {string} options.root The package folder, with a trailing slash (`./dist/RELEASE/`).
 * @param {string[]} options.languages The language folders of the package; the first is the one
 *   the paths without a language name.
 * @param {Map<string, string[]>} options.controls The short names of the entry points, by language.
 * @returns {number} How many short paths the package got.
 */
function writePackageExports({ root, languages, controls }) {
    const exports = {};
    const add = (key, target) => {
        // A short path must not take the place of something the package already has.
        if (fs.existsSync(root + key.slice(2)) || key in exports) {
            throw new Error(`${root}package.json: the path "${key}" is taken.`);
        }
        if (!fs.existsSync(root + target.slice(2))) {
            throw new Error(`${root}package.json: "${key}" would point to ${target}, which does not exist.`);
        }
        exports[key] = target;
    };
    // The scripts of a folder, below a path: with their `.js` and without it, as `require` and the
    // bundlers find a script. Among patterns the longest match wins, so a path that ends in .js
    // takes the first pattern and is not given a second extension.
    const addScripts = (key, folder, scripts) => {
        exports[`${key}/*.js`] = `./${folder}/*.js`;
        exports[`${key}/*`] = `./${folder}/*.js`;
        // The second pattern would give a folder an extension too ("./en/js/modules/i18n" would
        // become "./en/js/modules/i18n.js"), and webpack asks for folders: for require.context(),
        // and for an import() whose path is a template literal. An exact path wins over a
        // pattern, so each folder gets one, to itself.
        const subfolders = new Set(scripts.flatMap((file) => {
            const parts = file.split('/').slice(0, -1);
            return parts.map((_, index) => parts.slice(0, index + 1).join('/'));
        }));
        for (const subfolder of [...subfolders].sort()) {
            if (scripts.includes(`${subfolder}.js`)) {
                throw new Error(`${root}${folder} has both the folder ${subfolder} and the script ${subfolder}.js; ` +
                    'the "exports" of the package can keep only one of the two paths.');
            }
            exports[`${key}/${subfolder}`] = `./${folder}/${subfolder}`;
        }
    };
    for (const name of controls.get(languages[0])) {
        add(`./${name}`, `./${languages[0]}/esm/${CONTROLS}${name}.js`);
    }
    for (const language of languages) {
        for (const name of controls.get(language)) {
            add(`./${language}/${name}`, `./${language}/esm/${CONTROLS}${name}.js`);
        }
    }
    const shortPaths = Object.keys(exports).length;

    // jQuery UI, which the package has once, whatever the language: all of it, and each module by
    // the path it has under jquery-ui/ui. The license and the notice keep their own paths.
    add(JQUERY_UI_PATH, `./${VENDOR_JQUERY_UI}jquery-ui.js`);
    addScripts(JQUERY_UI_PATH, VENDOR_JQUERY_UI.slice(0, -1), expand('**/*.js', { cwd: root + VENDOR_JQUERY_UI }));

    // Every folder of classic scripts (en/js, ja/js, debug/js): "pkg/en/js/infragistics.core" has
    // to find infragistics.core.js as before.
    const folders = fs.readdirSync(root, { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && fs.existsSync(`${root}${entry.name}/js`))
        .map((entry) => `${entry.name}/js`);
    for (const folder of folders) {
        const scripts = expand('**/*', { cwd: `${root}${folder}/` });
        const other = scripts.filter((file) => !file.endsWith('.js'));
        if (other.length) {
            throw new Error(`${root}${folder} has files that are not scripts (${other[0]}, …); ` +
                'the "exports" of the package would not find them.');
        }
        addScripts(`./${folder}`, folder, scripts);
    }
    // Everything else by its own path: style sheets, images, the ES modules, package.json.
    exports['./*'] = './*';

    const manifest = JSON.parse(readText(`${root}package.json`));
    manifest.exports = exports;
    writeText(`${root}package.json`, `${JSON.stringify(manifest, null, 2)}\n`);
    return shortPaths;
}

/**
 * The text files of an output's language that no module carries, by the script that needs them.
 *
 * The text of a control is in its module: the build merges each text file of the output's language
 * into the module it belongs to (buildLocaleMergePairs() in bundles.mjs). The barcode's text has no
 * such module, because its file is infragistics.ui.barcode-<language>.js and its scripts are
 * infragistics.barcode_*.js, so it is merged into a file that stays empty. A page gets that text
 * from the combined language file or from the loader, which lists a text file with the script that
 * needs it. ES modules have neither, so the module of that script imports the text.
 *
 * @param {object} options
 * @param {string} options.language The language of the output (`en`, `ja`).
 * @param {string[]} options.files The scripts of the output that are not empty.
 * @param {object[]} options.table What readLoaderTable() returned.
 * @param {string} options.file The loader's name, for error messages.
 * @param {(script: string) => string | undefined} options.resolve The script of the output the
 *   loader names.
 * @returns {Map<string, string[]>}
 */
function textOutsideModules({ language, files, table, file, resolve }) {
    const scripts = new Set(files);
    const suffix = `-${language}.js`;
    const needed = new Map();
    for (const text of files) {
        if (path.posix.dirname(text) !== 'modules/i18n' || !text.endsWith(suffix) ||
            scripts.has(pairNameFromLocale(text, language))) {
            continue;
        }
        const listed = `$localePath$/${path.posix.basename(text).slice(0, -suffix.length)}-$locale$.js`;
        const script = table.find((entry) => entry.locale?.includes(listed))?.scripts?.[0];
        const target = script && resolve(script.replace('$path$/', ''));
        if (!target) {
            throw new Error(`${text} is merged into no module, and the loader (${file}) lists it with no script ` +
                'that needs it, so no ES module would carry this text.');
        }
        needed.set(target, [...(needed.get(target) ?? []), text]);
    }
    return needed;
}

/**
 * Writes the ES modules of one output (`dist/RELEASE/en`, …) to its `esm/` folder, from the
 * finished scripts in its `js/` folder.
 *
 * @param {object} options
 * @param {string} options.output The output folder, with a trailing slash.
 * @param {string} options.language The language of the output (`en`, `ja`).
 * @param {{ dest: string, src: string[] }[]} options.bundles The combined files of this output.
 * @param {Set<string>} options.skip Names of scripts that are not valid JavaScript.
 * @param {Map<string, string>} options.jqueryUi What jqueryUiModules() returned.
 * @param {Map<string, object>} options.cache Converted scripts, shared between the outputs.
 */
function writeOutput({ output, language, bundles, skip, jqueryUi, cache }) {
    const js = `${output}js/`;
    const esm = `${output}esm/`;
    // An output is a folder of its package (dist/RELEASE/en), and jQuery UI is in the package's own
    // `esm/`, so a module finds it by going up past the output's folder.
    const inPackage = `${path.posix.basename(output)}/esm/`;
    const jqueryUiSpecifier = (file, target) => relativeSpecifier(inPackage + file, VENDOR_JQUERY_UI + target);
    // The loader adds script elements and the combined files repeat the modules; neither has a
    // place among ES modules. The combined files become lists of imports below.
    // An empty script has nothing to convert: the build has always written an empty
    // modules/infragistics.ui.barcode.js (see concat() in build.mjs).
    const files = expand(['modules/**/*.js', 'extensions/**/*.js', 'i18n/*.js'], { cwd: js })
        .filter((file) => !skip.has(path.posix.basename(file)) && readText(js + file).trim() !== '');

    // AMD names and file names do not always agree on case, and the generated modules name some
    // dependencies in the wrong folder (the encoding modules), so files are found by lower-cased
    // path first and by lower-cased name second.
    const byPath = new Map(files.map((file) => [file.toLowerCase(), file]));
    const byName = new Map();
    for (const file of files) {
        const name = path.posix.basename(file).toLowerCase();
        byName.set(name, byName.has(name) ? null : file);
    }

    const loader = `${js}infragistics.loader.js`;
    const table = readLoaderTable(readText(loader), loader);
    const texts = textOutsideModules({
        language, files, table, file: loader, resolve: (script) => byPath.get(script.toLowerCase()),
    });

    const lookups = new Set();
    // The scripts that get no ES module, each with the library it needs, and the scripts every
    // other one imports.
    const leftOut = new Map();
    const imported = new Map();
    for (const file of files) {
        const targets = [];
        const resolve = (written) => {
            const name = MISSPELLED_DEPENDENCIES[written] ?? written;
            if (JQUERY_UI_NAMES.has(name)) {
                return jqueryUiSpecifier(file, 'jquery-ui.js');
            }
            if (name.startsWith('jquery-ui/ui/')) {
                const target = `${name.slice('jquery-ui/ui/'.length)}.js`;
                if (!jqueryUi.has(target)) {
                    throw new Error(`${js}${file} depends on "${name}", which jQuery UI does not have.`);
                }
                return jqueryUiSpecifier(file, target);
            }
            if (!name.startsWith('.')) {
                throw new Error(`${js}${file} depends on "${name}", which the ES module build does not know.`);
            }
            const wanted = `${path.posix.join(path.posix.dirname(file), name).replace(/\.js$/i, '')}.js`.toLowerCase();
            const target = byPath.get(wanted) ?? byName.get(path.posix.basename(wanted));
            if (!target) {
                throw new Error(`${js}${file} depends on "${name}", which is not among the scripts.`);
            }
            if (target === file || NOT_IMPORTED.has(target)) {
                return null;
            }
            targets.push(target);
            return relativeSpecifier(file, target);
        };
        const source = readText(js + file);
        // The text a script needs and does not carry, as dependencies of its own. They differ by
        // output, so they are part of what a converted script is cached under.
        const dependencies = (texts.get(file) ?? []).map((text) => relativeSpecifier(file, text));
        const key = [file, ...dependencies, source].join('\0');
        if (!cache.has(key)) {
            cache.set(key, { ...toEsModule(source, { file: js + file, resolve, dependencies }), targets });
        }
        const module = cache.get(key);
        if (module.needs) {
            leftOut.set(file, module.needs);
            continue;
        }
        imported.set(file, module.targets);
        module.lookups.forEach((name) => lookups.add(name));
        writeText(esm + file, module.code);
    }
    // A script that is left out must not be missed: nothing that became a module may import it.
    for (const [file, targets] of imported) {
        const missing = targets.find((target) => leftOut.has(target));
        if (missing) {
            throw new Error(`${js}${file} depends on ${missing}, which gets no ES module because it needs ` +
                `${leftOut.get(missing)}.`);
        }
    }
    const modules = files.filter((file) => !leftOut.has(file));
    const unplaced = [...texts.keys()].find((file) => leftOut.has(file));
    if (unplaced) {
        throw new Error(`${js}${unplaced} gets no ES module because it needs ${leftOut.get(unplaced)}, and it is ` +
            `the one that would import ${texts.get(unplaced).join(', ')}.`);
    }
    // toEsModule() fails on a lookup it does not know. One that is no longer found means the
    // sources changed, and the namespace root may not be the imported jQuery any more.
    const stale = GLOBAL_JQUERY_LOOKUPS.filter(({ name }) => !lookups.has(name));
    if (stale.length) {
        throw new Error(`${esm}: no global jQuery lookup found for ${stale.map(({ name }) => name).join(', ')}. ` +
            'Update GLOBAL_JQUERY_LOOKUPS in build/esm.mjs.');
    }

    // A combined file becomes a module that imports the modules the file combines, in the same
    // order. The locale text and, for trial builds, the licensing module are in every module.
    const regional = new Set();
    for (const { dest, src } of bundles) {
        const names = src.map((file) => file.match(/\/js\/(.+)$/)[1])
            .filter((file) => !file.startsWith('i18n/') && file !== 'modules/licensing.js');
        const missing = names.filter((file) => !modules.includes(file));
        if (missing.length) {
            throw new Error(`${dest} combines modules that have no ES module:\n  ${missing.join('\n  ')}`);
        }
        names.filter((file) => file.startsWith('modules/i18n/regional/')).forEach((file) => regional.add(file));
        writeText(esm + path.posix.basename(dest), 'import jQuery from "jquery";\n' +
            names.map((file) => `import "./${file}";\n`).join('') + 'export default jQuery;\n');
    }

    // An entry point for every control the loader of this output offers.
    const controls = controlEntryPoints({
        table,
        file: loader,
        regional: [...regional],
        // The loader names one script in another case than its file has
        // (infragistics.datachart_domainchart.js), which only a case-insensitive server forgives.
        resolve: (script) => {
            const file = byPath.get(script.toLowerCase());
            return leftOut.has(file) ? undefined : file;
        },
    });
    for (const [name, control] of controls) {
        writeText(`${esm}${CONTROLS}${name}.js`, entryPoint(control));
    }

    // Marks the folder's .js files as ES modules for Node and for bundlers, whatever the package
    // itself says.
    writeText(`${esm}package.json`, `${JSON.stringify({ type: 'module' }, null, 2)}\n`);
    return {
        count: modules.length + bundles.length + controls.size,
        controls: [...controls.keys()],
        leftOut: leftOut.size,
    };
}

/**
 * Adds the ES modules to every output of the build, and to every package its one copy of jQuery UI
 * and the short paths to it and to the entry points.
 *
 * @param {object} options
 * @param {string[]} options.packages Package folders with a trailing slash (`./dist/RELEASE/`).
 * @param {string[]} options.languages The language folders of a package (`en`, `ja`), each an
 *   output. The first is the one the short paths without a language name.
 * @param {object} options.bundles What createBundleConfig() returned.
 * @param {Set<string>} options.skip Names of scripts that are not valid JavaScript.
 * @param {(code: string, file: string) => Promise<string>} options.minify Minifies an ES module.
 * @returns {Promise<{ files: number, paths: number, leftOut: number }>} How many files were written,
 *   how many short paths the packages got, and how many scripts got no ES module (NO_ES_MODULE).
 */
export async function buildEsModules({ packages, languages, bundles, skip, minify }) {
    const jqueryUi = await jqueryUiModules(minify);
    const cache = new Map();
    const result = { files: 0, paths: 0, leftOut: 0 };
    for (const root of packages) {
        const controls = new Map();
        for (const language of languages) {
            const output = `${root}${language}/`;
            const combined = Object.values(bundles.concat)
                .filter((target) => target.src && target.dest.startsWith(`${output}js/`));
            const written = writeOutput({ output, language, bundles: combined, skip, jqueryUi, cache });
            result.files += written.count;
            result.leftOut += written.leftOut;
            controls.set(language, written.controls);
        }
        result.files += writeJqueryUi(root, jqueryUi);
        result.paths += writePackageExports({ root, languages, controls });
    }
    return result;
}
