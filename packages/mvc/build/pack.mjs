// Packs what build.mjs built into the NuGet packages of packages/mvc.
//
//   npm run pack:nuget -- --version <version> [--only mvc|aspnetcore] [--out <folder>]
//
// Each wrapper ships in four variants, as from the old pipeline: English and Japanese (the ".JP" package IDs), each
// licensed and trial. A licensed package and its trial share the package ID and differ in title and description, so
// they go to separate folders: <out>/licensed and <out>/trial.
//
// - Infragistics.Web.Mvc.4 and .5 are packed from Infragistics.Web.Mvc/*.nuspec with nuget.exe (Windows), from
//   bin/mvc4 and bin/mvc5. They depend on the IgniteUI client files package of the same version.
// - Infragistics.Web.AspNetCore is packed with `dotnet pack` from its project file (any OS), version 10.<version>
//   (version.mjs).
//
// --version is the product version (version.mjs). --out defaults to packages/mvc/bin/nupkg.

import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { ASPNETCORE_PROJECT, MVC_ROOT, aspNetCoreVersion, parseVersion } from './version.mjs';

const FLAVORS = [{ folder: 'licensed', configName: '' }, { folder: 'trial', configName: 'Trial' }];
const LANGUAGES = ['', '.JP'];

function run(command, args, cwd) {
    console.log(`\n> ${command} ${args.join(' ')}`);
    execFileSync(command, args, { cwd, stdio: 'inherit' });
}

function packMvc(version, out) {
    for (const wrapper of ['Mvc4', 'Mvc5']) {
        for (const { folder, configName } of FLAVORS) {
            for (const lang of LANGUAGES) {
                run('nuget', ['pack', `Infragistics.Web.${wrapper}.nuspec`, '-Version', version, '-OutputDirectory', join(out, folder),
                    '-Properties', `lang=${lang};ConfigName=${configName};bin=bin\\${wrapper.toLowerCase()};igniteuiVersion=${version}`,
                    '-NonInteractive'], join(MVC_ROOT, 'Infragistics.Web.Mvc'));
            }
        }
    }
}

function packAspNetCore(version, out) {
    for (const { folder, configName } of FLAVORS) {
        for (const lang of LANGUAGES) {
            run('dotnet', ['pack', ASPNETCORE_PROJECT, '--configuration', 'Release', '--no-build', '--no-restore',
                '--output', join(out, folder), `-property:Version=${aspNetCoreVersion(version)}`, `-property:lang=${lang}`,
                `-property:ConfigName=${configName}`], MVC_ROOT);
        }
    }
}

const { values } = parseArgs({ options: { version: { type: 'string' }, only: { type: 'string' }, out: { type: 'string' } } });
const { version } = parseVersion(values.version);
if (values.only && !['mvc', 'aspnetcore'].includes(values.only)) {
    throw new Error(`--only takes mvc or aspnetcore, not "${values.only}".`);
}
const out = resolve(values.out ?? join(MVC_ROOT, 'bin', 'nupkg'));
// The release packs the IgniteUI packages into the same folders, so only earlier wrapper packages go.
for (const { folder } of FLAVORS) {
    mkdirSync(join(out, folder), { recursive: true });
    for (const name of readdirSync(join(out, folder)).filter(name => /^Infragistics\.Web\..*\.nupkg$/.test(name))) {
        rmSync(join(out, folder, name));
    }
}

if (values.only !== 'aspnetcore') {
    packMvc(version, out);
}
if (values.only !== 'mvc') {
    packAspNetCore(version, out);
}

for (const { folder } of FLAVORS) {
    console.log(`\n${folder}:\n${readdirSync(join(out, folder)).map(name => `  ${name}`).join('\n')}`);
}
