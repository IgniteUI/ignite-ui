// The programmatic entry point: reads folders (or files) of modules and returns the model.
import fs from 'node:fs';
import path from 'node:path';
import { readDefinitions } from './definitions.mjs';
import { readIntellisense } from './intellisense.mjs';
import { parseScript } from './javascript.mjs';
import { buildTypes, compareNames } from './model.mjs';

export const SCHEMA_VERSION = 1;

const GENERATOR = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

// Only files with one of these can hold a definition; the others (locale files, mostly) are
// not parsed.
const CANDIDATE = /\.widget\s*\(|\.extend\s*\(|\.defType\s*\(|intellisense\.annotate/;

/**
 * The `.js` files of a folder and its subfolders, sorted, or the file itself.
 *
 * @param {string} input
 * @returns {{ file: string, relative: string }[]}
 */
function listFiles(input) {
    const stat = fs.statSync(input);
    if (stat.isFile()) {
        return [{ file: input, relative: path.basename(input) }];
    }
    const files = [];
    const visit = (folder) => {
        for (const entry of fs.readdirSync(folder, { withFileTypes: true })
            .sort((a, b) => compareNames(a.name, b.name))) {
            const full = path.join(folder, entry.name);
            if (entry.isDirectory()) {
                if (entry.name !== 'node_modules') {
                    visit(full);
                }
            } else if (entry.name.endsWith('.js')) {
                files.push({ file: full, relative: path.relative(input, full).split(path.sep).join('/') });
            }
        }
    };
    visit(input);
    return files;
}

/**
 * @typedef {object} ExtractOptions
 * @property {string} [productVersion] - The version the modules are of, recorded in the model.
 */

/**
 * Reads the modules in the given folders and builds the model.
 *
 * @param {string[]} inputs - Folders (searched recursively for `.js` files) or files.
 * @param {ExtractOptions} [options]
 * @returns {object} The model; see schema/ignite-ui.api.schema.json.
 */
export function extract(inputs, { productVersion } = {}) {
    if (!inputs.length) {
        throw new Error('No input: give at least one folder of modules.');
    }
    const diagnostics = [];
    const report = (diagnostic) => diagnostics.push(diagnostic);
    const definitions = [];
    const inputSummaries = [];

    for (const input of inputs) {
        if (!fs.existsSync(input)) {
            throw new Error(`Input not found: ${input}`);
        }
        const files = listFiles(input);
        let parsed = 0;
        for (const { file, relative } of files) {
            const text = fs.readFileSync(file, 'utf8');
            if (!CANDIDATE.test(text)) {
                continue;
            }
            let script;
            try {
                script = parseScript(text);
            } catch (error) {
                report({ code: 'parse-error', file: relative, line: error.loc?.line ?? null, message: error.message });
                continue;
            }
            parsed++;
            definitions.push(...readDefinitions(script, relative, report));
            if (text.includes('intellisense.annotate')) {
                definitions.push(...readIntellisense(script, relative, report));
            }
        }
        inputSummaries.push({ path: input.split(path.sep).join('/'), files: files.length, parsed });
    }

    const { types, excluded } = buildTypes(definitions, report);
    return {
        schemaVersion: SCHEMA_VERSION,
        generator: `${GENERATOR.name} ${GENERATOR.version}`,
        productVersion: productVersion ?? null,
        inputs: inputSummaries,
        types,
        excluded,
        diagnostics,
    };
}
