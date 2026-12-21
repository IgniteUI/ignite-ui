# CLAUDE.md

Guidance for AI coding agents working in this repository. Read [docs/development.md](docs/development.md)
first for what the repo is and how it is laid out.

## State of the repo

This repository holds all of Ignite UI for jQuery. Until 2026-12-11 it held only the open-source controls; that
day the rest of the product (the commercial controls, the wrappers, the apps and the samples) was merged in from
a private repository, with its history (#2311). **Not everything is wired to the layout yet**; #2315 tracks what
is left. Concretely:

- The product builds at the root: the controls are in `src`, the build scripts in `build` and the tests in
  `tests`. `npm ci && npm run build` builds it, `npm run lint` lints it with ESLint, and `npm test` runs its
  tests, Vitest specs in headless Chromium. `npm ci` needs the private feed (see *Private feed*).
- The open-source npm package, `ignite-ui`, builds with `npm run build:open-source`
  (`build/open-source-package.mjs`) into `dist/ignite-ui`. The build uses no private package.
  `npm-publish.yml` builds it from the tag of a published GitHub release and publishes it to npmjs.org with
  npm's trusted publishing, which knows the workflow by its file name: do not rename it.
- The old tooling of the open-source controls is gone: Grunt, karma, JSHint, JSCS, Travis and the QUnit tests in
  `tests/unit`, which were rewritten as Vitest specs (#2318). Do not bring any of it back. The `ignite-ui` package
  still ships a `bower.json`; it is one of the package's manifests in `build/packages`.
- `apps/samples-browser`, `apps/script-combiner` and `apps/theme-exporter` are ASP.NET Core apps on .NET 10 (see
  their READMEs), sharing the ig-chrome library in `apps/shared`. The script combiner fetches the product versions
  it combines from the package feeds at runtime; the samples browser and the theme exporter take the product from
  the npm package `@infragistics/ignite-ui-full` (npm ci, the licensed feed). Nothing of the product is committed
  for any of them.
- The Page Designer (designer.igniteui.com, `apps/page-designer`) was retired and removed on 2026-11-24. Do not
  bring it back or link to it.
- `samples/host` is an ASP.NET Core app on .NET 10 that serves the dev sample pages in `samples` with the product
  loaded straight from its sources, serves their remote data (`/api/world`), and hosts the ASP.NET Core wrapper
  samples (see `samples/README.md`). It needs `npm ci` at the root of the repository and Node.js; its tests (`dotnet test` in
  `samples/host`) need the same, and load every sample in headless Chromium.
- GitHub workflows: `igniteui-ci.yml` lints, builds and tests the product, on every pull request: its jobs are
  the required status checks on `master`, together with CodeQL, so do not give it path filters and do not
  rename its jobs without changing the branch protection. It also runs the tests of the API extractor
  (`tools/api-extract`), in a job that is not a required check. `mvc-ci.yml` builds, tests
  and packs `packages/mvc`: the ASP.NET Core wrapper on Ubuntu, the MVC 4 and MVC 5 wrappers on Windows with
  Visual Studio's MSBuild, through the scripts in `packages/mvc/build`. Publishing a GitHub release
  publishes packages for real, pre-releases included, so never publish one as a test. `npm-publish.yml` publishes the
  open-source package. `trigger-licensed-release.yml` sends the tag to the private `IgniteUI/igniteui-actions`
  repository, whose `ignite-ui-licensed-release.yml` builds the whole product from that tag, signs it and publishes
  the licensed and trial npm and NuGet packages (`docs/release-process.md`). That workflow runs this repository's
  build and pack scripts, `.github/scripts`, `.github/signing` and `.config/dotnet-tools.json` at the tag, and no
  workflow here covers all of them: when you change or move one, try a dry run there. The product is not built for a
  release here because anyone can download the artifacts of a public repository: do not add a workflow that uploads
  the product build as an artifact. For the same reason no workflow puts the private packages in a cache: the ones that
  install them turn the npm cache of setup-node off (`package-manager-cache: false`). `samples-browser-ci.yml`
  builds and tests `apps/samples-browser` on Ubuntu, with the net10.0 build of the ASP.NET Core wrapper it
  builds from source, when the app, `apps/shared` or `packages/mvc` changes. `script-combiner-ci.yml` builds,
  tests and publishes `apps/script-combiner` on Ubuntu when the app or `apps/shared` changes; its tests use a
  synthetic product on fake feeds and need no secrets. `theme-exporter-ci.yml` does the same for
  `apps/theme-exporter`, with the product from the private npm feed: its tests compile the real themes.
  `dev-samples-ci.yml` builds and tests `samples/host` on Ubuntu when `samples`, `packages/mvc`, `src` or the bundle
  lists of the build change. `label-pull-requests.yml` labels a pull request when it is opened, by the files it
  changes: `.github/labeler.yml` has the paths of each label. It skips pull
  requests from forks, whose token cannot set labels; run it by hand for those. CodeQL scans JavaScript and
  C# on every pull request through the default setup in the repository's security settings; do not add
  a CodeQL workflow, GitHub rejects its results while the default setup is on. Dependabot
  (`.github/dependabot.yml`) offers version updates four times a year, one pull request per area with its minor
  and patch updates: the npm dependencies of the root `package.json`, of the API extractor (`tools/api-extract`) and of
  the build scripts in `packages/mvc`, the NuGet
  dependencies of the ASP.NET Core wrapper, the wrappers' tests, the apps and `samples/host`, and the workflows'
  actions. A version has to be out for a month first, and for three months when it only raises the patch version
  (patch releases of the actions are skipped); security updates still come at once. A new .NET
  project is added to the list of its area in that file. Its pull requests get no
  Actions secrets, so the workflows that need the private feed fail on them. The apps have no deploy workflow yet (IgniteUI/igniteui-jquery#33); their old pipelines were classic Azure DevOps definitions on
  on-premises agents.
- The remaining toolchains are old: classic (non-SDK) .NET Framework 4.x projects with `packages.config`
  for most of the .NET code. Bower is gone; do not add it back.

If your issue depends on a build that does not work yet, say so in the pull request instead of working
around it. When you change how something is built or tested, update this file and `docs/development.md`
in the same pull request. The root `README.md` is the public face of the product and the readme of the
`ignite-ui` npm package; keep build details out of it.

## Rules that always apply

1. **Never commit credentials.** No passwords, API keys, tokens or connection strings with passwords,
   in code, config, comments or commit messages. Old ones were redacted from history and show up as
   `***REMOVED***`; do not restore them. Use repository secrets and environment variables.
2. **Keep the license boundary.** `LICENSE` puts the open-source controls under Apache-2.0 and everything
   else under the commercial license. `build/open-source.mjs` lists the open-source files of `src`; a file
   is open source only when that list names it. Do not add to the list, and do not move code from a
   commercial module into an open-source one, unless the issue says so. The `ignite-ui` package is built
   from that list alone, and its build fails when any other file of `src` would get into it. Do not
   loosen those checks.
3. **Do not break consumers.** The shipped bundles are used directly through script tags. Do not rename
   or move files in the distribution, change public widget APIs, options or events, or change global
   names, unless the issue explicitly says so.
4. **English and Japanese ship together.** Anything that changes output, packaging or localization must
   keep both variants working.
5. **No large or generated files.** Do not commit build output, `node_modules`, NuGet `packages`
   folders, tool executables or database files. Binaries of 1 MB and more were deliberately removed.
6. **Leave release branches alone.** `17.2` … `24.2` are for servicing. Work on `master` unless the issue
   names a release branch.
7. **No task runners.** Builds and other automation are plain Node `.mjs` scripts started from a
   `package.json` script. Do not add Grunt, Gulp or similar executors. Well-maintained libraries (a
   minifier, a glob library) are fine; hand-rolling what such a library does is not required.
8. **Stay inside the issue.** One issue per pull request. If you find something else that needs fixing,
   open or suggest a separate issue rather than widening the change.
9. **Every bug fix and new feature gets a changelog entry.** A change that fixes a bug or adds a feature
   in the JavaScript source (`src`, including a bump of the xplatform package that brings one) or in
   the MVC and ASP.NET Core wrappers
   (`packages/mvc`) always adds an entry under `Unreleased` in the root `CHANGELOG.md`, in the same
   pull request. See *Changelog* under Conventions.

## Things worth knowing

- **Two-source product build.** `build/build.mjs` assembles the distribution from the controls in `src`,
  open-source and commercial, and the data visualization modules in the npm package
  `@infragistics/ignite-ui-xplatform` (private feed). When a module exists in both, the one in `src` wins.
  One exception is kept from the old build, so that the output does not change: in `dist/RELEASE/debug` the
  localization files of the commercial controls are the xplatform package's (see the comment in
  `build.mjs`). The bundle definitions in `build/bundles.mjs` are order-sensitive.
- **Checking a build change.** The output for a released version can be compared with the published
  package: `npm run build -- --version <version>` and diff `dist/RELEASE` against
  `@infragistics/ignite-ui-full@<version>`. The file lists must match; unminified files must match
  apart from line endings.
- **Build failures are deliberate.** The build stops on a script that is not valid JavaScript, a
  missing file in a bundle list, a clean-css warning, and an empty or malformed `--version`. Fix the
  cause. `KNOWN_UNPARSABLE` in `build/build.mjs` is only for the zh-Hans/zh-Hant files the xplatform
  package generates incorrectly; do not add files to it to get a build through.
- **Output shape.** `dist/` is generated, never committed: `dist/RELEASE` and `dist/TRIAL`, each with
  `en` and `ja`, plus `dist/RELEASE/debug` with unminified files. Trial builds include `licensing.js`, `licensing.css` and the trial watermark;
  release builds exclude them. `dist/ignite-ui` is the open-source package. Each build removes and writes
  only its own folders, so neither undoes the other, and the pack scripts' output stays too.
- **Open-source package.** `build/open-source-package.mjs` builds `ignite-ui` from the scripts and the
  `css` folder among the files `build/open-source.mjs` lists, the manifests in `build/packages`
  (`package.json` and `bower.json`), and the root `LICENSE` and `README.md`. It shares its steps with the product build
  through `build/steps.mjs`; it must not import `build/build.mjs`, which runs the product build and
  needs the private package. The package must not change for its users. Its combined files
  (`infragistics.core-lite.js`, `infragistics.lob-lite.js`, a text file per language) and its minifier
  settings (`SCRIPT_OPTIONS`, `STYLE_OPTIONS`: no license comments, non-ASCII characters kept, no
  declarations for old Internet Explorer) are those of the published package, not the product build's. Its text
  files get LF line endings whatever the checkout (`core.autocrlf`); binary files (a NUL byte) are copied as they
  are. To check a change, build the sources of a released version and compare with the published package
  (`npm pack ignite-ui@<version>`): the file lists and the bytes must match, apart from the few places
  where a newer minifier writes the same code differently. The packages up to 25.1.3 have `0.0.1` in
  their scripts and `bower.json`; compare with a build made with `--version 0.0.1`.
- **ES modules (prototype).** `build/esm.mjs` writes the finished scripts of each output again as ES
  modules, to `esm/` next to `js/`. Only the UMD wrapper of a script is replaced. jQuery UI (MIT) is converted
  the same way from the `jquery-ui` dependency, once per package, into `dist/*/esm/vendor/jquery-ui`; do not
  commit jQuery UI sources. A page must have jQuery UI once, so no output gets a copy of its own, and the
  package has a path to its copy for applications that use jQuery UI themselves (`./jquery-ui`,
  `./jquery-ui/widgets/sortable`).
  `esm/controls` has an entry point per control, generated from the loader's table, and the built
  `package.json` gets `exports`: short paths (`./grid`, `./ja/grid`) and patterns that keep every existing
  path resolving. The classic files must stay byte-identical. The build fails when a module would read
  jQuery from a global, when the loader names a script that has no ES module, and when a short path would
  take the place of an existing file. The Knockout extensions get no ES modules (`NO_ES_MODULE`: Knockout takes
  jQuery from a global only), no module imports the English regional settings (`NOT_IMPORTED`: they would undo
  another output's or the application's), and the CDN archive leaves `esm/` out. `docs/development.md` has the
  reasons.
- **Version stamping.** Source files carry `<build_number>` and `<year>` placeholders that the build
  replaces. Keep the placeholders in source. The version in the root `package.json` is a
  placeholder too (`0.0.1`); release builds pass the real one with `--version`.
- **Widgets are jQuery UI widgets.** Controls are defined with `$.widget(...)` inside AMD-style
  `define([...])` wrappers and use jQuery UI's widget factory, key codes and some interactions
  (draggable, droppable, resizable).
- **Localization** lives in `src/js/modules/i18n` (one file per control and language).
- **API doc comments.** The API reference is built from the doc comments of the modules (`type="…"`,
  `paramType="…"`, `eventArgument="…"`, the `@Removed@` / `@Ignored@` / `@Deprecated@` / `@Inherited@`
  markers, the `%%WidgetName%%` tokens). `tools/api-extract` reads them into a JSON model;
  its README has the grammar, `schema/ignite-ui.api.schema.json` the model. It is self-contained, so
  IgniteUI/api-docs runs it from a checkout of that folder: `npm ci`, then, from that folder,
  `node src/cli.mjs ../../dist/RELEASE/debug/js --out ignite-ui.api.json --report report.md` over a local
  build (or the `debug/js` of a published `@infragistics/ignite-ui-full`), and `npm test`. Code is never
  changed for the extractor. A comment it cannot read is a diagnostic in its report, and the fix is to
  repair the comment in its source rather than to special-case it in the tool: in `src` for the modules
  of this repository, open-source and commercial, by an issue for the cross-platform ones. Packages
  published before the repair keep the diagnostic.
- **Dev samples.** Pages live in `samples/<control>/` or `samples/<control>/<feature>/`, named in lower case with
  hyphens; the navigation builds itself from the names. A page loads the product from `/ig/js/…` and `/ig/css/…` and
  jQuery, jQuery UI and jsRender from `/lib/…`, the URLs `samples/host` serves; any other library from a CDN over HTTPS
  with an `integrity` hash, never from a copy in the tree. A page links the default theme
  (`/ig/css/themes/infragistics/infragistics.theme.css`), which the navigation's theme switch replaces, unless it needs
  another one. Remote data comes from `/api/world`. The host's tests fail on a reference that does not resolve and on a
  sample that throws in the browser; a sample that cannot be fixed with reasonable effort is removed, not kept broken. A
  product defect a sample shows goes into `BrowserTests.KnownProductBugs` (and is logged if it is a regression). A
  wrapper sample is a controller action with `[Sample]` and its view in `samples/host/DevSamples`.
- **Tests.** The product uses Vitest in browser mode (Playwright, Chromium) against the sources,
  no build needed: `npx playwright install chromium` once, then `npm test`; `JQUERY=4|3|1.9|all` picks
  the jQuery line; the libraries the product works with (jsRender, Knockout) and the Knockout mapping
  plugin some pages build their view models with are dev dependencies the harness loads. `JQUERY=4-esm` runs
  the same specs, and those in `tests/spec/esm`, against the ES modules in `dist/` with jQuery 4's ES module:
  it needs `npm run build` first, is not part of `all`, and CI does not run it. It leaves out the specs it cannot
  run (Knockout, the loader, the combined files, data visualization internals): `NOT_FOR_ES_MODULES` in
  `tests/harness/server/jquery.mjs`. Specs are in `tests/spec`, helpers in `tests/harness` (imported as `#harness`), and
  `tests/README.md` has the conventions, the pitfalls found so far and the rules the QUnit tests were ported by.
  Never change product code to make a test pass. Only a critical product
  defect, a regression (behaviour that used to work, for example on jQuery 3 but not on jQuery 4)
  or a memory leak (handlers, elements or timers a widget leaves behind when it is destroyed)
  gets a test that stays red until it is fixed: no `it.fails`, `it.skip` or exclusions. It is
  logged as a Bug issue and listed in the *Known product bugs* table of `tests/README.md`;
  regressions and leaks are always logged, however small. Bugs customers have not reported are fixed sparingly,
  to limit regressions: any other defect is not logged and gets no failing test; the pull request
  lists it instead. CI measures coverage of `src/js` on the jQuery 3 line and publishes it to Coveralls
  (coveralls.io/github/IgniteUI/ignite-ui). The `Coverage` job fails a pull request whose coverage (lines, statements, functions or branches)
  falls more than 0.01 percentage points below that of the master commit it merges into: code a pull request
  adds or changes in `src/js` needs tests that keep coverage up. Do not add fixed thresholds, and do
  not raise the tolerance to get a change through.
  In `packages/mvc`, the ASP.NET Core wrapper has xUnit tests (IgniteUI/igniteui-jquery#18):
  `dotnet test packages/mvc/Infragistics.Web.AspNetCore/test/Infragistics.Web.AspNetCore.Tests` (net10.0, no
  private feed needed). They cover the defects fixed so far, not the whole wrapper. The samples browser's tests
  check some of the same behaviour end to end. The MVC 5 wrapper has a few smoke tests in
  `packages/mvc/Infragistics.Web.Mvc.Tests` (net48, Windows), which run against the wrapper's build: first
  `node packages/mvc/build/build.mjs --only mvc`, then `dotnet test packages/mvc/Infragistics.Web.Mvc.Tests`.
  `mvc-ci.yml` runs both test projects. The MVC 4 wrapper is built from the same sources and has no tests.
- **MVC layout.** `packages/mvc/ignite-ui-mvc-dv`, `ignite-ui-mvc-lob` and `ignite-ui-api` used to be
  submodules; the project files include their sources by relative path, so do not move them without
  updating every project that references them. `ignite-ui-api/MVC` holds the IntelliSense XML that is
  packaged into the NuGet packages, except the English one of `Infragistics.Web.AspNetCore`: that is the
  compiler's documentation file, so new public members of the ASP.NET Core wrapper need XML comments
  (CS1591 is left on for them).
- **Building `packages/mvc`.** In `packages/mvc`, `npm run build` builds the wrappers in Release,
  `npm run pack:nuget -- --version <version>` packs their NuGet packages (`--only mvc|aspnetcore` for one kind) and
  `npm run pack:archives -- --version <version>` the source and symbols archives (after `npm ci`). MVC 4 and MVC 5 are classic projects: they need Windows, Visual Studio with the ASP.NET web workload
  and `nuget.exe`; the .NET Framework 4.0 and 4.5 reference assemblies come from NuGet through
  `packages.Infragistics.Web.Mvc4/5.config`. They share a folder, so the script builds them into
  `Infragistics.Web.Mvc/bin/mvc4` and `bin/mvc5`, which the nuspecs pack from. The ASP.NET Core wrapper builds on any
  OS with the .NET 10 SDK. The MVC 4/5 projects reference the lowest ASP.NET MVC, Razor, Web Pages and Json.NET
  versions their customers need; do not raise them.
- **Strong naming.** The organization's strong-name key (public key token `7dd5c3163f2cd0cb`) is not in the
  repository. Release builds write it from the organization secret `IG_STRONG_NAME_KEY` to a temporary file
  and pass `-p:AssemblyOriginatorKeyFile=<path>`; every project in `packages/mvc` then signs fully. Local and
  pull-request builds are not strong-named. Never commit a `.key` or `.snk` file. `AssemblyVersion.PublicKey`
  is the public half, used by `InternalsVisibleTo`.
- **Releases.** `docs/release-process.md`: one product version per release (`25.2.3`, `25.2.0-beta.1`) from which
  every package and assembly version is derived, started by publishing a GitHub release whose tag is that
  version. Nothing in the repository is edited for a release; keep the version placeholders in the sources.
- **No old build files.** The TFS and classic Azure DevOps build files, the `.nuget` restore folders and the
  Octopus packaging were removed (IgniteUI/igniteui-jquery#4). Do not bring them back: projects restore with `nuget
  restore` or
  `msbuild -restore`, and automation is the Node scripts and workflows. The ASP.NET Core apps take
  per-environment values from `appsettings.<Environment>.json` and environment variables.
- **App secrets.** The ASP.NET Core apps leave their secrets empty in `appsettings.json`. Developers set them with
  `dotnet user-secrets`, deployments with environment variables, and a deploy job takes them from repository
  secrets. The script combiner's are listed in its README; the theme exporter has none.
- **Private feed.** `@infragistics` packages come from `packages.infragistics.com`. The committed
  `.npmrc` only maps the scope to the feed. Developers sign in with their own account; workflows write
  a temporary npm configuration with a token from the repository's secrets. Dependabot does not update
  packages from the feed and has no credentials for it. Never commit credentials.

## Conventions

- Commit messages: `type(scope): summary`, with the control or area as scope and `*` for cross-cutting
  changes. Examples: `fix(igHGrid): pass callbacks to each grid`, `feat(dep): update the xplat dependency`.
- Branches: `<user>/<topic>`; pull requests target `master`.
- Pull requests may be squash-merged, which keeps only the title as the commit message. Put the closing
  keywords (`Closes #12`, one per issue) in the pull request description, not only in commit messages.
  A pull request that does part of an issue says `Part of #10` instead.
- Everything in `src`, the build scripts, the tools, the specs and the harness pass `npm run lint`
  (`eslint.config.mjs`). Do not run `--fix` on the fifteen files in `src/js/modules/i18n/regional` that begin
  with two byte order marks: it damages them (`docs/development.md`).
  The shipped sources in `src` are ES5 and follow the jQuery style; the build scripts,
  specs and harness are ES modules with 4 spaces and single quotes. Indentation of the sources is not checked: match the file you are
  editing. Do not switch a rule off to get a change through; an `eslint-disable` comment says why.
- `.editorconfig` records the indentation each area already uses and leaves mixed areas unset. Do not
  reformat code to match it.
- Line endings come from `.gitattributes`: text is stored with LF, and `.sln`, `.bat` and `.cmd` files
  are checked out with CRLF.
- Ignore rules live in the root `.gitignore`. A folder keeps its own `.gitignore` only for paths that
  are specific to it. A new rule must not match files that are tracked on purpose; check with
  `git ls-files -ci --exclude-standard`.
- In a pull request, say what you ran to verify the change and what you could not verify. The pull
  request template asks for both. Issues use the forms in `.github/ISSUE_TEMPLATE`: Bug, Feature request, Question
  and Work item (build, test and maintenance work).
- `#123` is an issue of this repository. The numbers of the private repository most of the code came from are not
  the same: write its issues as `IgniteUI/igniteui-jquery#123`, also in comments. Older comments in the code still
  have some of them without the name; those in `src` can also be issues of this repository.
- **Changelog.** `CHANGELOG.md` follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), with
  the sections Added, Changed, Breaking Changes, Deprecated, Removed, Fixed and Security. Start an entry
  with the control or package (`igGridPaging:`, `ASP.NET Core:`), write it for customers (what they
  see, not how the code changed), and end it with a full link to the issue. A section with many entries, such
  as Fixed, is divided by area under `####` headings (Grids & Lists, Editors, ASP.NET MVC & ASP.NET Core and the
  others the comment at the top of the file lists): put an entry in its area, next to the others of its control,
  not at the top or the end of the section. Entries from before the merge name
  issues of the private repository (`IgniteUI/igniteui-jquery#123`). Releases are listed newest first, with service
  releases of different lines interleaved by date; at release `Unreleased` becomes
  `<version> - <yyyy-mm-dd>`. The file is English only and is not part of the shipped packages. The
  documentation's General Changelog (help-topics-vnext) is the customer-facing copy; it was the source
  of the entries from 23.2.58 on.
