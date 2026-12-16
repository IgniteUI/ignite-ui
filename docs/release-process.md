# Release process

How a release of Ignite UI for jQuery is versioned, built and signed from this repository. It replaces the
classic Azure DevOps definitions: one build per product and volume (`ignite-ui-25.1`, `ignite-ui-mvc-25.1`),
queued by hand after their variables had been edited for the release, and signed on an on-premises machine.

> **Publishing a GitHub release publishes a package.** It puts the open-source `ignite-ui` package on npmjs.org,
> for real and at once ([`npm-publish.yml`](../.github/workflows/npm-publish.yml)), so do not publish one to try
> something. To try a version, run that workflow by hand.
>
> **The licensed and trial packages are not released from here at present.** The release workflow this page
> describes, `.github/workflows/release.yml`, was removed when the product moved into this repository (#2311). Its
> runs end with the built product as workflow artifacts, and the artifacts of a public repository can be downloaded
> by anyone. The page describes the process as it was designed; the build, signing and packing move
> to the private `IgniteUI/igniteui-actions` repository (#2315). Publishing a GitHub release here already tells that
> repository about it (`.github/workflows/trigger-licensed-release.yml` sends the tag), but nothing there builds
> the release yet.

Publishing the licensed and trial packages is not wired up yet. A release run ends with workflow artifacts, which
are kept for one day. Publishing to the feeds and the CDN will be added by #30, #31 and the CDN deployment.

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
placeholders stay: `0.0.1` in `packages/igniteui/package.json`, `<build_number>` in the sources, and the MVC wrapper's
`AssemblyVersion.cs`.

## Starting a release

A release is started by **publishing a GitHub release**. Its tag is the product version, exactly: `25.2.3`, with no
`v`.

- Tick *Set as a pre-release* exactly when the version has a label. The workflow stops if the two disagree.
- Create the tag on the commit to release, normally on `master`.
- A draft release starts nothing; publishing it does.

`.github/workflows/release.yml` runs from the tagged commit. It also runs:

- by hand (*Run workflow*), with a version and signing turned on or off, to try a build without a release;
- on pull requests that change the release tooling, versioned `0.0.0-ci.<run number>`. Such a run executes the pull
  request's own code, so it gets neither the strong-name key nor the signing jobs: it only checks that everything
  builds and packs. Dependabot and fork pull requests get no secrets and skip it.

## What a release run does

1. **Checks the version** against the rules above and works out every derived version.
2. **Builds the client files** (`packages/igniteui`, Ubuntu): `npm run build -- --version <version>`. Then it packs:
   - the two npm packages, with `npm pack`;
   - the CDN archive, laid out as the Azure DevOps build laid it out: the English licensed files, with the
     TypeScript definitions in `typings/`, under `<patch>/` (`0-beta.1/` for a pre-release; the old build used its
     build counter), and the English trial files under `latest/`. The scripts and style sheets are gzipped under
     their own names, as the CDN serves them.
3. **Builds the wrappers** (`packages/mvc`, Windows): MVC 4 and MVC 5 with Visual Studio's MSBuild, and the ASP.NET
   Core wrapper with the dotnet CLI (`npm run build`). They are strong-named with the organization's key, which the
   job writes from the `IG_STRONG_NAME_KEY` secret to a temporary file and deletes afterwards. The same job builds the
   source archive (the wrappers' sources as they were built, without the build files, the tests and the unbuilt
   projects) and the symbols archive (the wrappers' `.pdb` files), with `npm run pack:archives`.
4. **Signs the wrapper assemblies** (Authenticode, Windows) with the certificate in Azure Key Vault, then checks the
   signatures against the pinned certificate.
5. **Packs** the NuGet packages (Windows), each in four variants: English and Japanese (`.JP`), licensed and trial.
   - `IgniteUI` from `packages/igniteui/IgniteUI.nuspec` and `IgniteUIJP.nuspec` (`npm run pack:nuget` there);
   - `Infragistics.Web.Mvc.4`, `.5` and `Infragistics.Web.AspNetCore` (`npm run pack:nuget` in `packages/mvc`).

   It checks that the packed assemblies are strong-named with the organization's key and signed.
6. **Signs the NuGet packages** with the same certificate and checks the signatures.
7. **Uploads the artifacts**, kept for one day:

   | Artifact | Contents |
   |---|---|
   | `npm` | `infragistics-ignite-ui-full-<version>.tgz`, `infragistics-ignite-ui-trial-<version>.tgz` |
   | `nuget-licensed` | the 8 licensed packages: `IgniteUI`, `Infragistics.Web.Mvc.4`, `.5`, `Infragistics.Web.AspNetCore`, each with `.JP` |
   | `nuget-trial` | the 8 trial packages, with the same IDs |
   | `source-and-symbols` | `IgniteUI_<year><volume>.<patch>_Source.zip`, `IgniteUI_<year><volume>.<patch>_Symbols.zip` |
   | `cdn` | `IgniteUI_CDN_Files.zip` |
   | `nuget-unsigned` | all 16 packages before they are signed; the only NuGet artifact of a run without signing |

Licensed and trial NuGet packages share their IDs, as before: the trial ones differ in title, description and, for
`IgniteUI`, in the files (the licensing module and the watermark). They are told apart by the feed they go to.

### Signing

Signing follows igniteui-blazor's release (`igniteui-blazor-lite-release.yml`). The certificate never leaves the
organization's code-signing Key Vault; the signing jobs log in with OpenID Connect as a managed identity whose
federated credentials are managed in `IgniteUI/igniteui-actions`. This repository's credential admits only jobs in its **`nuget-org-publish`
environment**, which needs a maintainer's approval, once for the assemblies and once for the packages, and accepts
only version tags and `master`. The signing jobs use the `sign` tool (`dotnet tool run sign`, pinned in
`.config/dotnet-tools.json`). Every signature is checked against the certificate fingerprints pinned in
`.github/signing/IG.authenticode-certificates.sha256`, with igniteui-blazor's scripts in `.github/scripts`.

npm packages cannot be Authenticode-signed. Their provenance is attested when they are published (#30).

Strong naming is not a security boundary (Microsoft says so), so the strong-name key is an organization secret
rather than a Key Vault key. It stays out of the repository, and the public key is pinned: the release fails if an
assembly's public key differs from `.github/signing/IG.publickey.hex` (token `7dd5c3163f2cd0cb`), because
customers' configuration files bind to that token.

## Pinned inputs

The client files are built from inputs pinned in `packages/igniteui/package.json`, so a tag records them:

- the open-source controls: the `ignite-ui` dependency, a commit of
  [IgniteUI/ignite-ui](https://github.com/IgniteUI/ignite-ui);
- the data visualization modules: `@infragistics/ignite-ui-xplatform`, a version on the private feed.

Raise either in a pull request before the release, with a changelog entry when it brings a fix or a feature
(`CLAUDE.md`, rule 9).

## Branches

Releases are tagged on `master`. When `master` moves on to the next volume while the current one still needs service
releases, cut a branch for that volume from its last release tag (`26.1`, for example). It carries the same release
workflow and builds, so its releases work the same way.

The branches of 25.1 and older (`17.2` … `24.2`) are not built here: they contain only the client files and none of
this tooling. A service release of those volumes, if one is ever needed, goes through the Azure DevOps definitions.

## Order of operations

1. **Pinned inputs:** raise `ignite-ui` or the xplatform package if the release needs it (pull request).
2. **Changelog:** in a pull request, rename `Unreleased` in `CHANGELOG.md` to `<version> - <yyyy-mm-dd>` and start a
   new, empty `Unreleased`. Pre-releases keep `Unreleased`.
3. **Release:** publish a GitHub release on the merge commit, with the tag `<version>` and the changelog section as its
   notes; tick *Set as a pre-release* for a pre-release.
4. **Approve signing:** approve the two `nuget-org-publish` deployments when the release run asks for them.
5. **Check the artifacts** within the day: package IDs, versions, contents, signatures.
6. **Publish:** not wired yet (#30, #31, CDN deployment).

## Where the packages go

To be wired by #30, #31 and the CDN deployment. The Azure DevOps release definitions published:

| What | Where |
|---|---|
| npm `@infragistics/ignite-ui-full` | the licensed feed, `packages.infragistics.com` |
| npm `@infragistics/ignite-ui-trial` | the internal staging feed only |
| NuGet licensed packages | the licensed feed, `packages.infragistics.com` |
| NuGet trial packages | nuget.org |
| CDN archive | `cdn-na.infragistics.com/igniteui/<year>.<volume>/`: trial files in `latest/`, licensed files in a folder per release |
| Source and symbols archives | an internal file share, for the customer download pages |
