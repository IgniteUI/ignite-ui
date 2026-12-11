// Prints the module lists of the product's combined files as JSON, for the dev samples host, which serves each
// combined file (infragistics.core.js, infragistics.lob.js, …) as the separate modules it is made of. The lists come
// from the product build itself, build/bundles.mjs at the root of the repository, so they cannot drift from what
// ships.
//
//   node bundles.mjs <root of the repository>
//
// Output: { "en": { "infragistics.core.js": ["i18n/infragistics-en.js", "modules/infragistics.util.js", …] }, "ja": … },
// with paths relative to js/. Only the release builds: the trial builds add the licensing module.
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const product = path.resolve(process.argv[2] ?? '../../..');
process.chdir(product);
const { createBundleConfig } = await import(pathToFileURL(path.join(product, 'build', 'bundles.mjs')).href);

const DEST = /^\.\/dist\/RELEASE\/(en|ja)\/js\/(.+)$/;
const SOURCE = './dist/RELEASE/debug/js/';
const lists = { en: {}, ja: {} };
for (const target of Object.values(createBundleConfig().concat)) {
    const match = target.dest?.match(DEST);
    if (!match || !target.src) {
        continue;
    }
    lists[match[1]][match[2]] = target.src.map((file) => {
        if (!file.startsWith(SOURCE)) {
            throw new Error(`${target.dest} combines ${file}, which is not under ${SOURCE}.`);
        }
        return file.slice(SOURCE.length);
    });
}
process.stdout.write(JSON.stringify(lists));
