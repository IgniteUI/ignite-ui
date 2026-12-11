// Builds the server-side wrappers in packages/mvc, in Release.
//
//   npm run build -- [--only mvc|aspnetcore] [--key <file>] [--version <version>]
//
// - MVC 4 and MVC 5 (Infragistics.Web.Mvc/Infragistics.Web.Mvc4.csproj and Mvc5.csproj) are classic .NET Framework
//   projects. They build on Windows only, with the MSBuild of Visual Studio (found with vswhere), after nuget.exe
//   restores packages.Infragistics.Web.Mvc4.config and Mvc5.config. Those lists also bring the .NET Framework 4.0 and
//   4.5 reference assemblies, because current Visual Studio versions no longer install those targeting packs.
//   The two projects share a folder and its bin and obj folders, so each gets its own: Infragistics.Web.Mvc/bin/mvc4
//   and bin/mvc5, which the nuspecs pack from (pack.mjs).
// - Infragistics.Web.AspNetCore builds on any OS with the dotnet CLI, for every target framework.
//
// --key strong-names every assembly with the given key file. Only release builds have the key (CLAUDE.md, "Strong
// naming"); without it the assemblies are not strong-named.
// --version gives the assemblies a release's version (version.mjs) and the current year as copyright year. The MVC
// wrapper's AssemblyVersion.cs is stamped for the build and restored afterwards.

import { execFileSync } from 'node:child_process';
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { MVC_ASSEMBLY_VERSION, MVC_ROOT, aspNetCoreVersion, parseVersion, stampAssemblyVersion } from './version.mjs';

const MVC_DIR = join(MVC_ROOT, 'Infragistics.Web.Mvc');

const WRAPPERS = [
    { project: 'Infragistics.Web.Mvc4', folder: 'mvc4', referenceAssemblies: 'Microsoft.NETFramework.ReferenceAssemblies.net40' },
    { project: 'Infragistics.Web.Mvc5', folder: 'mvc5', referenceAssemblies: 'Microsoft.NETFramework.ReferenceAssemblies.net45' },
];

function run(command, args, cwd) {
    console.log(`\n> ${command} ${args.join(' ')}`);
    execFileSync(command, args, { cwd, stdio: 'inherit' });
}

/** The MSBuild of the newest Visual Studio installation. */
function findMSBuild() {
    const vswhere = join(process.env['ProgramFiles(x86)'] ?? 'C:\\Program Files (x86)', 'Microsoft Visual Studio',
        'Installer', 'vswhere.exe');
    const found = execFileSync(vswhere, ['-latest', '-products', '*', '-requires', 'Microsoft.Component.MSBuild',
        '-find', 'MSBuild\\**\\Bin\\MSBuild.exe'], { encoding: 'utf8' }).trim().split(/\r?\n/)[0];
    if (!found) {
        throw new Error('No Visual Studio installation with MSBuild was found.');
    }
    return found;
}

/** The version of a package in a packages.config file. */
function packageVersion(config, id) {
    for (const [, packageId, version] of readFileSync(config, 'utf8').matchAll(/<package\s+id="([^"]+)"\s+version="([^"]+)"/g)) {
        if (packageId === id) {
            return version;
        }
    }
    throw new Error(`${config} does not list ${id}.`);
}

function buildMvc(keyArgs, version) {
    if (process.platform !== 'win32') {
        throw new Error('The MVC 4 and MVC 5 wrappers build only on Windows, with Visual Studio.');
    }
    const msbuild = findMSBuild();
    const original = readFileSync(MVC_ASSEMBLY_VERSION, 'utf8');
    if (version) {
        writeFileSync(MVC_ASSEMBLY_VERSION, stampAssemblyVersion(original, version, new Date().getUTCFullYear()));
    }
    try {
        for (const { project, folder, referenceAssemblies } of WRAPPERS) {
            run('nuget', ['restore', `${project}.sln`, '-NonInteractive'], MVC_DIR);
            const referencesVersion = packageVersion(join(MVC_DIR, `packages.${project}.config`), referenceAssemblies);
            const outDir = join(MVC_DIR, 'bin', folder);
            const objDir = join(MVC_DIR, 'obj', folder);
            rmSync(outDir, { recursive: true, force: true });
            rmSync(objDir, { recursive: true, force: true });
            // OutputPath, not OutDir: with an OutDir of its own, a web application project also copies itself into
            // _PublishedWebsites.
            run(msbuild, [`${project}.csproj`, '-nologo', '-verbosity:minimal', '-target:Rebuild', '-property:Configuration=Release',
                `-property:OutputPath=${outDir}\\`, `-property:IntermediateOutputPath=${objDir}\\`,
                `-property:TargetFrameworkRootPath=${join(MVC_DIR, 'packages', `${referenceAssemblies}.${referencesVersion}`, 'build')}`,
                ...keyArgs], MVC_DIR);
        }
    } finally {
        writeFileSync(MVC_ASSEMBLY_VERSION, original);
    }
}

function buildAspNetCore(keyArgs, version) {
    const versionArgs = version
        ? [`-property:Version=${aspNetCoreVersion(version)}`, '-property:ContinuousIntegrationBuild=true']
        : [];
    // An incremental build keeps an assembly compiled without the key, so a build with the key starts over.
    run('dotnet', ['build', join('Infragistics.Web.AspNetCore', 'src', 'Infragistics.Web.AspNetCore'), '--configuration',
        'Release', ...(keyArgs.length ? ['--no-incremental'] : []), ...keyArgs, ...versionArgs], MVC_ROOT);
}

const { values } = parseArgs({ options: { only: { type: 'string' }, key: { type: 'string' }, version: { type: 'string' } } });
if (values.only && !['mvc', 'aspnetcore'].includes(values.only)) {
    throw new Error(`--only takes mvc or aspnetcore, not "${values.only}".`);
}
const version = values.version === undefined ? undefined : parseVersion(values.version).version;
const keyArgs = values.key ? [`-property:AssemblyOriginatorKeyFile=${resolve(values.key)}`] : [];

if (values.only !== 'aspnetcore') {
    buildMvc(keyArgs, version);
}
if (values.only !== 'mvc') {
    buildAspNetCore(keyArgs, version);
}
