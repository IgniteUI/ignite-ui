// Product build for Ignite UI for jQuery.
//
//   npm run build                         uses the version in package.json, a placeholder (0.0.1)
//   npm run build -- --version 25.1.100   stamps the given version, as a release build does
//
// An empty or malformed --version fails the build instead of falling back to package.json.
//
// Assembles `dist/` from two sources:
//   1. the controls of this repository  src
//   2. the data visualization modules   node_modules/@infragistics/ignite-ui-xplatform
//
// and produces:
//   dist/RELEASE/debug   unminified files
//   dist/RELEASE/en|ja   minified files and combined bundles, English and Japanese
//   dist/TRIAL/en|ja     the same with the licensing module added
//
// The order of the steps matters; several of them read what an earlier one wrote.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import CleanCSS from 'clean-css';
import { minify } from 'terser';
import { createBundleConfig } from './bundles.mjs';
import { buildEsModules } from './esm.mjs';
import { copyFile, expand, readText, writeText } from './fs-utils.mjs';
import { OPEN_SOURCE } from './open-source.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(ROOT);

const SRC = './src/';
const XPLAT = './node_modules/@infragistics/ignite-ui-xplatform/';
const DEBUG = './dist/RELEASE/debug/';
const PACKAGE_FILES = './build/package/';

// Files that are combined are joined with a line feed on every platform, so the output does not
// depend on where the build runs.
const SEPARATOR = '\n';

// Comments kept in minified JavaScript: `/*! … */` and ones carrying a license notice.
const KEPT_COMMENTS = /(?:^!|@(?:license|preserve|cc_on))/;

// Scripts the minifier cannot parse, shipped unminified. The data visualization package generates
// these locale files as invalid JavaScript (`$.ig.locale.zh-Hans = …`), and the two locale
// bundles combine them. Any other script that cannot be parsed fails the build.
const KNOWN_UNPARSABLE = new Set([
    'infragistics-zh-Hans.js',
    'infragistics-zh-Hant.js',
    'infragistics.documents.core_core-zh-Hans.js',
    'infragistics.documents.core_core-zh-Hant.js',
    'infragistics.excel_core-zh-Hans.js',
    'infragistics.excel_core-zh-Hant.js',
    'infragistics.scheduler.core-zh-Hans.js',
    'infragistics.scheduler.core-zh-Hant.js',
    'infragistics.spreadsheet-zh-Hans.js',
    'infragistics.spreadsheet-zh-Hant.js',
    'infragistics.undo-zh-Hans.js',
    'infragistics.undo-zh-Hant.js',
]);

// A semantic version, such as 25.1.100 or 25.1.100-beta.1.
const VERSION = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;

/** The version to stamp: the `--version` option, or the one in package.json when it is left out. */
function resolveVersion() {
    const { values } = parseArgs({ options: { version: { type: 'string' } } });
    const value = values.version ?? JSON.parse(readText('./package.json')).version;
    if (!VERSION.test(value)) {
        throw new Error(`"${value}" is not a valid version, such as 25.1.100. ` +
            'Leave out --version to use the version in package.json.');
    }
    return value;
}

// Set first thing in build(), so that a bad --version is reported like any other build error.
let version;
const year = new Date().getFullYear();

function requireSource(dir, hint) {
    if (!fs.existsSync(dir)) {
        throw new Error(`Missing ${dir}. ${hint}`);
    }
}

/** Replaces the version and year placeholders the sources carry. */
function stamp(content) {
    // Only the first `<year>` is replaced, as the build has always done.
    return content.replace(/<build_number>/g, version).replace('<year>', year);
}

/** Sets the loader's default locale. */
function withDefaultLocale(locale) {
    return (content, file) => (file.includes('infragistics.loader.js')
        ? content.replace(/_defaultLocale:\s*""/, `_defaultLocale: "${locale}"`)
        : content);
}

/**
 * Copies files, keeping their path relative to `cwd`. With `process` the file is treated as text
 * (and loses a byte-order mark); without it the copy is byte for byte.
 */
function copy({ cwd, src, dest, process: transform }) {
    const files = expand(src, { cwd });
    for (const file of files) {
        const from = path.join(cwd, file);
        const to = path.join(dest, file);
        if (transform) {
            writeText(to, transform(readText(from), from));
        } else {
            copyFile(from, to);
        }
    }
    return files.length;
}

/** Combines files into one, the way each bundle target describes it. */
function concat(target) {
    const { banner = '', footer = '', process: transform } = target.options ?? {};
    const outputs = target.files ? Object.entries(target.files) : [[target.dest, target.src]];
    for (const [dest, src] of outputs) {
        const files = expand(src);
        if (target.src) {
            // A bundle list names each module, so each one must exist: a module renamed or removed
            // upstream would otherwise be left out of the bundle without notice. Targets with a
            // `files` map are built from what is in dist/ and are not checked; one of their locale
            // pairs names a module that does not exist (infragistics.ui.barcode.js) and has always
            // produced an empty file.
            const missing = target.src.filter((file) => !files.includes(file));
            if (missing.length) {
                throw new Error(`${dest} lists files that do not exist:\n` +
                    missing.map((file) => `  ${file}`).join('\n'));
            }
        }
        const parts = files.map((file) => {
            const content = readText(file);
            return transform ? transform(content, file) : content;
        });
        writeText(dest, banner + parts.join(SEPARATOR) + footer);
    }
    return outputs.length;
}

// Scripts the minifier could not parse. They are left unminified; see KNOWN_UNPARSABLE.
const unparsable = [];

// Most modules are identical in the English, Japanese and trial outputs, so each distinct source
// is minified once.
const minified = new Map();

async function minifyScripts(files, { cwd, asciiOnly }) {
    for (const file of files) {
        const full = path.posix.join(cwd, file);
        const source = readText(full);
        const key = `${asciiOnly}\0${source}`;
        if (!minified.has(key)) {
            try {
                // Whitespace and comments only: names and code are left as written.
                const result = await minify(source, {
                    compress: false,
                    mangle: false,
                    format: { ascii_only: asciiOnly, comments: KEPT_COMMENTS },
                });
                minified.set(key, { code: result.code });
            } catch (error) {
                minified.set(key, { reason: `line ${error.line ?? '?'}: ${error.message}` });
            }
        }
        const { code, reason } = minified.get(key);
        if (reason) {
            unparsable.push({ file: full, reason });
        } else {
            writeText(full, code);
        }
    }
    return files.length;
}

/** Minifies an ES module the way the scripts are minified. */
async function minifyModule(code, file) {
    try {
        const result = await minify(code, {
            module: true,
            compress: false,
            mangle: false,
            format: { ascii_only: true, comments: KEPT_COMMENTS },
        });
        return result.code;
    } catch (error) {
        throw new Error(`Could not minify ${file}: ${error.message}`, { cause: error });
    }
}

/** Minifies style sheets into `dest`. More than one source is combined in the order given. */
function minifyStyles(dest, sources, { rebase = false, level = 1 } = {}) {
    const input = {};
    for (const source of sources) {
        input[path.resolve(source)] = { styles: readText(source) };
    }
    const result = new CleanCSS({
        level,
        compatibility: 'ie9',
        rebase,
        rebaseTo: rebase ? path.dirname(path.resolve(dest)) : undefined,
    }).minify(input);
    // clean-css reports input it skips, such as an @import it cannot inline or a rule it cannot
    // parse, as a warning and leaves it out of the result. None of the style sheets has any, so a
    // warning means styles would be lost.
    const problems = [...result.errors, ...result.warnings];
    if (problems.length) {
        throw new Error(`Could not minify ${dest}:\n  ${problems.join('\n  ')}`);
    }
    writeText(dest, result.styles);
}

function step(title, count, unit = 'files') {
    console.log(`${title.padEnd(34)} ${String(count).padStart(5)} ${unit}`);
}

async function build() {
    const started = Date.now();
    version = resolveVersion();
    requireSource(XPLAT, 'Run `npm ci`; the package comes from the private feed.');
    console.log(`Building Ignite UI for jQuery ${version}\n`);

    // 1. Start clean, then lay down the files each published package carries.
    fs.rmSync('./dist', { recursive: true, force: true });
    for (const flavor of ['RELEASE', 'TRIAL']) {
        copy({ cwd: `${PACKAGE_FILES}${flavor}/`, src: '**/*', dest: `./dist/${flavor}/` });
        const manifest = JSON.parse(readText(`./dist/${flavor}/package.json`));
        manifest.version = version;
        writeText(`./dist/${flavor}/package.json`, `${JSON.stringify(manifest, null, 2)}\n`);
    }

    // 2. Unminified sources into dist/RELEASE/debug.
    //    The data visualization modules are everything in the xplatform package that is not one
    //    of the open-source modules. That leaves in the localization files of the grids, the
    //    pivot controls, the scheduler and the barcode, which `src/` has too: the minified
    //    outputs and the combined files get the ones of `src/`, and the debug folder ends up
    //    with the package's, as it always has.
    const openSource = new Set(expand(OPEN_SOURCE, { cwd: SRC }));
    const dvFiles = expand('js/modules/**/*.js', { cwd: XPLAT })
        .filter((file) => !openSource.has(file))
        .concat('js/extensions/infragistics.ui.datachart.knockout-extensions.js');
    const copyDvDebug = () => copy({ cwd: `${XPLAT}Debug/`, src: dvFiles, dest: DEBUG, process: stamp });

    copyDvDebug();
    // The combined bundles are built from the package's regular modules, so these replace the
    // debug ones for now; step 5 puts the debug modules back.
    step('Data visualization modules', copy({ cwd: XPLAT, src: dvFiles, dest: DEBUG, process: stamp }));
    // The licensing module goes only into the trial files, where the bundles add it.
    step('Modules of this repository', copy({ cwd: SRC, src: ['js/**/*.js', '!js/modules/licensing.js'], dest: DEBUG, process: stamp }));

    // 3. Style sheets and images. Release builds leave out the licensing style sheet and the trial
    //    watermark; the Japanese trial build uses the Japanese watermark under the common name.
    const releaseCss = ['css/**', '!css/structure/images/trial*.png', '!css/structure/modules/licensing.css'];
    copy({ cwd: SRC, src: releaseCss, dest: './dist/RELEASE/en' });
    copy({ cwd: SRC, src: releaseCss, dest: './dist/RELEASE/ja' });
    copy({ cwd: SRC, src: ['css/**', '!css/structure/images/trial_JP.png'], dest: './dist/TRIAL/en' });
    copy({ cwd: SRC, src: ['css/**', '!css/structure/images/trial*.png'], dest: './dist/TRIAL/ja' });
    copyFile(`${SRC}css/structure/images/trial_JP.png`, './dist/TRIAL/ja/css/structure/images/trial.png');
    step('Style sheets and images', copy({ cwd: SRC, src: releaseCss, dest: DEBUG }));

    // 4. The scripts for each language, with the loader's default locale set.
    for (const [dest, locale] of [['./dist/RELEASE/en/js', 'en'], ['./dist/RELEASE/ja/js', 'ja'],
        ['./dist/TRIAL/en/js', 'en'], ['./dist/TRIAL/ja/js', 'ja']]) {
        copy({ cwd: `${DEBUG}js/`, src: '**/*.js', dest, process: withDefaultLocale(locale) });
    }

    // 5. Combined files: locale bundles, locale text merged into each module, the core / lob / dv
    //    and other bundles, and the licensing module appended for trial builds.
    const bundles = createBundleConfig();
    let combined = 0;
    for (const target of Object.values(bundles.concat)) {
        combined += concat(target);
    }
    step('Combined files', combined);
    copyDvDebug();

    // 6. Minify the scripts in place. The debug folder stays as it is. Locale files of the release
    //    build keep their non-ASCII characters; everything else is written as ASCII.
    let scripts = await minifyScripts(expand(['RELEASE/**/js/**/*.js', '!RELEASE/**/js/modules/i18n/**/*.js',
        '!RELEASE/debug/js/**/*.js', 'TRIAL/**/js/**/*.js'], { cwd: './dist/' }), { cwd: './dist/', asciiOnly: true });
    for (const language of ['en', 'ja']) {
        const cwd = `./dist/RELEASE/${language}/js/modules/`;
        scripts += await minifyScripts(expand('i18n/**/*.js', { cwd }), { cwd, asciiOnly: false });
    }
    step('Minified scripts', scripts);
    const invalid = unparsable.filter(({ file }) =>
        !KNOWN_UNPARSABLE.has(path.posix.basename(file)));
    if (invalid.length) {
        throw new Error('Scripts that are not valid JavaScript:\n' +
            invalid.map(({ file, reason }) => `  ${file} (${reason})`).join('\n'));
    }
    step('Left unminified (KNOWN_UNPARSABLE)', unparsable.length);

    // 7. Style sheets: minify each one, build the combined structure style sheet per output, and
    //    append the licensing styles to every module style sheet of the trial builds.
    const trialModuleStyles = bundles.cssmin.trialModules;
    const styles = expand(['**/*.css', '!**/*.min.css', '!RELEASE/debug/**/*', '!TRIAL/**/modules/*.css'], { cwd: './dist/' });
    for (const file of styles) {
        minifyStyles(`./dist/${file}`, [`./dist/${file}`]);
    }
    for (const output of ['RELEASE/en', 'RELEASE/ja', 'TRIAL/en', 'TRIAL/ja']) {
        const structure = `./dist/${output}/css/structure`;
        minifyStyles(`${structure}/infragistics.css`, expand(`${structure}/modules/*.css`), { rebase: true });
    }
    minifyStyles(`${DEBUG}css/structure/infragistics.css`, expand(`${DEBUG}css/structure/modules/*.css`), { rebase: true, level: 0 });
    for (const [dest, sources] of Object.entries(trialModuleStyles)) {
        minifyStyles(dest, sources);
    }
    step('Minified style sheets', styles.length + 5 + Object.keys(trialModuleStyles).length);

    // 8. ES modules: the finished scripts of each output again as ES modules, in `esm/` next to
    //    `js/`, with jQuery UI converted the same way, and an entry point for every control. The
    //    packages get short paths to the entry points ("exports" in package.json). See build/esm.mjs.
    const esModules = await buildEsModules({
        packages: ['./dist/RELEASE/', './dist/TRIAL/'],
        languages: ['en', 'ja'],
        bundles,
        skip: KNOWN_UNPARSABLE,
        minify: minifyModule,
    });
    step('ES modules', esModules.files);
    step('Short paths to the controls', esModules.paths, 'paths');

    const total = expand('**/*', { cwd: './dist/' }).length;
    console.log(`\nDone: ${total} files in dist/, ${((Date.now() - started) / 1000).toFixed(1)} s`);
}

build().catch((error) => {
    console.error(`\nBuild failed: ${error.message}`);
    process.exit(1);
});
