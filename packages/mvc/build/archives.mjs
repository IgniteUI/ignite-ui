// Builds the wrappers' source and symbols archives, which customers with a source license download. It replaces the
// old build's Utils/BuildTasks.proj (target PackageSourceCode), whose MSBuild tasks only existed on the build agents.
//
//   npm run pack:archives -- --version <version> [--out <folder>]
//
// After `npm run build -- --version <version>`:
// - IgniteUI_<year><volume>.<patch>_Source.zip (archiveName in version.mjs): the sources in packages/mvc, with
//   AssemblyVersion.cs stamped as the release built it and without its public key, the source control bindings in
//   the solutions and projects, or the files BuildTasks.proj left out. Also left out: what came after it, the build
//   scripts and the test projects.
// - IgniteUI_<year><volume>.<patch>_Symbols.zip: the .pdb files of the shipped assemblies, in MVC4/, MVC5/ and
//   AspNetCore/<target framework>/. The old archive had only AspNetCore/net46, through a stale filter.

import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { zipSync } from 'fflate';
import { MVC_ROOT, archiveName, parseVersion, stampAssemblyVersion } from './version.mjs';

// Paths relative to packages/mvc, with forward slashes, compared without regard to case as on Windows.
const EXCLUDED_FOLDERS = [
    // Left out by BuildTasks.proj.
    'Infragistics.Web.Mvc.Mobile/', 'Infragistics.Web.Mvc.Scaffolding/', 'NuGetPackages/', 'Utils/',
    // Added since.
    'build/', 'node_modules/', 'Infragistics.Web.Mvc.Tests/', 'Infragistics.Web.AspNetCore/test/',
].map(folder => folder.toLowerCase());
// Any folder with these names, at any depth: build output, restored packages, IDE state.
const EXCLUDED_FOLDER_NAMES = ['bin', 'obj', 'packages', 'nugetpackages', '.vs', 'node_modules'];
// File names, matched case-insensitively. The *.MVC.*, *.MVC2.* and *.MVC3.* patterns of BuildTasks.proj drop the
// unbuilt MVC 1-3 projects and, with them, every other file whose name contains ".Mvc." (some IntelliSense files).
const EXCLUDED_FILES = [
    /\.md$/, /^\.git/, /\.git$/, /\.vssscc$/, /\.vspscc$/, /\.vsprops$/, /\.props$/, /versionless\.sln$/,
    /\.mvc\./, /\.mvc2\./, /\.mvc3\./, /\.key$/, /\.snk$/, /\.user$/, /\.suo$/, /^package(-lock)?\.json$/,
];

function isSource(relativePath) {
    const path = relativePath.toLowerCase();
    const segments = path.split('/');
    const name = segments.pop();
    return !EXCLUDED_FOLDERS.some(folder => path.startsWith(folder))
        && !segments.some(segment => EXCLUDED_FOLDER_NAMES.includes(segment))
        && !EXCLUDED_FILES.some(pattern => pattern.test(name));
}

/** Every file under a folder, as paths relative to it with forward slashes. */
function filesUnder(folder) {
    return readdirSync(folder, { recursive: true, withFileTypes: true })
        .filter(entry => entry.isFile())
        .map(entry => join(entry.parentPath, entry.name).slice(folder.length + 1).replace(/\\/g, '/'))
        .sort();
}

/** A source file as it goes into the archive. */
function cleaned(relativePath, content, version, year) {
    const name = relativePath.toLowerCase();
    if (name.endsWith('.sln')) {
        return Buffer.from(content.toString('utf8')
            .replace(/GlobalSection\(TeamFoundationVersionControl\)[\s\S]*?EndGlobalSection/g, ' '));
    }
    if (name.endsWith('.csproj')) {
        return Buffer.from(content.toString('utf8')
            .replace(/<(SccProjectName|SccLocalPath|SccAuxPath|SccProvider)>[^<]*<\/\1>/g, ' '));
    }
    if (relativePath === 'Infragistics.Web.Mvc/AssemblyVersion.cs') {
        return Buffer.from(stampAssemblyVersion(content.toString('utf8'), version, year)
            .replace(/PublicKey\s*=[^;]*;/, 'PublicKey = "";'));
    }
    return content;
}

function sourceArchive(version, year) {
    const files = {};
    for (const relativePath of filesUnder(MVC_ROOT).filter(isSource)) {
        files[relativePath] = cleaned(relativePath, readFileSync(join(MVC_ROOT, relativePath)), version, year);
    }
    return files;
}

function symbolsArchive() {
    const files = {};
    for (const [folder, bin] of [['MVC4', 'Infragistics.Web.Mvc/bin/mvc4'], ['MVC5', 'Infragistics.Web.Mvc/bin/mvc5']]) {
        files[`${folder}/Infragistics.Web.Mvc.pdb`] = readFileSync(join(MVC_ROOT, bin, 'Infragistics.Web.Mvc.pdb'));
    }
    const aspNetCoreBin = join(MVC_ROOT, 'Infragistics.Web.AspNetCore', 'src', 'Infragistics.Web.AspNetCore', 'bin', 'Release');
    const pdbs = filesUnder(aspNetCoreBin).filter(path => /^[^/]+\/Infragistics\.Web\.AspNetCore\.pdb$/.test(path));
    if (pdbs.length === 0) {
        throw new Error(`No Infragistics.Web.AspNetCore.pdb under ${aspNetCoreBin}.`);
    }
    for (const path of pdbs) {
        files[`AspNetCore/${path}`] = readFileSync(join(aspNetCoreBin, path));
    }
    return files;
}

function write(out, name, files) {
    writeFileSync(join(out, name), zipSync(files, { level: 9 }));
    console.log(`${name}: ${Object.keys(files).length} files`);
}

const { values } = parseArgs({ options: { version: { type: 'string' }, out: { type: 'string' } } });
const { version } = parseVersion(values.version);
const out = resolve(values.out ?? join(MVC_ROOT, 'bin', 'archives'));
mkdirSync(out, { recursive: true });

write(out, archiveName(version, 'Source'), sourceArchive(version, new Date().getUTCFullYear()));
write(out, archiveName(version, 'Symbols'), symbolsArchive());
