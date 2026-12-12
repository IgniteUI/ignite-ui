// The jQuery lines the tests can run against. Each line pairs a jQuery release with the jQuery UI
// release that supports it; both are npm aliases in package.json (`jquery-3`, `jquery-ui-1.14`, …),
// so every line is installed side by side and switching needs no reinstall.
//
// Pick lines with the JQUERY environment variable: `JQUERY=4`, `JQUERY=3,4,1.9` or `JQUERY=all`.
// Each chosen line becomes a Vitest project named `jquery-<line>`.

export const JQUERY_LINES = {
    // The default: latest 3.x, which the product supports today.
    3: { jquery: 'node_modules/jquery-3/dist/jquery.js', jqueryUi: 'node_modules/jquery-ui-1.14/dist/jquery-ui.js' },
    // jQuery 4 needs jQuery UI 1.14.
    4: { jquery: 'node_modules/jquery-4/dist/jquery.js', jqueryUi: 'node_modules/jquery-ui-1.14/dist/jquery-ui.js' },
    // The lowest supported release. jQuery UI 1.14 needs jQuery 1.12 or later, so 1.13 is used.
    '1.9': { jquery: 'node_modules/jquery-1.9/jquery.js', jqueryUi: 'node_modules/jquery-ui-1.13/dist/jquery-ui.js' },
    // Prototype: jQuery 4 as an ES module with the product's ES module build (build/esm.mjs), which
    // carries its own jQuery UI. Unlike the other lines it runs against dist/, so it needs
    // `npm run build` first, and it is not part of `all`.
    '4-esm': { jquery: 'node_modules/jquery-4/dist-module/jquery.module.js', esm: 'dist/RELEASE/en/esm' },
};

export const DEFAULT_JQUERY = '3';

// Specs an ES module line leaves out, as globs relative to the package root: what they check is not
// in the ES module build, or cannot be reached in it.
const NOT_FOR_ES_MODULES = [
    // The Knockout extensions import Knockout, which is published as a script only. A bundler can
    // import that; a page, as the tests are, cannot.
    'tests/spec/knockout/**',
    // The loader, which adds script elements, and the combined files as the scripts they are made
    // of. Both are classic scripts and need jQuery UI as a file.
    'tests/spec/loader/**',
    'tests/spec/toolbar/loader.spec.js',
    'tests/spec/bundles/**',
    // Specs that read the data visualization modules by names only the unminified files have. The
    // other lines run against those files, an ES module line against the built ones.
    'tests/spec/gauge/radial-gauge.spec.js',
    'tests/spec/olap/base/sorting.spec.js',
    'tests/spec/olap/flatdata/provider.spec.js',
];

/** The specs a line does not run, as globs relative to the package root. */
export function excludedSpecs(line) {
    return jqueryFiles(line).esm ? NOT_FOR_ES_MODULES : [];
}

/** Parses the JQUERY environment variable into a list of lines. */
export function selectJQueryLines(value = process.env.JQUERY) {
    if (!value) {
        return [DEFAULT_JQUERY];
    }
    const lines = value.trim() === 'all'
        ? Object.keys(JQUERY_LINES).filter((line) => !JQUERY_LINES[line].esm)
        : value.split(',').map((line) => line.trim());
    for (const line of lines) {
        if (!JQUERY_LINES[line]) {
            throw new Error(`Unknown jQuery line "${line}" in JQUERY. Known: ${Object.keys(JQUERY_LINES).join(', ')}, all.`);
        }
    }
    return lines;
}

/** The jQuery and jQuery UI files of a line, relative to the package root. */
export function jqueryFiles(line = DEFAULT_JQUERY) {
    const files = JQUERY_LINES[line];
    if (!files) {
        throw new Error(`Unknown jQuery line "${line}".`);
    }
    return files;
}
