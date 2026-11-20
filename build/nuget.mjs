// Packs the IgniteUI and IgniteUI.JP NuGet packages: the client files for ASP.NET MVC projects
// (docs/release-process.md).
//
//   npm run pack:nuget -- --version <version> [--out <folder>]
//
// After `npm run build -- --version <version>`. The licensed packages are packed from dist/RELEASE and the trial ones
// from dist/TRIAL, with IgniteUI.nuspec and IgniteUIJP.nuspec. Licensed and trial packages share their IDs, so they go
// to separate folders: <out>/licensed and <out>/trial (dist/nupkg by default). IgniteUI.targets, which copies the files
// into an ASP.NET Core project's wwwroot, gets the package's folder name in the NuGet cache: the version in lower case.
// Packing needs nuget.exe, so Windows.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(ROOT);

// A product version, such as 25.2.3 or 25.2.0-beta.1.
const VERSION = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$/;

const FLAVORS = [
    { folder: 'licensed', config: 'RELEASE', titleConfig: '' },
    { folder: 'trial', config: 'TRIAL', titleConfig: 'Trial' },
];
const NUSPECS = ['IgniteUI.nuspec', 'IgniteUIJP.nuspec'];
const TARGETS = './IgniteUI.targets';

const { values } = parseArgs({ options: { version: { type: 'string' }, out: { type: 'string' } } });
if (!VERSION.test(values.version ?? '')) {
    throw new Error(`"${values.version}" is not a product version, such as 25.2.3 or 25.2.0-beta.1.`);
}
const version = values.version;
const out = path.resolve(values.out ?? './dist/nupkg');

// Read and written back byte for byte. Only Node's own modules here: packing needs no npm ci.
const targets = fs.readFileSync(TARGETS, 'utf8');
fs.writeFileSync(TARGETS, targets.replace(/\(BuildNumber\)/g, version.toLowerCase()));
try {
    for (const { folder, config, titleConfig } of FLAVORS) {
        if (!fs.existsSync(`./dist/${config}/en/js`)) {
            throw new Error(`dist/${config} is missing; run npm run build -- --version ${version} first.`);
        }
        // The release packs the wrappers' packages into the same folders, so only earlier IgniteUI packages go.
        fs.mkdirSync(path.join(out, folder), { recursive: true });
        for (const name of fs.readdirSync(path.join(out, folder)).filter((name) => /^IgniteUI\..*\.nupkg$/.test(name))) {
            fs.rmSync(path.join(out, folder, name));
        }
        for (const nuspec of NUSPECS) {
            const args = ['pack', nuspec, '-Version', version, '-OutputDirectory', path.join(out, folder),
                '-Properties', `Config=${config};TitleConfig=${titleConfig}`, '-NonInteractive'];
            console.log(`\n> nuget ${args.join(' ')}`);
            execFileSync('nuget', args, { stdio: 'inherit' });
        }
    }
} finally {
    fs.writeFileSync(TARGETS, targets);
}
