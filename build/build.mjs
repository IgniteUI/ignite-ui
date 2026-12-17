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
//   dist/TRIAL/en|ja     the same with the trial watermark in the base widget
//
// Only those two folders are removed and written. `dist/` also holds the open-source package
// (open-source-package.mjs) and what the pack scripts write; this build leaves them alone.
//
// The order of the steps matters; several of them read what an earlier one wrote.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { addTrialWatermark, createBundleConfig } from './bundles.mjs';
import { expand, readText, writeText } from './fs-utils.mjs';
import { OPEN_SOURCE } from './open-source.mjs';
import {
    concat, copy, minifyScripts, minifyStyles, resolveVersion, stamper, step, withDefaultLocale,
} from './steps.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(ROOT);

const SRC = './src/';
const XPLAT = './node_modules/@infragistics/ignite-ui-xplatform/';
const DEBUG = './dist/RELEASE/debug/';
const PACKAGE_FILES = './build/package/';

// The folders of `dist/` this build writes, one per published package.
const FLAVORS = ['RELEASE', 'TRIAL'];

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

function requireSource(dir, hint) {
    if (!fs.existsSync(dir)) {
        throw new Error(`Missing ${dir}. ${hint}`);
    }
}

/**
 * The watermark must be in the base widget and the core bundle of the trial build, and in no other script. A control
 * that still names it as a dependency would not load at all, because the product does not ship the file.
 */
function checkTrialWatermark() {
    const expected = ['en', 'ja'].flatMap((language) => [
        `TRIAL/${language}/js/infragistics.core.js`,
        `TRIAL/${language}/js/modules/infragistics.ui.widget.js`,
    ]);
    const found = expand(['RELEASE/**/*.js', 'TRIAL/**/*.js'], { cwd: './dist/' })
        .filter((file) => /trial-?watermark/i.test(readText(`./dist/${file}`)));
    const wrong = [
        ...found.filter((file) => !expected.includes(file)).map((file) => `  ${file} has it`),
        ...expected.filter((file) => !found.includes(file)).map((file) => `  ${file} does not have it`),
    ];
    if (wrong.length) {
        throw new Error(`The trial watermark is not where it belongs:\n${wrong.join('\n')}`);
    }
}

async function build() {
    const started = Date.now();
    // Read first thing in build(), so that a bad --version is reported like any other build error.
    const version = resolveVersion();
    requireSource(XPLAT, 'Run `npm ci`; the package comes from the private feed.');
    console.log(`Building Ignite UI for jQuery ${version}\n`);
    const stamp = stamper(version);

    // 1. Start clean, then lay down the files each published package carries.
    for (const flavor of FLAVORS) {
        fs.rmSync(`./dist/${flavor}`, { recursive: true, force: true });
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
    // The trial watermark is not a file of the product; step 4 puts it into the trial build's base widget.
    step('Modules of this repository', copy({ cwd: SRC, src: ['js/**/*.js', '!js/modules/infragistics.trial-watermark.js'], dest: DEBUG, process: stamp }));

    // 3. Style sheets and images.
    for (const output of ['RELEASE/en', 'RELEASE/ja', 'TRIAL/en', 'TRIAL/ja']) {
        copy({ cwd: SRC, src: 'css/**', dest: `./dist/${output}` });
    }
    step('Style sheets and images', copy({ cwd: SRC, src: 'css/**', dest: DEBUG }));

    // 4. The scripts for each language, with the loader's default locale set. The base widget of the
    //    trial build gets the watermark.
    for (const [dest, locale] of [['./dist/RELEASE/en/js', 'en'], ['./dist/RELEASE/ja/js', 'ja'],
        ['./dist/TRIAL/en/js', 'en'], ['./dist/TRIAL/ja/js', 'ja']]) {
        copy({ cwd: `${DEBUG}js/`, src: '**/*.js', dest, process: withDefaultLocale(locale) });
    }
    for (const language of ['en', 'ja']) {
        const widget = `./dist/TRIAL/${language}/js/modules/infragistics.ui.widget.js`;
        writeText(widget, addTrialWatermark(readText(widget)));
    }

    // 5. Combined files: locale bundles, locale text merged into each module, and the core / lob / dv
    //    and other bundles.
    const bundles = createBundleConfig();
    let combined = 0;
    for (const target of Object.values(bundles.concat)) {
        combined += concat(target);
    }
    step('Combined files', combined);
    copyDvDebug();

    // 6. Minify the scripts in place. The debug folder stays as it is. Locale files of the release
    //    build keep their non-ASCII characters; everything else is written as ASCII.
    //    Scripts the minifier cannot parse are left unminified; see KNOWN_UNPARSABLE.
    const unparsable = [];
    let scripts = await minifyScripts(expand(['RELEASE/**/js/**/*.js', '!RELEASE/**/js/modules/i18n/**/*.js',
        '!RELEASE/debug/js/**/*.js', 'TRIAL/**/js/**/*.js'], { cwd: './dist/' }), { cwd: './dist/', asciiOnly: true, unparsable });
    for (const language of ['en', 'ja']) {
        const cwd = `./dist/RELEASE/${language}/js/modules/`;
        scripts += await minifyScripts(expand('i18n/**/*.js', { cwd }), { cwd, asciiOnly: false, unparsable });
    }
    step('Minified scripts', scripts);
    const invalid = unparsable.filter(({ file }) =>
        !KNOWN_UNPARSABLE.has(path.posix.basename(file)));
    if (invalid.length) {
        throw new Error('Scripts that are not valid JavaScript:\n' +
            invalid.map(({ file, reason }) => `  ${file} (${reason})`).join('\n'));
    }
    step('Left unminified (KNOWN_UNPARSABLE)', unparsable.length);

    // 7. Style sheets: minify each one and build the combined structure style sheet per output.
    const styles = expand(['RELEASE/**/*.css', 'TRIAL/**/*.css', '!**/*.min.css', '!RELEASE/debug/**/*'], { cwd: './dist/' });
    for (const file of styles) {
        minifyStyles(`./dist/${file}`, [`./dist/${file}`]);
    }
    for (const output of ['RELEASE/en', 'RELEASE/ja', 'TRIAL/en', 'TRIAL/ja']) {
        const structure = `./dist/${output}/css/structure`;
        minifyStyles(`${structure}/infragistics.css`, expand(`${structure}/modules/*.css`), { rebase: true });
    }
    minifyStyles(`${DEBUG}css/structure/infragistics.css`, expand(`${DEBUG}css/structure/modules/*.css`), { rebase: true, level: 0 });
    step('Minified style sheets', styles.length + 5);

    checkTrialWatermark();

    const total = expand(FLAVORS.map((flavor) => `${flavor}/**/*`), { cwd: './dist/' }).length;
    console.log(`\nDone: ${total} files in dist/RELEASE and dist/TRIAL, ${((Date.now() - started) / 1000).toFixed(1)} s`);
}

build().catch((error) => {
    console.error(`\nBuild failed: ${error.message}`);
    process.exit(1);
});
