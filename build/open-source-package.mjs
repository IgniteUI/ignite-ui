// Builds `ignite-ui`, the open-source npm package: the controls LICENSE puts under the Apache
// License 2.0, minified, with their combined files, style sheets and themes.
//
//   npm run build:open-source                       uses the version in package.json, a placeholder (0.0.1)
//   npm run build:open-source -- --version 25.1.3   stamps the given version, as a release does
//
// An empty or malformed --version fails the build instead of falling back to package.json.
//
// Inputs:
//   - the scripts and the `css` folder among the files of `src/` that build/open-source.mjs lists
//   - the package's manifests, build/packages/package.json and bower.json
//   - LICENSE and README.md
//
// Output: dist/ignite-ui, the folder to publish, named after the package. Only that folder is
// removed and written, so the product build's output next to it (build.mjs) stays as it is.
//
// No private package is needed: the data visualization modules are not part of this package.
//
// A commercial file must never get into the package. Three things see to that:
//   - one function reads from `src/`, and it refuses a file build/open-source.mjs does not list;
//   - a combined file is made only from files that are already in the package;
//   - the finished folder is checked file by file before the build reports success.
//
// The order of the steps matters; several of them read what an earlier one wrote.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { replaceAMDWraps } from './bundles.mjs';
import { expand, readText, writeText } from './fs-utils.mjs';
import { OPEN_SOURCE } from './open-source.mjs';
import {
    concat, minifyScripts, minifyStyles, resolveVersion, stamper, step, withDefaultLocale,
} from './steps.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(ROOT);

const SRC = './src/';
const OUT = './dist/ignite-ui/';

// The package's own files. The manifests get the version; the other two are copied. The manifests
// are still where the Grunt build read them.
const MANIFESTS = { 'package.json': './build/packages/package.json', 'bower.json': './bower.json' };
const DOCUMENTS = { 'LICENSE': './LICENSE', 'README.md': './README.md' };

// The languages the controls are translated to. Each gets a file with the text of every control.
const LOCALES = ['bg', 'cs', 'da', 'de', 'en', 'es', 'fr', 'hu', 'it', 'ja', 'nb', 'nl', 'pl', 'pt', 'ro', 'ru', 'sv',
    'tr', 'zh-Hans', 'zh-Hant'];
const localeBundle = (locale) => `js/i18n/infragistics-${locale}.js`;

// The two combined files: their modules, in the order they are combined, and the modules an AMD
// loader has to load first. Both are as the published package has them.
const CORE_LITE = {
    file: 'js/infragistics.core-lite.js',
    modules: [
        'infragistics.util.js',
        'infragistics.util.jquery.js',
        'infragistics.datasource.js',
        'infragistics.templating.js',
        'infragistics.templating.advanced.js',
        'infragistics.ui.widget.js',
        'infragistics.ui.shared.js',
        'infragistics.ui.scroll.js',
    ],
    dependencies: [
        'jquery',
        'jquery-ui',
        'jquery-ui/ui/core',
        'jquery-ui/ui/data',
        'jquery-ui/ui/focusable',
        'jquery-ui/ui/keycode',
        'jquery-ui/ui/tabbable',
        'jquery-ui/ui/version',
        'jquery-ui/ui/widget',
        'jquery-ui/ui/widgets/mouse',
    ],
};
const LOB_LITE = {
    file: 'js/infragistics.lob-lite.js',
    modules: [
        'infragistics.ui.combo.js',
        'infragistics.ui.dialog.js',
        'infragistics.ui.popover.js',
        'infragistics.ui.notifier.js',
        'infragistics.ui.editors.js',
        'infragistics.ui.tree.js',
        'infragistics.ui.layoutmanager.js',
        'infragistics.ui.splitter.js',
        'infragistics.ui.splitbutton.js',
        'infragistics.ui.rating.js',
        'infragistics.ui.toolbarbutton.js',
        'infragistics.ui.colorpicker.js',
        'infragistics.ui.colorpickersplitbutton.js',
        'infragistics.ui.toolbar.js',
        'infragistics.ui.tilemanager.js',
        'infragistics.ui.upload.js',
        'infragistics.ui.validator.js',
        'infragistics.ui.htmleditor.js',
        'infragistics.ui.videoplayer.js',
        'infragistics.ui.zoombar.js',
    ],
    dependencies: [
        ...CORE_LITE.dependencies,
        'jquery-ui/ui/widgets/datepicker',
        'jquery-ui/ui/widgets/draggable',
        'jquery-ui/ui/widgets/droppable',
        // Listed a second time, as in the published package.
        'jquery-ui/ui/widgets/mouse',
        'jquery-ui/ui/widgets/resizable',
        './infragistics.core-lite',
    ],
};
const STRUCTURE = 'css/structure/infragistics.css';

// How the files are minified: as in the published package, which is not how the product build
// (build.mjs) does it. No comment is kept, so the scripts carry no license comment, and characters
// outside ASCII are written as they are. The Grunt build asked for license comments and ASCII
// output, but since 22.2 its minifier plugin no longer read those options. The style sheets lose
// the declarations that only old versions of Internet Explorer read (filters, the `\9` hack).
// All of this stays as it is so that the package does not change with its build. The product
// build keeps license comments, writes every script but the localization files as ASCII, and
// keeps those declarations (compatibility `ie9`).
const SCRIPT_OPTIONS = { asciiOnly: false, comments: false };
const STYLE_OPTIONS = { compatibility: '*' };

// Every file of the package that is not a file of `src/` under its own path.
const MADE_HERE = new Set([
    ...Object.keys(MANIFESTS), ...Object.keys(DOCUMENTS),
    ...LOCALES.map(localeBundle), CORE_LITE.file, LOB_LITE.file, STRUCTURE,
]);

// The open-source files of `src/`, and the files of the package so far, both by their path
// relative to their folder. A file gets into the package only through the functions below.
let openSource;
const packaged = new Set();

const indented = (lines) => lines.map((line) => `  ${line}`).join('\n');

// Git stores the text files of the package with LF line endings, and the published package has
// them so, but a checkout can write CRLF (core.autocrlf on Windows). The package's files are made
// from what git stores, so that the package is the same whatever the checkout.
const withLF = (text) => text.replaceAll('\r\n', '\n');

/**
 * Copies a file the package takes as it is. A text file gets the line endings git stores it with;
 * a binary file, one with a NUL byte as git tells them apart, is copied byte for byte. The file is
 * handled as bytes, not text, so that a byte-order mark stays: latin1 maps each byte to one
 * character and back.
 */
function copyAsStored(from, to) {
    const bytes = fs.readFileSync(from);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.writeFileSync(to, bytes.includes(0) ? bytes : Buffer.from(withLF(bytes.toString('latin1')), 'latin1'));
}

/** Reads the open-source file list and fails when a pattern of it matches nothing. */
function readOpenSourceList() {
    const unmatched = OPEN_SOURCE.filter((pattern) => expand(pattern, { cwd: SRC }).length === 0);
    if (unmatched.length) {
        // A file that was renamed or removed would otherwise drop out of the package without notice.
        throw new Error(`build/open-source.mjs lists files that do not exist:\n${indented(unmatched)}`);
    }
    return new Set(expand(OPEN_SOURCE, { cwd: SRC }));
}

/**
 * Adds a file of `src/` to the package under the same path: as it is, or as text that `process`
 * changes. This is the only place that reads from `src/`.
 */
function addSource(file, transform) {
    if (!openSource.has(file)) {
        throw new Error(`${SRC}${file} is not open source: build/open-source.mjs does not list it.`);
    }
    if (transform) {
        writeText(OUT + file, transform(withLF(readText(SRC + file)), SRC + file));
    } else {
        copyAsStored(SRC + file, OUT + file);
    }
    packaged.add(file);
}

/** Fails when a file is made from anything but files that are already in the package. */
function requirePackaged(dest, sources) {
    const foreign = sources.filter((file) => !packaged.has(file));
    if (foreign.length) {
        throw new Error(`${dest} would be made from files that are not in the package:\n${indented(foreign)}`);
    }
}

/** Adds a file that combines files of the package, in the order given. */
function addCombined(dest, sources, options) {
    requirePackaged(dest, sources);
    concat({ dest: OUT + dest, src: sources.map((file) => OUT + file), options });
    packaged.add(dest);
}

/** Minifies a style sheet of the package in place, or combines several into a new one. */
function addStyles(dest, sources, options) {
    requirePackaged(dest, sources);
    minifyStyles(OUT + dest, sources.map((file) => OUT + file), { ...STYLE_OPTIONS, ...options });
    packaged.add(dest);
}

/** The files of the package so far that match the patterns, sorted. */
function inPackage(patterns) {
    const files = expand(patterns, { cwd: OUT });
    const foreign = files.filter((file) => !packaged.has(file));
    if (foreign.length) {
        throw new Error(`${OUT} has files this build did not write:\n${indented(foreign)}`);
    }
    return files;
}

/** The start of a combined file: one AMD definition in place of the ones its modules had. */
function amdBanner(dependencies) {
    return '(function(factory){\n' +
        '\tif(typeof define==="function"&&define.amd){\n' +
        `\t\tdefine([\n${dependencies.map((name) => `\t\t\t"${name}"`).join(',\n')}\n\t\t],factory)\n` +
        '\t}else{\n' +
        '\t\tfactory(jQuery)\n' +
        '\t}\n' +
        '})(function($){\n';
}

/**
 * Checks the finished folder, however its files got there: each one must be an open-source file
 * of `src/` under its own path or a file this build makes, and must have been written by this
 * run. A commercial module, such as js/modules/infragistics.ui.grid.framework.js, fails the build
 * here even when a change to the steps above let it through.
 */
function checkPackage() {
    const found = new Set(fs.readdirSync(OUT, { recursive: true, withFileTypes: true })
        .filter((entry) => entry.isFile())
        .map((entry) => path.relative(OUT, path.join(entry.parentPath, entry.name)).replaceAll('\\', '/')));
    const problems = new Set();
    for (const file of found) {
        if (!openSource.has(file) && !MADE_HERE.has(file)) {
            problems.add(`${file} is not an open-source file (build/open-source.mjs)`);
        } else if (!packaged.has(file)) {
            problems.add(`${file} was not written by this build`);
        }
    }
    for (const file of [...packaged, ...MADE_HERE]) {
        if (!found.has(file)) {
            problems.add(`${file} is missing`);
        }
    }
    if (problems.size) {
        throw new Error(`${OUT} is not the open-source package:\n${indented([...problems])}`);
    }
    return found.size;
}

async function build() {
    const started = Date.now();
    // Read first thing in build(), so that a bad --version is reported like any other build error.
    const version = resolveVersion();
    console.log(`Building the open-source package, ignite-ui ${version}\n`);
    const stamp = stamper(version);
    const setDefaultLocale = withDefaultLocale('en');
    openSource = readOpenSourceList();

    // 1. Start clean, then lay down the package's own files.
    fs.rmSync(OUT, { recursive: true, force: true });
    for (const [name, from] of Object.entries(MANIFESTS)) {
        const manifest = JSON.parse(readText(from));
        manifest.version = version;
        writeText(OUT + name, `${JSON.stringify(manifest, null, 2)}\n`);
        packaged.add(name);
    }
    for (const [name, from] of Object.entries(DOCUMENTS)) {
        copyAsStored(from, OUT + name);
        packaged.add(name);
    }

    // 2. The scripts, with the version, the year and the loader's default locale set, and the
    //    `css` folder as it is: style sheets, themes, images and fonts.
    const scripts = [...openSource].filter((file) => file.startsWith('js/') && file.endsWith('.js'));
    for (const file of scripts) {
        addSource(file, (content, from) => stamp(setDefaultLocale(content, from)));
    }
    step('Scripts', scripts.length);
    const styles = [...openSource].filter((file) => file.startsWith('css/'));
    for (const file of styles) {
        addSource(file);
    }
    step('Style sheets, themes and images', styles.length);

    // 3. Combined files.
    //    A file per language with the text of every control.
    for (const locale of LOCALES) {
        addCombined(localeBundle(locale), inPackage(`js/modules/i18n/*-${locale}.js`));
    }
    //    The English text of a control goes in front of its module, so that the module works on
    //    its own. The shared text belongs to infragistics.ui.shared.js.
    const texts = inPackage('js/modules/i18n/*-en.js');
    for (const text of texts) {
        const name = path.posix.basename(text).replace('-en', '');
        const target = `js/modules/${name === 'infragistics.shared.js' ? 'infragistics.ui.shared.js' : name}`;
        addCombined(target, [text, target]);
    }
    //    The two combined files, made from the modules that now carry their text. The core one
    //    starts with the English text of every control as well.
    addCombined(CORE_LITE.file, [localeBundle('en'), ...CORE_LITE.modules.map((name) => `js/modules/${name}`)],
        { banner: amdBanner(CORE_LITE.dependencies), process: replaceAMDWraps, footer: '});' });
    addCombined(LOB_LITE.file, LOB_LITE.modules.map((name) => `js/modules/${name}`),
        { banner: amdBanner(LOB_LITE.dependencies), process: replaceAMDWraps, footer: '});' });
    step('Combined files', LOCALES.length + texts.length + 2);

    // 4. Minify the scripts in place.
    const unparsable = [];
    const minified = inPackage('js/**/*.js');
    await minifyScripts(minified, { cwd: OUT, ...SCRIPT_OPTIONS, unparsable });
    if (unparsable.length) {
        throw new Error('Scripts that are not valid JavaScript:\n' +
            indented(unparsable.map(({ file, reason }) => `${file} (${reason})`)));
    }
    step('Minified scripts', minified.length);

    // 5. Minify each style sheet in place, then combine the ones of the controls into one. A style
    //    sheet that imports another takes in the minified one, which the sorted order puts first.
    const sheets = inPackage(['css/**/*.css', '!**/*.min.css']);
    for (const file of sheets) {
        addStyles(file, [file]);
    }
    addStyles(STRUCTURE, inPackage('css/structure/modules/*.css'), { rebase: true });
    step('Minified style sheets', sheets.length + 1);

    const total = checkPackage();
    console.log(`\nDone: ${total} files in ${OUT}, ${((Date.now() - started) / 1000).toFixed(1)} s`);
}

build().catch((error) => {
    console.error(`\nBuild failed: ${error.message}`);
    process.exit(1);
});
