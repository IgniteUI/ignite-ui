# Release process

How a release of Ignite UI for jQuery is versioned, built, signed and published.

> **Publishing a GitHub release publishes packages,** for real and at once, so do not publish one to try something.
> [Trying a build](#trying-a-build) says how to try one.

A release has two parts, which publishing a GitHub release in this repository starts:

| Part | Workflow | Publishes |
|---|---|---|
| The open-source package | [`npm-publish.yml`](../.github/workflows/npm-publish.yml) in this repository | `ignite-ui` on npmjs.org |
| The whole product | `ignite-ui-licensed-release.yml` in the private `IgniteUI/igniteui-actions` repository | the licensed and trial npm and NuGet packages ([where they go](#where-the-packages-go)) |

The product is not built here because the artifacts of a public repository can be downloaded by anyone.
[`trigger-licensed-release.yml`](../.github/workflows/trigger-licensed-release.yml) sends the release's tag to
`igniteui-actions`, which builds the tagged commit of this repository with the scripts of that commit.

The CDN archive and the source and symbols archives are built but not published yet. They wait for infrastructure
work (IgniteUI/igniteui-jquery#32 and IgniteUI/igniteui-jquery#355).

## Versions

A release has one **product version**: a semantic version without build metadata.

- `MAJOR.MINOR` is the volume, for example `25.2` or `26.1`.
- `PATCH` numbers the releases of a volume: `0` for its first release, then one more for each service release.
- A pre-release adds a label: `25.2.0-beta.1`, `25.2.0-rc.1`. Use dotted labels, so that `beta.10` sorts after
  `beta.9`. NuGet clients older than 4.3 (Visual Studio 2015) do not list pre-releases with dotted labels; released
  versions are not affected.

Every package and assembly is versioned from it:

| What | `25.2.3` | `25.2.0-beta.1` |
|---|---|---|
| npm `@infragistics/ignite-ui-full`, `@infragistics/ignite-ui-trial` | `25.2.3` | `25.2.0-beta.1` |
| `<build_number>` in the scripts and style sheets | `25.2.3` | `25.2.0-beta.1` |
| NuGet `IgniteUI`, `IgniteUI.JP` | `25.2.3` | `25.2.0-beta.1` |
| NuGet `Infragistics.Web.Mvc.4`, `Infragistics.Web.Mvc.5` (and `.JP`) | `25.2.3` | `25.2.0-beta.1` |
| Their dependency on `IgniteUI` (or `IgniteUI.JP`) | `25.2.3` | `25.2.0-beta.1` |
| MVC 4 / MVC 5 assembly version | `4.25.2.3` / `5.25.2.3` | `4.25.2.0` / `5.25.2.0` |
| NuGet `Infragistics.Web.AspNetCore` (and `.JP`) | `10.25.2.3` | `10.25.2-beta.1` |
| Infragistics.Web.AspNetCore assembly version | `10.25.2.3` | `10.25.2.0` |
| Source and symbols archives | `IgniteUI_20252.3_Source.zip` | `IgniteUI_20252.0-beta.1_Source.zip` |

- **Assembly versions** cannot carry a pre-release label. A pre-release's assemblies get its numbers, and the full
  version goes into their informational version.
- **The leading `10`** of the ASP.NET Core version is the .NET version the wrapper was last updated for. It is the
  first part of `VersionPrefix` in its project file, and is raised by hand when a .NET version is added. NuGet drops a
  trailing `.0`, so `10.25.2.0` is published as `10.25.2`.
- **The release year** goes into the copyright notices (`<year>` in the scripts, `EndCopyrightYear` in the MVC
  wrapper).

Nothing in the repository is edited for a release; the release build stamps every version. The committed
placeholders stay: `0.0.1` in the root `package.json`, `<build_number>` in the sources, and the MVC wrapper's
`AssemblyVersion.cs`.

## Starting a release

A release is started by **publishing a GitHub release**. Its tag is the product version, exactly: `25.2.3`, with no
`v`.

- Tick *Set as a pre-release* exactly when the version has a label. `npm-publish.yml` and
  `trigger-licensed-release.yml` both stop if the two disagree, so such a release publishes nothing. The licensed
  release itself does not get the setting and goes by the version alone, as both workflows do when they are run by
  hand.
- Create the tag on the commit to release, normally on `master`.
- A draft release starts nothing; publishing it does.

If the licensed release did not start, run *trigger licensed release* by hand with the tag to send it again.

### Trying a build

- **The open-source package:** run *npm publish* here by hand with a version. It does everything but publish.
- **The whole product:** run *Ignite UI for jQuery Licensed Release Pipeline* in `igniteui-actions` by hand, with a
  version that has not been released (`26.1.0-ci.1`), `ref` set to a branch of this repository, signing off and the
  dry run on. It builds and packs everything, checks the NuGet packages against the feeds and runs
  `npm publish --dry-run`. A build from a branch is never published.

## What a licensed release run does

1. **Checks the version** against the rules above, works out every derived version and looks up the tag's commit. Every
   job builds that commit, even if the tag moves during the run.
2. **Builds the client files** (Ubuntu): `npm run build -- --version <version>`. Then it packs:
   - the two npm packages, with `npm pack`;
   - the CDN archive (`npm run pack:cdn`), laid out as the Azure DevOps build laid it out: the English licensed files,
     with the TypeScript definitions in `typings/`, under `<patch>/` (`0-beta.1/` for a pre-release; the old build used
     its build counter), and the English trial files under `latest/`. The scripts and style sheets are gzipped under
     their own names, as the CDN serves them.
3. **Builds the wrappers** (`packages/mvc`, Windows): MVC 4 and MVC 5 with Visual Studio's MSBuild, and the ASP.NET
   Core wrapper with the dotnet CLI (`npm run build`). They are strong-named with the organization's key, which the
   job writes from the `IG_STRONG_NAME_KEY` secret to a temporary file and deletes afterwards. The same job builds the
   source archive (the wrappers' sources as they were built, without the build files, the tests and the unbuilt
   projects) and the symbols archive (the wrappers' `.pdb` files), with `npm run pack:archives`.
4. **Signs the wrapper assemblies** (Authenticode, Windows), then checks the signatures against the pinned certificate.
5. **Packs** the NuGet packages (Windows), each in four variants: English and Japanese (`.JP`), licensed and trial.
   - `IgniteUI` from `IgniteUI.nuspec` and `IgniteUIJP.nuspec` (`npm run pack:nuget` at the root);
   - `Infragistics.Web.Mvc.4`, `.5` and `Infragistics.Web.AspNetCore` (`npm run pack:nuget` in `packages/mvc`).

   It checks that the packed assemblies are strong-named with the organization's key and signed.
6. **Checks the NuGet packages against their feeds:** all of them are there, they depend on each other at this
   release's version, and none is on a feed already from another build. Nothing is published if this fails.
7. **Signs the NuGet packages** with the same certificate and checks the signatures.
8. **Publishes** the npm and NuGet packages ([below](#where-the-packages-go)), once all of the above has succeeded.

The run keeps these artifacts for 30 days:

| Artifact | Contents |
|---|---|
| `npm` | `infragistics-ignite-ui-full-<version>.tgz`, `infragistics-ignite-ui-trial-<version>.tgz` |
| `nuget-licensed` | the 8 licensed packages: `IgniteUI`, `Infragistics.Web.Mvc.4`, `.5`, `Infragistics.Web.AspNetCore`, each with `.JP` |
| `nuget-trial` | the 8 trial packages, with the same IDs |
| `source-and-symbols` | `IgniteUI_<year><volume>.<patch>_Source.zip`, `IgniteUI_<year><volume>.<patch>_Symbols.zip` |
| `cdn` | `IgniteUI_CDN_Files.zip` |
| `nuget-unsigned` | all 16 packages before they are signed; the only NuGet artifact of a run without signing. Kept for one day when the run signs |

The other artifacts (`npm-licensed-package`, `npm-trial-package`, `client-files`, `wrapper-binaries` and
`wrapper-binaries-signed`) pass files from one job to the next and are kept for one day.

Licensed and trial NuGet packages share their IDs, as before: the trial ones differ in title, description and, for
`IgniteUI`, in the files (the licensing module and the watermark). They are told apart by the feed they go to.

### Signing

Signing follows igniteui-blazor's release (`igniteui-blazor-lite-release.yml`). The certificate never leaves the
organization's code-signing Key Vault; the signing jobs log in with OpenID Connect as a managed identity whose
federated credentials are managed in `IgniteUI/igniteui-actions`. The credential of the release admits only jobs in that
repository's **`nuget-org-publish` environment**, which needs a maintainer's approval, once for the assemblies and once
for the packages. The signing jobs use the `sign` tool (`dotnet tool run sign`, pinned in
`.config/dotnet-tools.json`). Every signature is checked against the certificate fingerprints pinned in
`.github/signing/IG.authenticode-certificates.sha256`, with igniteui-blazor's scripts in `.github/scripts`. The tool's
version, the fingerprints and the scripts are those of the tagged commit of this repository.

npm packages cannot be Authenticode-signed. `ignite-ui` has npm's provenance attestation, which trusted publishing
adds. The licensed and trial packages have none yet (IgniteUI/igniteui-jquery#30).

Strong naming is not a security boundary (Microsoft says so), so the strong-name key is an organization secret
rather than a Key Vault key. It stays out of the repository, and the public key is pinned: the release fails if an
assembly's public key differs from `.github/signing/IG.publickey.hex` (token `7dd5c3163f2cd0cb`), because
customers' configuration files bind to that token.

## Pinned inputs

The controls are built from the tagged commit. The data visualization modules come from
`@infragistics/ignite-ui-xplatform`, a version on the private feed that the root `package.json` pins, so a tag records
it too.

Raise it in a pull request before the release, with a changelog entry when it brings a fix or a feature (`CLAUDE.md`,
rule 9).

## Branches

Releases are tagged on `master`. When `master` moves on to the next volume while the current one still needs service
releases, cut a branch for that volume from its last release tag (`26.1`, for example). It carries the same builds and
workflows, so its releases work the same way.

Volumes up to 25.1 are not released from here: their branches in this repository (`16.2` … `24.1`) contain only the
open-source controls and none of this tooling. A service release of those volumes, if one is ever needed, goes through
the Azure DevOps definitions.

## Order of operations

1. **Pinned inputs:** raise the xplatform package if the release needs it (pull request).
2. **Changelog:** in a pull request, rename `Unreleased` in `CHANGELOG.md` to `<version> - <yyyy-mm-dd>` and start a
   new, empty `Unreleased`. Pre-releases keep `Unreleased`.
3. **Release:** publish a GitHub release on the merge commit, with the tag `<version>` and the changelog section as its
   notes; tick *Set as a pre-release* for a pre-release.
4. **Approve the open-source package:** the `npm` deployment of the *npm publish* run in this repository.
5. **Approve the licensed release:** the `nuget-org-publish` deployments of its run in `igniteui-actions`. It asks three
   times: to sign the assemblies, to sign the NuGet packages and to publish to nuget.org. Approve them within a day,
   because the files passed between the jobs are kept for a day only. Before the third one, check the `nuget-trial`
   artifact: a version on nuget.org cannot be replaced or deleted.
6. **Check the packages** on the feeds: IDs, versions, npm tags, signatures.
7. **Take the archives** that are not published yet from the run's artifacts, within 30 days.

If a publish job fails, use *Re-run failed jobs*, not *Re-run all jobs*. The job skips the NuGet packages that are on the
feed already. A new build has other files, and the run refuses to publish them next to packages of the first one.

## Where the packages go

Pre-releases go to the same places as releases.

| What | Where |
|---|---|
| npm `ignite-ui` | npmjs.org |
| npm `@infragistics/ignite-ui-full`, `@infragistics/ignite-ui-trial` | the licensed feed, `packages.infragistics.com` |
| NuGet licensed packages | the licensed feed, `packages.infragistics.com` |
| NuGet trial packages | nuget.org |
| CDN archive | not published yet (IgniteUI/igniteui-jquery#32). Azure DevOps put it under `cdn-na.infragistics.com/igniteui/<year>.<volume>/`: trial files in `latest/`, licensed files in a folder per release |
| Source and symbols archives | not published yet (IgniteUI/igniteui-jquery#355). Azure DevOps copied them to an internal file share, for the customer download pages |

The settings outside the repositories' files are described in [`development.md`](development.md#building-the-open-source-package)
for npmjs.org, and in the README of `igniteui-actions` for the other feeds.

### npm tags

Every npm package gets its tag by the same rules, so that no tag moves to an older version, whatever the order of the
releases:

| Version | Tag |
|---|---|
| the newest release | `latest` |
| the newest pre-release | `next` |
| the newest release of an older line | the tag of its line, `release-25.2` |
| any other version | a tag of its own, `release-25.2.3` |
