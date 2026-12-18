#!/usr/bin/env node
// node src/cli.mjs <folder>... [--out <file>] [--report <file>] [--product-version <version>]
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { extract } from './extract.mjs';
import { report } from './report.mjs';

const USAGE = `Usage: node src/cli.mjs <folder>... [options]

Reads the modules in the folders (recursively) and writes the API model as JSON.

Options:
  --out <file>               Where to write the model (default: ignite-ui.api.json)
  --report <file>            Also write a Markdown report: counts, members without a comment,
                             what was left out, diagnostics
  --product-version <ver>    The product version the modules are of, recorded in the model
  -h, --help                 Show this help`;

let args;
try {
    args = parseArgs({
        allowPositionals: true,
        options: {
            out: { type: 'string', default: 'ignite-ui.api.json' },
            report: { type: 'string' },
            'product-version': { type: 'string' },
            help: { type: 'boolean', short: 'h' },
        },
    });
} catch (error) {
    console.error(`${error.message}\n\n${USAGE}`);
    process.exit(2);
}
if (args.values.help) {
    console.log(USAGE);
    process.exit(0);
}
if (!args.positionals.length) {
    console.error(USAGE);
    process.exit(2);
}

const started = performance.now();
let model;
try {
    model = extract(args.positionals, { productVersion: args.values['product-version'] });
} catch (error) {
    console.error(error.message);
    process.exit(1);
}
if (!model.types.length) {
    // The minified modules have no comments: the usual cause is a js folder instead of debug/js.
    console.error(`No documented widget or class in ${args.positionals.join(', ')} ` +
        `(${model.inputs.reduce((sum, input) => sum + input.parsed, 0)} files parsed), so nothing is written. ` +
        'Give the unminified modules: the debug/js folder of a build or a published package.');
    process.exit(1);
}

const write = (file, text) => {
    fs.mkdirSync(path.dirname(path.resolve(file)), { recursive: true });
    fs.writeFileSync(file, text);
};
write(args.values.out, `${JSON.stringify(model, null, 1)}\n`);
if (args.values.report) {
    write(args.values.report, report(model));
}

const widgets = model.types.filter((type) => type.kind === 'widget').length;
const byCode = {};
for (const diagnostic of model.diagnostics) {
    byCode[diagnostic.code] = (byCode[diagnostic.code] ?? 0) + 1;
}
const seconds = ((performance.now() - started) / 1000).toFixed(1);
console.log(`${widgets} widgets and ${model.types.length - widgets} classes from ` +
    `${model.inputs.map((input) => `${input.path} (${input.parsed} of ${input.files} files parsed)`).join(', ')} ` +
    `in ${seconds} s -> ${args.values.out}`);
if (model.diagnostics.length) {
    console.log(`Diagnostics: ${Object.entries(byCode).map(([code, count]) => `${count} ${code}`).join(', ')}` +
        `${args.values.report ? ` (listed in ${args.values.report})` : ''}`);
}
if (byCode['parse-error']) {
    for (const diagnostic of model.diagnostics.filter((entry) => entry.code === 'parse-error')) {
        console.warn(`  ${diagnostic.file}: ${diagnostic.message}`);
    }
}
