// The versions of the NuGet packages and assemblies of packages/mvc, derived from one product version.
//
// A product version is a semantic version without build metadata: 25.2.3, or 25.2.0-beta.1 for a pre-release.
// - The MVC 4 and MVC 5 packages, and the IgniteUI client files package they depend on, carry it unchanged.
// - Infragistics.Web.AspNetCore puts the .NET major version it was last updated for in front of it: 10.25.2.3. That
//   number is the first part of VersionPrefix in its project file, raised when a .NET version is added.

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const MVC_ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

export const ASPNETCORE_PROJECT = join(MVC_ROOT, 'Infragistics.Web.AspNetCore', 'src', 'Infragistics.Web.AspNetCore',
    'Infragistics.Web.AspNetCore.csproj');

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
