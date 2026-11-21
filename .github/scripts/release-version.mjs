// The version a run of release.yml builds, and whether it signs (docs/release-process.md).
//
// - A published GitHub release: its tag is the product version, and "Set as a pre-release" must be ticked exactly
//   when the version has a pre-release label. Always signed.
// - A run started by hand: the version and the signing choice from its inputs.
// - A pull request that changes the release tooling: 0.0.0-ci.<run number>, neither signed nor strong-named.
//
// Writes `version` and `sign` to $GITHUB_OUTPUT and the derived versions to the job summary.

import { appendFileSync } from 'node:fs';
import { aspNetCoreVersion, archiveName, parseVersion } from '../../packages/mvc/build/version.mjs';

const env = process.env;
let version;
let sign;

switch (env.EVENT_NAME) {
    case 'release': {
        version = env.RELEASE_TAG;
        const { prerelease } = parseVersion(version);
        const markedAsPrerelease = env.RELEASE_PRERELEASE === 'true';
        if (markedAsPrerelease !== Boolean(prerelease)) {
            throw new Error(prerelease
                ? `${version} is a pre-release version, but the release is not marked as a pre-release.`
                : `${version} is not a pre-release version, but the release is marked as a pre-release.`);
        }
        sign = true;
        break;
    }
    case 'workflow_dispatch':
        version = (env.INPUT_VERSION ?? '').trim();
        parseVersion(version);
        sign = env.INPUT_SIGN === 'true';
        break;
    case 'pull_request':
        version = `0.0.0-ci.${env.RUN_NUMBER}`;
        sign = false;
        break;
    default:
        throw new Error(`release.yml does not handle the "${env.EVENT_NAME}" event.`);
}

appendFileSync(env.GITHUB_OUTPUT, `version=${version}\nsign=${sign}\n`);

const { major, minor, patch } = parseVersion(version);
appendFileSync(env.GITHUB_STEP_SUMMARY, [
    `### Release ${version}`,
    '',
    '| What | Version |',
    '|---|---|',
    `| npm packages, IgniteUI, Infragistics.Web.Mvc.4 and .5 | \`${version}\` |`,
    `| MVC 4 / MVC 5 assemblies | \`4.${major}.${minor}.${patch}\` / \`5.${major}.${minor}.${patch}\` |`,
    `| Infragistics.Web.AspNetCore | \`${aspNetCoreVersion(version)}\` |`,
    `| Source and symbols archives | \`${archiveName(version, 'Source')}\`, \`${archiveName(version, 'Symbols')}\` |`,
    '',
    env.EVENT_NAME === 'pull_request'
        ? '**Neither signed nor strong-named:** a pull request run only checks that everything builds and packs.'
        : sign ? 'The assemblies and NuGet packages are signed.' : '**Not signed:** the packages are for checking only.',
    '',
].join('\n'));
