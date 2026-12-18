// What the builds have in common: the version they stamp and the steps they are made of, which
// are stamping, copying, combining and minifying files. Used by the product build (build.mjs) and
// by the build of the open-source package (open-source-package.mjs).
//
// Nothing here needs a private package. Paths are relative to the current working directory, the
// repository root, as in fs-utils.mjs.
import path from 'node:path';
import { parseArgs } from 'node:util';
import CleanCSS from 'clean-css';
import { minify } from 'terser';
import { copyFile, expand, readText, writeText } from './fs-utils.mjs';

// Files that are combined are joined with a line feed on every platform, so the output does not
// depend on where the build runs.
const SEPARATOR = '\n';

// Comments kept in minified JavaScript: `/*! … */` and ones carrying a license notice.
const KEPT_COMMENTS = /(?:^!|@(?:license|preserve|cc_on))/;

// A semantic version, such as 25.1.100 or 25.1.100-beta.1.
const VERSION = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;

/** The version to stamp: the `--version` option, or the one in package.json when it is left out. */
export function resolveVersion() {
    const { values } = parseArgs({ options: { version: { type: 'string' } } });
    const value = values.version ?? JSON.parse(readText('./package.json')).version;
    if (!VERSION.test(value)) {
        throw new Error(`"${value}" is not a valid version, such as 25.1.100. ` +
            'Leave out --version to use the version in package.json.');
    }
    return value;
}

/** Returns a function that replaces the version and year placeholders the sources carry. */
export function stamper(version) {
    const year = new Date().getFullYear();
    // Only the first `<year>` is replaced, as the build has always done.
    return (content) => content.replace(/<build_number>/g, version).replace('<year>', year);
}

/** Sets the loader's default locale. */
export function withDefaultLocale(locale) {
    return (content, file) => (file.includes('infragistics.loader.js')
        ? content.replace(/_defaultLocale:\s*""/, `_defaultLocale: "${locale}"`)
        : content);
}

/**
 * Copies files, keeping their path relative to `cwd`. With `process` the file is treated as text
 * (and loses a byte-order mark); without it the copy is byte for byte.
 */
export function copy({ cwd, src, dest, process: transform }) {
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
export function concat(target) {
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

// Most modules are identical in the English, Japanese and trial outputs, so each distinct source
// is minified once.
const minified = new Map();

/**
 * Minifies scripts in place. `asciiOnly` writes characters outside ASCII as escapes; `comments`
 * says which comments are kept, by default the ones with a license notice. A script the minifier
 * cannot parse is left as it is and added to `unparsable`; the caller decides what that means.
 */
export async function minifyScripts(files, { cwd, asciiOnly, comments = KEPT_COMMENTS, unparsable }) {
    for (const file of files) {
        const full = path.posix.join(cwd, file);
        const source = readText(full);
        const key = `${asciiOnly}\0${comments}\0${source}`;
        if (!minified.has(key)) {
            try {
                // Whitespace and comments only: names and code are left as written.
                const result = await minify(source, {
                    compress: false,
                    mangle: false,
                    format: { ascii_only: asciiOnly, comments },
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
export async function minifyModule(code, file) {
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

/**
 * Minifies style sheets into `dest`. More than one source is combined in the order given.
 * `compatibility` names the browsers clean-css keeps declarations for.
 */
export function minifyStyles(dest, sources, { rebase = false, level = 1, compatibility = 'ie9' } = {}) {
    const input = {};
    for (const source of sources) {
        input[path.resolve(source)] = { styles: readText(source) };
    }
    const result = new CleanCSS({
        level,
        compatibility,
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

/** Logs a finished step with the number of files it handled. */
export function step(title, count, unit = 'files') {
    console.log(`${title.padEnd(34)} ${String(count).padStart(5)} ${unit}`);
}
