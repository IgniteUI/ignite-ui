// File helpers for the build scripts.
//
// Paths are written with forward slashes and are relative to the current working directory (the
// package root) unless a `cwd` is given.
import fs from 'node:fs';
import path from 'node:path';
import { globSync } from 'tinyglobby';

const MAGIC = /[*?]/;

/** Reads a text file as UTF-8 and drops a leading byte-order mark. */
export function readText(file) {
    const text = fs.readFileSync(file, 'utf8');
    return text.charCodeAt(0) === 0xFEFF ? text.slice(1) : text;
}

/** Writes a text file as UTF-8 (no byte-order mark), creating folders as needed. */
export function writeText(file, text) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, text, 'utf8');
}

/** Copies a file byte for byte, creating folders as needed. */
export function copyFile(from, to) {
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.copyFileSync(from, to);
}

export function isFile(file) {
    try {
        return fs.statSync(file).isFile();
    } catch {
        return false;
    }
}

const byCodeUnit = (a, b) => (a > b ? 1 : a < b ? -1 : 0);

function matches(pattern, cwd) {
    if (!MAGIC.test(pattern)) {
        // A literal path is returned exactly as written, if it exists.
        return isFile(path.join(cwd, pattern)) ? [pattern] : [];
    }
    const prefix = pattern.startsWith('./') ? './' : '';
    return globSync(pattern.slice(prefix.length), { cwd, onlyFiles: true, dot: false, expandDirectories: false })
        .map((match) => prefix + match.replaceAll('\\', '/'))
        .sort(byCodeUnit);
}

/**
 * Expands one or more globs to a list of files.
 *
 * Patterns are applied in order: a plain pattern adds its matches (sorted by character code,
 * without duplicates), and a pattern that starts with `!` removes matches collected so far. The
 * order matters to callers that combine the files, so it is deterministic on every platform.
 */
export function expand(patterns, { cwd = '.' } = {}) {
    let result = [];
    for (const pattern of [].concat(patterns)) {
        if (pattern.startsWith('!')) {
            const excluded = new Set(matches(pattern.slice(1), cwd));
            result = result.filter((file) => !excluded.has(file));
        } else {
            for (const match of matches(pattern, cwd)) {
                if (!result.includes(match)) {
                    result.push(match);
                }
            }
        }
    }
    return result;
}
