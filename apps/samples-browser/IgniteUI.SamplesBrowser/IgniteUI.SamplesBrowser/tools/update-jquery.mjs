// Updates the jQuery and jQuery UI that the samples browser uses:
// - js/jquery.min.js and js/jquery-ui.min.js, which every sample page loads (through /js/all.js) and the samples'
//   source refers to;
// - jQueryCDNUrl and jQueryUICDNUrl in appsettings.json, the same versions on code.jquery.com, which the code viewer's
//   full page uses.
// The files are downloaded from those CDN URLs, so the site and the code viewer's full page run the same files.
//
// Usage, in the app folder: npm run update:jquery [-- --jquery <version>] [--jquery-ui <version>]
// A version is exact (3.8.0) or a major version (3), which means the newest release of that line on npm.
// The defaults are 3 and 1: jQuery 4 drops APIs the samples still use (.bind, .delegate, $.isArray).
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const app = fileURLToPath(new URL('..', import.meta.url));
const { values } = parseArgs({
    options: {
        jquery: { type: 'string', default: '3' },
        'jquery-ui': { type: 'string', default: '1' },
    },
});

const libraries = [
    {
        name: 'jQuery',
        npm: 'jquery',
        requested: values.jquery,
        file: join('js', 'jquery.min.js'),
        setting: 'jQueryCDNUrl',
        url: version => `https://code.jquery.com/jquery-${version}.min.js`,
        banner: /^\/\*! jQuery v(\d+\.\d+\.\d+) /,
    },
    {
        name: 'jQuery UI',
        npm: 'jquery-ui',
        requested: values['jquery-ui'],
        file: join('js', 'jquery-ui.min.js'),
        setting: 'jQueryUICDNUrl',
        url: version => `https://code.jquery.com/ui/${version}/jquery-ui.min.js`,
        banner: /^\/\*! jQuery UI - v(\d+\.\d+\.\d+) /,
    },
];

function compare(a, b) {
    const x = a.split('.').map(Number);
    const y = b.split('.').map(Number);
    return x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
}

// The newest release (no pre-releases) of a major version on npm.
async function newest(name, major) {
    const response = await fetch(`https://registry.npmjs.org/${name}`, {
        headers: { accept: 'application/vnd.npm.install-v1+json' },
    });
    if (!response.ok)
        throw new Error(`npm registry: ${name}: HTTP ${response.status}`);
    const versions = Object.keys((await response.json()).versions)
        .filter(version => /^\d+\.\d+\.\d+$/.test(version) && version.split('.')[0] === major)
        .sort(compare);
    if (versions.length === 0)
        throw new Error(`npm registry: ${name} has no ${major}.x release`);
    return versions[versions.length - 1];
}

async function resolve(library) {
    if (/^\d+$/.test(library.requested))
        return newest(library.npm, library.requested);
    if (/^\d+\.\d+\.\d+$/.test(library.requested))
        return library.requested;
    throw new Error(`${library.name}: "${library.requested}" is neither a version (3.8.0) nor a major version (3)`);
}

const settingsPath = join(app, 'appsettings.json');
let settings = readFileSync(settingsPath, 'utf8');

for (const library of libraries) {
    const version = await resolve(library);
    const path = join(app, library.file);
    const current = (readFileSync(path, 'utf8').match(library.banner) || [])[1] || 'unknown';
    const url = library.url(version);

    const response = await fetch(url);
    if (!response.ok)
        throw new Error(`${url}: HTTP ${response.status}`);
    const code = await response.text();
    const downloaded = (code.match(library.banner) || [])[1];
    if (downloaded !== version)
        throw new Error(`${url} is not ${library.name} ${version} (its banner says ${downloaded || 'nothing'})`);
    writeFileSync(path, code);

    const setting = new RegExp(`("${library.setting}"\\s*:\\s*")[^"]*(")`, 'g');
    const matches = settings.match(setting) || [];
    if (matches.length !== 1)
        throw new Error(`appsettings.json: expected one "${library.setting}", found ${matches.length}`);
    settings = settings.replace(setting, `$1${url}$2`);

    console.log(`${library.name}: ${current} -> ${version} (${library.file}, ${library.setting})`);
}

writeFileSync(settingsPath, settings);
