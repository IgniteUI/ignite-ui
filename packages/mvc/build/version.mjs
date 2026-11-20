// The versions of the NuGet packages and assemblies of packages/mvc, derived from one product version
// (docs/release-process.md).
//
// A product version is a semantic version without build metadata: 25.2.3, or 25.2.0-beta.1 for a pre-release.
// - The MVC 4 and MVC 5 packages, and the IgniteUI client files package they depend on, carry it unchanged.
// - The MVC 4 and MVC 5 assemblies are <CLR>.<major>.<minor>.<patch>: 4.25.2.3 and 5.25.2.3. AssemblyVersion.cs builds
//   that number from MajorMinor and Revision, which a release build stamps (stampAssemblyVersion).
// - Infragistics.Web.AspNetCore puts the .NET major version it was last updated for in front of it: 10.25.2.3. That
//   number is the first part of VersionPrefix in its project file, raised when a .NET version is added.

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const MVC_ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

export const ASPNETCORE_PROJECT = join(MVC_ROOT, 'Infragistics.Web.AspNetCore', 'src', 'Infragistics.Web.AspNetCore',
    'Infragistics.Web.AspNetCore.csproj');

export const MVC_ASSEMBLY_VERSION = join(MVC_ROOT, 'Infragistics.Web.Mvc', 'AssemblyVersion.cs');

const VERSION = /^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?$/;

/** Splits a product version into its parts, or throws when it is not one. */
export function parseVersion(version) {
    const match = VERSION.exec(version ?? '');
    if (!match) {
        throw new Error(`"${version}" is not a product version, such as 25.2.3 or 25.2.0-beta.1.`);
    }
    const [, major, minor, patch, prerelease] = match;
    return { version, major: Number(major), minor: Number(minor), patch: Number(patch), prerelease: prerelease ?? '' };
}

/** The version of the Infragistics.Web.AspNetCore package and assembly for a product version: 10.25.2.3. */
export function aspNetCoreVersion(version) {
    parseVersion(version);
    const prefix = /<VersionPrefix>(\d+)\./.exec(readFileSync(ASPNETCORE_PROJECT, 'utf8'));
    if (!prefix) {
        throw new Error(`No VersionPrefix in ${ASPNETCORE_PROJECT}.`);
    }
    return `${prefix[1]}.${version}`;
}

/**
 * The file name of the wrappers' source or symbols archive (kind 'Source' or 'Symbols'), as the old build named
 * them: IgniteUI_20252.3_Source.zip for 25.2.3, IgniteUI_20252.0-beta.1_Source.zip for 25.2.0-beta.1.
 */
export function archiveName(version, kind) {
    const { major, minor, patch, prerelease } = parseVersion(version);
    return `IgniteUI_${2000 + major}${minor}.${patch}${prerelease ? `-${prerelease}` : ''}_${kind}.zip`;
}

/**
 * The MVC wrapper's AssemblyVersion.cs with a release's version and copyright year: MajorMinor and Revision make the
 * assembly version, InformationalVersion carries the whole version, pre-release label included.
 */
export function stampAssemblyVersion(text, version, year) {
    const { major, minor, patch } = parseVersion(version);
    const replacements = [
        [/EndCopyrightYear = "\d+";/, `EndCopyrightYear = "${year}";`],
        [/MajorMinor = "[\d.]+";/, `MajorMinor = "${major}.${minor}";`],
        [/Revision = "\d+";/, `Revision = "${patch}";`],
        [/InformationalVersion = Version;/, `InformationalVersion = "${version}";`],
    ];
    for (const [pattern, value] of replacements) {
        if (!pattern.test(text)) {
            throw new Error(`AssemblyVersion.cs has nothing that matches ${pattern}.`);
        }
        text = text.replace(pattern, value);
    }
    return text;
}
