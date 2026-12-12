# Development

How this repository is laid out and how to build, lint and test what is in it.

The repository holds all of Ignite UI for jQuery: the controls, the ASP.NET MVC and ASP.NET Core wrappers,
the web apps around them and the developer samples. Until December 2026 it held only the open-source
controls; the rest was merged in from a private repository, with its history (#2311). Some parts are not
wired to the layout yet; #2315 tracks what is left.

## Layout

| Path | What it is | Ships as |
|---|---|---|
| [`src`](../src) | The controls: scripts in `js`, style sheets and themes in `css`. Open-source and commercial modules sit side by side (see [Licenses](#licenses)) | npm `ignite-ui` (open-source controls); npm `@infragistics/ignite-ui-full` and `@infragistics/ignite-ui-trial`, NuGet `IgniteUI` and `IgniteUI.JP`, and the CDN (the whole product) |
| [`build`](../build) | The product build, plain Node scripts | |
| [`tests`](../tests) | The tests: Vitest specs in `spec`, their helpers in `harness`, and the QUnit tests of the open-source controls in `unit` until they are ported | |
| [`packages/mvc`](../packages/mvc) | Server-side wrappers: `Infragistics.Web.Mvc` (MVC 4 and 5) and `Infragistics.Web.AspNetCore` | NuGet `Infragistics.Web.Mvc.4`, `Infragistics.Web.Mvc.5`, `Infragistics.Web.AspNetCore` (each with a `.JP` variant) |
| [`apps/samples-browser`](../apps/samples-browser) | The samples browser site (ASP.NET Core on .NET 10, English and Japanese) | Website |
| [`apps/script-combiner`](../apps/script-combiner) | The "download a custom build" page, which combines scripts on demand from the published packages | Website |
| [`apps/theme-exporter`](../apps/theme-exporter) | The Bootstrap theme generator, which compiles Ignite UI themes from Bootstrap 3 variables | Website |
| [`apps/shared`](../apps/shared) | What the apps share: the Infragistics header and footer and the library that renders it | Part of the apps |
| [`samples`](../samples) | Developer demo pages and the ASP.NET Core wrapper samples, with a host that serves them from the sources | Not shipped |
| [`demos`](../demos) | Older demo pages of the open-source controls | Not shipped |
| [`docs`](.) | This guide and the release process | |

Still in the tree from the open-source controls' old tooling, and no longer installed: `Gruntfile.js`,
`karma.conf.js`, `bower.json`, `.travis.yml`, `.jshintrc`, `build/config` and `build/Reporter*.js`. They go
when the QUnit tests are ported.

## Licenses

[`LICENSE`](../LICENSE) is a dual license: the open-source controls it lists are under the Apache License 2.0,
and everything else is under the Infragistics commercial license.

[`build/open-source.mjs`](../build/open-source.mjs) lists the open-source files of `src`. A file is open
source only when that list names it, so a new file is commercial until it is added there on purpose.

## Prerequisites

- Node.js 22.12 or later.
- For the wrappers, the apps and the samples host: the .NET 10 SDK. The MVC 4 and MVC 5 wrappers also need
  Windows, Visual Studio with the ASP.NET web workload, and `nuget.exe`.
- Access to Infragistics' private package feed. `npm ci` at the root installs the data visualization
  modules, `@infragistics/ignite-ui-xplatform`, from it. The scope is mapped in [`.npmrc`](../.npmrc); sign in
  once with your own account:

  ```bash
  npm login --registry=https://packages.infragistics.com/npm/js-licensed/ --scope=@infragistics
  ```

  Without access, `npm ci` fails, so the build and the tests cannot run yet. A setup that works without the
  feed, for forks, is part of #2315. Never commit credentials; CI reads them from the repository's secrets.

## Building the product

```bash
npm ci
npm run build                          # stamps 0.0.1, the placeholder in package.json
npm run build -- --version 25.1.100    # stamps a specific version
```

The version in `package.json` is a placeholder. A release build passes the real version with `--version`. An
empty or malformed `--version` fails the build.

| File | What it does |
|---|---|
| `build/build.mjs` | The build, step by step |
| `build/bundles.mjs` | Which modules go into which combined file, in order, and how each is prepared |
| `build/esm.mjs` | The ES modules of each output (prototype) |
| `build/open-source.mjs` | The open-source files of `src` |
| `build/fs-utils.mjs` | File and glob helpers |
| `build/package/` | The `package.json` and readme files of the two published packages |
| `build/nuget.mjs` | `npm run pack:nuget`: the `IgniteUI` and `IgniteUI.JP` NuGet packages |
| `build/cdn.mjs` | `npm run pack:cdn`: the CDN archive |

### Inputs

1. **The controls** in `src`.
2. **The data visualization modules** (charts, gauges, the Excel library and more): the npm package
   `@infragistics/ignite-ui-xplatform`, generated outside this repository. When a module exists both there
   and in `src`, the one in `src` is used.

### Output

`dist/` is generated and not committed.

| Folder | Contents |
|---|---|
| `dist/RELEASE/debug` | Unminified files |
| `dist/RELEASE/en`, `dist/RELEASE/ja` | Minified files and combined bundles; published as `@infragistics/ignite-ui-full` |
| `dist/TRIAL/en`, `dist/TRIAL/ja` | The same with the licensing module added; published as `@infragistics/ignite-ui-trial` |

The build stamps the version into the sources (`<build_number>`) and into `dist/*/package.json`.

### ES modules (prototype)

The build also writes every script again as an ES module, to `esm/` next to the classic `js/` folder of
each output (`dist/RELEASE/en/esm`, …). The classic files are not changed.

| In `esm/` | What it is |
|---|---|
| `modules/`, `extensions/`, `i18n/` | The scripts of `js/`, each as an ES module that imports `jquery` and the modules it depends on |
| `infragistics.core.js`, `infragistics.lob.js`, … | Import the modules that the combined file of that name combines |
| `controls/` | An entry point for every control: `grid.js` imports igGrid, all its features and what they depend on |
| `vendor/jquery-ui/` | jQuery UI (MIT), converted the same way, with its license. `jquery-ui.js` imports all of it |
| `package.json` | `{ "type": "module" }`, so that Node and bundlers read the `.js` files of the folder as ES modules |

```js
import $ from 'jquery'; // jQuery 4, which is published as an ES module
import '@infragistics/ignite-ui-full/grid';      // en/esm/controls/grid.js
// import '@infragistics/ignite-ui-full/ja/grid';  the same with the Japanese resources

$('#grid').igGrid({ /* … */ });
```

No global `jQuery` or `$` is needed, and none is set. The modules add the controls to the jQuery they
import, as the scripts do, and every module exports that jQuery as its default export.

**Entry points.** They come from the loader's table of resources (`$.ig.dependencies` in
`infragistics.loader.js`): an entry point imports what the loader loads for the control, in the same
order. A control that has features gets all of them, like the loader resource `igGrid.*`, because the
features are found by name when the control is created. The name of the path is the control's name without
`ig`, in lower case with hyphens: `tree-grid`, `data-chart`, `qr-code-barcode`. To load less, or a combined
file, import the modules by their path: `@infragistics/ignite-ui-full/en/esm/infragistics.lob.js`.

**`exports`.** The short paths are `exports` in the `package.json` of the built packages
(`dist/*/package.json`; the one in `build/package` has none): `./grid` for English, `./en/grid` and
`./ja/grid` by language. With `exports`, Node and the bundlers resolve only the paths the map lists, so it
also lists everything the package had before: `./*` for every file by its path, and the script folders
(`en/js`, `ja/js`, `debug/js`) once more without the `.js`, as `require` and the bundlers found them. The
build fails when a short path would take the place of an existing file or folder. There is no entry for
the package itself: one module with every control could not leave out the unused ones.

A page without a bundler maps `jquery`, and the short paths it uses, with an import map.

[`build/esm.mjs`](../build/esm.mjs) describes the conversion: only the UMD wrapper of a script is replaced, the
code inside is the minified code of the classic file. The build fails when a module would still read
jQuery from a global. `infragistics.loader.js` and the unminified `debug` output have no ES modules.

The build fails when:

- a script is not valid JavaScript. The exception is the zh-Hans and zh-Hant locale files that the data
  visualization package generates incorrectly; they are listed in `KNOWN_UNPARSABLE` in `build/build.mjs` and
  shipped unminified;
- a bundle list in `build/bundles.mjs` names a file that does not exist;
- a style sheet cannot be minified without losing part of it (any error or warning from clean-css).

The `ignite-ui` npm package, with the open-source controls only, is not built by these scripts yet (#2315).

## Lint

```bash
npm run lint             # ESLint over the commercial modules, the build scripts, the specs and the harness
npm run lint -- --fix    # also fixes what can be fixed automatically
```

[`eslint.config.mjs`](../eslint.config.mjs) has two sets of rules:

- The shipped sources in `src` are ES5 scripts that customers load without a transpiler, so they are parsed
  as ES5: newer syntax is an error. The rules carry over what JSHint and the JSCS jQuery preset checked:
  double quotes, spaces inside brackets, lines of at most 100 characters (a tab counts as one). Indentation
  is not checked. The locale files in `i18n/` have no line limit.
- The build scripts, the Vitest configuration, specs, harness and test data are ES modules with 4-space
  indentation and single quotes.

The open-source modules were checked with JSHint and JSCS and do not pass the ESLint rules yet, so ESLint
leaves them out for now (#2315).

Where a rule has to be switched off for a line or a region, use an `eslint-disable` comment and say why. A
disable comment that is no longer needed is an error.

## Tests

The tests run with [Vitest](https://vitest.dev) in a real, headless Chromium, against the sources. No build
is needed:

```bash
npx playwright install chromium   # once, installs the browser
npm test                          # all specs, headless; non-zero exit on failure
npm run test:watch                # re-run on change, browser visible
npm run test:coverage             # with V8 coverage of src/js in coverage/
npm run coverage:compare -- --base <summary.json>   # compare coverage/ with another run's summary
JQUERY=4 npm test                 # another jQuery line: 3 (default), 4, 1.9, a list, or all
JQUERY=4-esm npm test             # the ES module build with jQuery 4's ES module; needs `npm run build` first
```

A test that covers a known critical product bug stays red until the bug is fixed.
[Known product bugs](../tests/README.md#known-product-bugs) lists which tests are red and why. Any other red
test is a regression.

[`tests/README.md`](../tests/README.md) explains how a spec loads the product, the helpers, the pitfalls
found so far, and how the QUnit tests in `tests/unit` are ported (#2318).

## Building the wrappers

```bash
cd packages/mvc
npm run build                              # MVC 4 and 5 (Windows, Visual Studio, nuget.exe) and ASP.NET Core
npm run pack:nuget -- --version 0.0.1      # their NuGet packages
npm ci && npm run pack:archives -- --version 0.0.1   # the source and symbols archives
```

`--only aspnetcore` builds or packs only the ASP.NET Core wrapper, which needs just the .NET 10 SDK on any
OS. The packages go to `packages/mvc/bin/nupkg/licensed` and `trial`, the archives to
`packages/mvc/bin/archives`. They are not strong-named: only release builds have the key.

## The dev samples

`samples/` holds over 200 pages for the controls and their features, plus the ASP.NET Core wrapper samples,
and a small ASP.NET Core app, `samples/host`, that serves them with the product loaded straight from its
sources. [`samples/README.md`](../samples/README.md) describes it.

The host still expects the layout of the repository it came from and does not build here yet (#2315).

## Releases

[`release-process.md`](release-process.md) describes how a release is versioned, built and signed. It is
not in effect at present: releases are being set up for this repository (#2315).

## Branches

- `master` is the development branch for the next release.
- The numbered branches (`16.2` … `24.1`) are release branches of the open-source controls. They exist for
  servicing and for history, and contain none of what was merged in December 2026.

## History

`git log` and `git blame` follow every file back to its first commit, also for the files that came from the
private repository: its history was rewritten to this repository's paths before the merge. In that history:

- pull request and issue numbers of the private repository are written as `IgniteUI/igniteui-jquery#<number>`;
- content that could not be published was left out, and credentials found in old files show up as
  `***REMOVED***`;
- `Merged PR <number>` in older commit messages refers to pull requests in the Azure DevOps repositories the
  code lived in before.

One commit of that history rewrote the line endings of some 900 files. `.git-blame-ignore-revs` names it, so
that blame shows the real authors. GitHub reads the file by itself; for local blame, run once:

```bash
git config blame.ignoreRevsFile .git-blame-ignore-revs
```

## Contributing

- [`.github/CONTRIBUTING.md`](../.github/CONTRIBUTING.md) has the workflow for issues and pull requests.
- Commit messages follow `type(scope): summary`, for example `fix(igHGrid): pass callbacks to each grid`.
- Work on a branch named `<user>/<topic>` and open a pull request against `master`. The pull request
  template asks what you verified and what you could not.
- Bug fixes and new features in the controls or the wrappers add an entry to [`CHANGELOG.md`](../CHANGELOG.md).
- Guidance for AI coding agents is in [`CLAUDE.md`](../CLAUDE.md).
