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
};

export const DEFAULT_JQUERY = '3';

/** Parses the JQUERY environment variable into a list of lines. */
export function selectJQueryLines(value = process.env.JQUERY) {
    if (!value) {
        return [DEFAULT_JQUERY];
    }
    const lines = value.trim() === 'all' ? Object.keys(JQUERY_LINES) : value.split(',').map((line) => line.trim());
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
