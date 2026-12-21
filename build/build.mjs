// Product build for Ignite UI for jQuery.
//
//   npm run build                         uses the version in package.json, a placeholder (0.0.1)
//   npm run build -- --version 25.1.100   stamps the given version, as a release build does
//   npm run build -- --without-dv         builds without the data visualization modules, trial only, even
//                                         where they are installed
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
// The data visualization modules come from a private feed. When their package is not installed, as for those who
// have no access to the feed, the build says so and builds without them: it leaves out what is made of them
// (dv.mjs) and writes only dist/TRIAL, so nothing it makes is without the trial watermark. --without-dv does the
// same where the package is installed, so that CI, which has it, checks that build too. On CI a missing package
// fails the build instead: there it means that the token of the feed is missing or has expired. The exception is a
// fork, which gets no token: the workflow sets WITHOUT_DV for it.
//
// Only those two folders are removed and written. `dist/` also holds the open-source package
// (open-source-package.mjs) and what the pack scripts write; this build leaves them alone.
//
// The order of the steps matters; several of them read what an earlier one wrote.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createBundleConfig } from './bundles.mjs';
import { copyFile, expand, readText, writeText } from './fs-utils.mjs';
import { OPEN_SOURCE } from './open-source.mjs';
import {
    concat, copy, minifyScripts, minifyStyles, readOptions, stamper, step, withDefaultLocale,
} from './steps.mjs';
import { leaveOutDv } from './dv.mjs';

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

/**
 * Whether the data visualization package is installed. `npm ci` goes on without it when it cannot download it, so it
 * is missed only here.
 */
function hasDv() {
    if (fs.existsSync(XPLAT)) {
        return true;
    }
    if (process.env.CI && process.env.WITHOUT_DV !== 'true') {
        throw new Error(`Missing ${XPLAT}. \`npm ci\` skips the package when it cannot download it from the private ` +
            'feed: check the token of the feed.');
    }
    console.warn('@infragistics/ignite-ui-xplatform is not installed, so this build leaves out the data visualization ' +
        'modules and makes\nonly the trial files (docs/development.md, "Without access to the private feed"). To build ' +
        'everything, sign in to\nthe private feed (docs/development.md, "Prerequisites") and run `npm ci` again.\n');
    return false;
}

async function build() {
    const started = Date.now();
    // Read first thing in build(), so that a bad --version is reported like any other build error.
    const { version, 'without-dv': withoutDvOption } = readOptions({
        'without-dv': { type: 'boolean', default: false },
    });
    const withoutDv = withoutDvOption || !hasDv();
    if (withoutDv) {
        console.log(`Building Ignite UI for jQuery ${version} without the data visualization modules\n`);
    } else {
        console.log(`Building Ignite UI for jQuery ${version}\n`);
    }
    const stamp = stamper(version);

    // 1. Start clean, then lay down the files each published package carries.
    for (const flavor of FLAVORS) {
        fs.rmSync(`./dist/${flavor}`, { recursive: true, force: true });
        copy({ cwd: `${PACKAGE_FILES}${flavor}/`, src: '**/*', dest: `./dist/${flavor}/` });
        const manifest = JSON.parse(readText(`./dist/${flavor}/package.json`));
        manifest.version = version;
        if (withoutDv) {
            // npm refuses to publish a private package.
            manifest.private = true;
        }
        writeText(`./dist/${flavor}/package.json`, `${JSON.stringify(manifest, null, 2)}\n`);
    }

    // 2. Unminified sources into dist/RELEASE/debug.
    //    The data visualization modules are everything in the xplatform package that is not one
    //    of the open-source modules. That leaves in the localization files of the grids, the
    //    pivot controls, the scheduler and the barcode, which `src/` has too: the minified
    //    outputs and the combined files get the ones of `src/`, and the debug folder ends up
    //    with the package's, as it always has.
    const openSource = new Set(expand(OPEN_SOURCE, { cwd: SRC }));
    const dvFiles = withoutDv ? [] : expand('js/modules/**/*.js', { cwd: XPLAT })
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
    if (withoutDv) {
        step('Combined files left out', leaveOutDv(bundles.concat));
    }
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

    // 7. Style sheets: minify each one, build the combined structure style sheet per output, and
    //    append the licensing styles to every module style sheet of the trial builds.
    const trialModuleStyles = bundles.cssmin.trialModules;
    const styles = expand(['RELEASE/**/*.css', 'TRIAL/**/*.css', '!**/*.min.css', '!RELEASE/debug/**/*',
        '!TRIAL/**/modules/*.css'], { cwd: './dist/' });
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

    // 8. The trial files are made from the ones in dist/RELEASE, which have no watermark.
    let outputs = FLAVORS;
    if (withoutDv) {
        fs.rmSync('./dist/RELEASE', { recursive: true, force: true });
        outputs = ['TRIAL'];
    }

    const total = expand(outputs.map((flavor) => `${flavor}/**/*`), { cwd: './dist/' }).length;
    console.log(`\nDone: ${total} files in ${outputs.map((flavor) => `dist/${flavor}`).join(' and ')}, ${((Date.now() - started) / 1000).toFixed(1)} s`);
}

build().catch((error) => {
    console.error(`\nBuild failed: ${error.message}`);
    process.exit(1);
});
