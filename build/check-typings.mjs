// Checks the typings of a build the way a customer's project uses them.
//
//   npm run check:typings        after `npm run build`
//
// Puts the manifest and the typings of each package into a project of their own, in
// dist/typings-check, and compiles tests/typings/usage.ts there with the package named in the
// `types` of tsconfig.json. The compiler checks the declarations themselves too (skipLibCheck is
// off), against the jQuery typings of every jQuery line the product supports.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { copyFile, expand, readText, writeText } from './fs-utils.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(ROOT);

const PROJECT = './dist/typings-check/';
const USAGE = './tests/typings/usage.ts';
const FLAVORS = ['RELEASE', 'TRIAL'];
const JQUERY_TYPINGS = { '4': '@types/jquery', '3': 'types-jquery-3', '1.9': 'types-jquery-1.9' };

/** The names the browser's own typings declare. */
function domNames() {
    const [file] = expand('node_modules/@typescript/*/lib/lib.dom.d.ts');
    if (!file) {
        throw new Error('The DOM typings of TypeScript are not where they are expected, in node_modules/@typescript/*/lib.');
    }
    return new Set([...readText(file).matchAll(/^(?:interface|type|declare var) (\w+)/gm)].map(([, name]) => name));
}

/** A global interface with the name of a DOM one would change it: an event of a control can be called like that. */
function checkNames(typings) {
    const dom = domNames();
    const taken = [...typings.matchAll(/^(?:interface|type) (\w+)/gm)].map(([, name]) => name).filter((name) => dom.has(name));
    if (taken.length) {
        throw new Error(`The DOM has these names already: ${[...new Set(taken)].join(', ')}. See EVENT_NAMES in build/typings.mjs.`);
    }
}

function compile(flavor, jQuery, typings) {
    const project = `${PROJECT}${flavor}-jquery-${jQuery}/`;
    const { name } = JSON.parse(readText(`./dist/${flavor}/package.json`));
    for (const file of ['package.json', 'index.d.ts']) {
        copyFile(`./dist/${flavor}/${file}`, `${project}node_modules/${name}/${file}`);
    }
    fs.cpSync(`./node_modules/${typings}`, `${project}node_modules/@types/jquery`, { recursive: true });
    copyFile(USAGE, `${project}usage.ts`);
    writeText(`${project}tsconfig.json`, JSON.stringify({
        compilerOptions: {
            strict: true, noEmit: true, skipLibCheck: false, target: 'es2022', module: 'esnext', moduleResolution: 'bundler',
            types: ['jquery', name],
        },
        files: ['usage.ts'],
    }, null, 2));
    execFileSync(process.execPath, ['./node_modules/typescript/bin/tsc', '-p', project], { stdio: 'inherit' });
    console.log(`${name} with the typings of jQuery ${jQuery}: compiles`);
}

for (const flavor of FLAVORS) {
    if (!fs.existsSync(`./dist/${flavor}/index.d.ts`)) {
        throw new Error(`dist/${flavor}/index.d.ts is missing; run npm run build first.`);
    }
}
fs.rmSync(PROJECT, { recursive: true, force: true });
checkNames(readText('./dist/RELEASE/index.d.ts'));
try {
    for (const flavor of FLAVORS) {
        for (const [jQuery, typings] of Object.entries(JQUERY_TYPINGS)) {
            compile(flavor, jQuery, typings);
        }
    }
} catch (error) {
    // The compiler has printed what is wrong.
    console.error(`\nThe typings do not compile: ${error.message.split('\n')[0]}`);
    process.exit(1);
}
