// Builds IgniteUI_CDN_Files.zip, the archive the CDN deployment unpacks (docs/release-process.md).
//
//   npm run pack:cdn -- --version <version> [--out <folder>]
//
// After `npm run build -- --version <version>`. The layout is the one the old pipeline produced:
//   <patch>/   the English licensed files (dist/RELEASE/en), with the TypeScript definitions of
//              @types/ignite-ui in typings/. The old pipeline used its build counter; a pre-release adds
//              its label (0-beta.1/).
//   latest/    the English trial files (dist/TRIAL/en)
// The scripts and style sheets are gzipped under their own names, because the CDN serves them gzipped.
// The ES modules (esm/) stay out: they import jQuery by the name `jquery`, which a browser cannot find
// on a CDN, so they are for the npm packages and their bundlers.
// The archive goes to <out> (dist/cdn by default).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import zlib from 'node:zlib';
import { zipSync } from 'fflate';
import { expand } from './fs-utils.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(ROOT);

// A product version, such as 25.2.3 or 25.2.0-beta.1.
const VERSION = /^\d+\.\d+\.(\d+)(?:-([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?$/;

const { values } = parseArgs({ options: { version: { type: 'string' }, out: { type: 'string' } } });
const match = VERSION.exec(values.version ?? '');
if (!match) {
    throw new Error(`"${values.version}" is not a product version, such as 25.2.3 or 25.2.0-beta.1.`);
}
const [, patch, prerelease] = match;
const licensedFolder = prerelease ? `${patch}-${prerelease}` : patch;
const out = path.resolve(values.out ?? './dist/cdn');

const files = {};

/**
 * Adds every file under `from`, apart from the ES modules, to the archive under `to`, the scripts and
 * style sheets gzipped.
 */
function addOutput(from, to) {
    const found = expand(['**/*', '!esm/**'], { cwd: from });
    if (found.length === 0) {
        throw new Error(`${from} is empty; run npm run build -- --version ${values.version} first.`);
    }
    for (const file of found) {
        const content = fs.readFileSync(path.join(from, file));
        files[`${to}/${file}`] = /\.(js|css)$/.test(file)
            // Already compressed: stored as is.
            ? [zlib.gzipSync(content, { level: 9 }), { level: 0 }]
            : content;
    }
}

addOutput('./dist/RELEASE/en', licensedFolder);
addOutput('./dist/TRIAL/en', 'latest');
for (const file of expand(['*.ts'], { cwd: './node_modules/@types/ignite-ui' })) {
    files[`${licensedFolder}/typings/${file}`] = fs.readFileSync(path.join('./node_modules/@types/ignite-ui', file));
}

fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'IgniteUI_CDN_Files.zip'), zipSync(files, { level: 6 }));
console.log(`IgniteUI_CDN_Files.zip: ${Object.keys(files).length} files, ${licensedFolder}/ and latest/`);
