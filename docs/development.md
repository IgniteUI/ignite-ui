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
| [`build`](../build) | The builds of the product and of the open-source package, plain Node scripts | |
| [`tests`](../tests) | The tests: Vitest specs in `spec` and their helpers in `harness` | |
| [`tools`](../tools) | Tools around the product: `api-extract` reads the API doc comments into a JSON model (see [API model](#api-model)) | |
| [`packages/mvc`](../packages/mvc) | Server-side wrappers: `Infragistics.Web.Mvc` (MVC 4 and 5) and `Infragistics.Web.AspNetCore` | NuGet `Infragistics.Web.Mvc.4`, `Infragistics.Web.Mvc.5`, `Infragistics.Web.AspNetCore` (each with a `.JP` variant) |
| [`apps/samples-browser`](../apps/samples-browser) | The samples browser site (ASP.NET Core on .NET 10, English and Japanese) | Website |
| [`apps/script-combiner`](../apps/script-combiner) | The "download a custom build" page, which combines scripts on demand from the published packages | Website |
| [`apps/theme-exporter`](../apps/theme-exporter) | The Bootstrap theme generator, which compiles Ignite UI themes from Bootstrap 3 variables | Website |
| [`apps/shared`](../apps/shared) | What the apps share: the Infragistics header and footer and the library that renders it | Part of the apps |
| [`samples`](../samples) | Developer demo pages and the ASP.NET Core wrapper samples, with a host that serves them from the sources | Not shipped |
| [`demos`](../demos) | Older demo pages of the open-source controls | Not shipped |
| [`docs`](.) | This guide and the release process | |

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

  Without access, `npm ci` fails, so the build and the tests cannot run yet. The open-source package is
  built without that package, but `npm ci` installs the whole lock file, so for now it needs the feed too. A
  setup that works without the feed, for forks, is part of #2315. Never commit credentials; CI reads them from
  the repository's secrets.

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
| `build/steps.mjs` | The steps the builds are made of: stamping, copying, combining and minifying files |
| `build/fs-utils.mjs` | File and glob helpers |
| `build/open-source-package.mjs` | `npm run build:open-source`: the `ignite-ui` npm package (see [below](#building-the-open-source-package)) |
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

The build removes and writes only these two folders. Whatever else is in `dist/`, such as the open-source
package or the packages of the pack scripts, stays as it is.

The build stamps the version into the sources (`<build_number>`) and into `dist/*/package.json`.

### ES modules (prototype)

The build also writes every script again as an ES module, to `esm/` next to the classic `js/` folder of
each output (`dist/RELEASE/en/esm`, …). The classic files are not changed.

| In `esm/` | What it is |
|---|---|
| `modules/`, `extensions/`, `i18n/` | The scripts of `js/`, each as an ES module that imports `jquery` and the modules it depends on |
| `infragistics.core.js`, `infragistics.lob.js`, … | Import the modules that the combined file of that name combines |
| `controls/` | An entry point for every control: `grid.js` imports igGrid, all its features and what they depend on |
| `package.json` | `{ "type": "module" }`, so that Node and bundlers read the `.js` files of the folder as ES modules |

jQuery UI, which the modules need, is in the package once, for both languages: `dist/RELEASE/esm/vendor/jquery-ui`
(see *jQuery UI* below).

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
(`en/js`, `ja/js`, `debug/js`) once more without the `.js`, as `require` and the bundlers found them. Each
folder below a script folder has a path to itself too (`./en/js/modules/i18n`): webpack asks for folders, for
`require.context` and for an `import()` whose path is a template literal, and the pattern without `.js` would
take a folder for a script. jQuery UI has `./jquery-ui`, and below it its modules and folders in the same
three ways (`./jquery-ui/widgets/sortable.js`, `./jquery-ui/widgets/sortable`, `./jquery-ui/i18n`). The build
fails when a short path would take the place of an existing file or folder. There is no entry for the package
itself: one module with every control could not leave out the unused ones.

A page without a bundler maps `jquery`, and the short paths it uses, with an import map.

[`build/esm.mjs`](../build/esm.mjs) describes the conversion: only the UMD wrapper of a script is replaced, the
code inside is the minified code of the classic file. The build fails when a module would still read
jQuery from a global. `infragistics.loader.js` and the unminified `debug` output have no ES modules.

**jQuery UI.** jQuery UI is published as scripts for an AMD loader or a global jQuery, so the build converts its
sources (MIT) the same way, from the `jquery-ui` dev dependency. A package carries them once, in
`esm/vendor/jquery-ui` with the license, and the modules of both languages import that copy; `jquery-ui.js`
there imports all of jQuery UI.

A page must have jQuery UI once. A second copy defines the widgets again and replaces what they share
(`$.widget`, `$.ui.ddmanager`), so a droppable made with the first copy is unknown to the drag and drop of the
second. An application that uses jQuery UI itself therefore imports the copy of the package, by the paths
`exports` gives it. They do not depend on the language:

```js
import '@infragistics/ignite-ui-full/jquery-ui';                     // all of jQuery UI
import '@infragistics/ignite-ui-full/jquery-ui/widgets/sortable';    // one module, by its path under jquery-ui/ui
import '@infragistics/ignite-ui-full/jquery-ui/i18n/datepicker-de';  // a localization of the date picker
```

Code that imports jQuery UI by its own name, such as a plugin, is pointed to the same copy with an alias of the
bundler:

```js
// vite.config.js
resolve: { alias: [{ find: /^jquery-ui\/ui\/(.+?)(\.js)?$/, replacement: '@infragistics/ignite-ui-full/jquery-ui/$1' }] }
// webpack.config.js
resolve: { alias: { 'jquery-ui/ui': '@infragistics/ignite-ui-full/jquery-ui' } }
```

The published `jquery-ui` package cannot take the place of that copy. Without a global jQuery its files fail in
Vite (`jQuery is not defined`), which takes their globals branch; webpack takes their AMD branch, and the page
then has two copies. The `jquery-ui` peer dependency of the package stays, for the classic scripts. The version of
jQuery UI is the one the build converted, which `README.txt` in the folder names: a newer jQuery UI comes with a
build of the product.

**Text.** A control's text in the language of the output is in its module, where the build merges it, so the ES
module has it too. The barcode's text is the exception: its file is
`modules/i18n/infragistics.ui.barcode-<language>.js` and no module has that name, so it is merged into nothing,
and a page gets it from the combined language file or from the loader. The ES modules have neither, so the
module the loader lists the text with, `modules/infragistics.barcode_core.js`, imports it. The build fails on a
text file that no module carries and the loader lists with no script.

**What the ES modules leave out.**

- The Knockout extensions (`extensions/*knockout*`) have no ES modules. Knockout is published as a script only
  and takes jQuery from `window.jQuery` alone. On a page without that global it works without jQuery: it does
  not see the events jQuery triggers and does not clean up jQuery's data when it removes elements, and the
  extensions need both. An application that uses Knockout stays on the classic scripts. The build fails when
  another module depends on a script that is left out for this reason (`NO_ES_MODULE` in `build/esm.mjs`).
- No module imports the English regional settings (`modules/i18n/regional/infragistics.ui.regional-en.js`),
  although the grid framework names them as a dependency. They are the settings the product starts with, and
  the module also makes them current again, which would undo the Japanese settings of the Japanese output, or
  the ones an application chose before it imported the grid. The combined files never carried that file. An
  application can still import it itself.
- The CDN archive (`npm run pack:cdn`) carries no `esm/` folder: the modules import jQuery by the name
  `jquery`, which a browser cannot find on a CDN.

The build fails when:

- a script is not valid JavaScript. The exception is the zh-Hans and zh-Hant locale files that the data
  visualization package generates incorrectly; they are listed in `KNOWN_UNPARSABLE` in `build/build.mjs` and
  shipped unminified;
- a bundle list in `build/bundles.mjs` names a file that does not exist;
- a style sheet cannot be minified without losing part of it (any error or warning from clean-css).

## Building the open-source package

`ignite-ui` on npm is the open-source part of the product: the controls that [`LICENSE`](../LICENSE) puts
under the Apache License 2.0, and the style sheets and themes of every control.

```bash
npm run build:open-source                       # stamps 0.0.1, the placeholder in package.json
npm run build:open-source -- --version 25.1.3   # stamps a specific version
```

[`build/open-source-package.mjs`](../build/open-source-package.mjs) writes the package to `dist/ignite-ui`,
the folder to publish. It removes and writes only that folder, so it can run before or after the product
build. It uses no private package. As in the product build, an empty or malformed `--version` fails.

| In the package | Made from |
|---|---|
| `js/modules`, `js/extensions`, `js/infragistics.loader.js` | The scripts that [`build/open-source.mjs`](../build/open-source.mjs) lists, stamped and minified. A module starts with its English text |
| `js/i18n/infragistics-<language>.js` | The text of every control in one language |
| `js/infragistics.core-lite.js`, `js/infragistics.lob-lite.js` | The modules, combined. The lists are in the script and are order-sensitive |
| `css` | The `css` folder of `src` with its style sheets minified, and `css/structure/infragistics.css`, which combines the ones in `css/structure/modules` |
| `package.json`, `bower.json` | The manifests in `build/packages`, with the version |
| `LICENSE`, `README.md` | The files at the root of the repository |

Nothing of `src` is read but files that `build/open-source.mjs` lists. The build fails when:

- a step asks for a file of `src` that the list does not name, or the list names a file that does not exist;
- a combined file names a module that is not in the package;
- the finished folder holds a file that is neither an open-source file nor one the build makes. This check
  looks at the folder itself, so it also catches a commercial module that got there some other way.

The files are minified the way the published package is, which is not the way of the product build: the
scripts carry no license comment and keep characters outside ASCII, and the style sheets lose the
declarations that only old versions of Internet Explorer read. The scripts have been like that since 22.2,
when the Grunt build's minifier stopped reading the options that asked for license comments and ASCII
output. `SCRIPT_OPTIONS` and `STYLE_OPTIONS` in the script hold these settings.

The text files get LF line endings, as git stores them, even where the checkout wrote CRLF (`core.autocrlf` on
Windows), so the package has the same bytes whatever the checkout. Binary files, the ones with a NUL byte, are
copied as they are.

To check a change to this build, build the sources of a released version and compare the output with the
published package (`npm pack ignite-ui@<version>`). The file lists must match, and so must the bytes, apart
from the few places where a newer version of a minifier writes the same code differently. The packages up to
25.1.3 have `0.0.1` in their scripts and in `bower.json`, whatever their version, because their workflow
set the version only in `package.json`: build with `--version 0.0.1` to compare with one of them.

Publishing a GitHub release publishes the package:
[`npm-publish.yml`](../.github/workflows/npm-publish.yml) builds it from the release's tag, with the tag as
the version, and publishes it to npmjs.org. A pre-release gets the npm tag `next`, the newest release `latest`,
and a service release of an older line the tag of its line (`release-25.2`), so that it does not become
`latest`. A version older than the one such a tag is on gets a tag of its own (`release-25.2.3`), so no tag moves
back. Run the workflow by hand with a version to try it: it does everything but publish.

Publishing needs two settings outside the repository's files:

- **The GitHub environment `npm`** (*Settings > Environments*), with required reviewers and *Deployment branches
  and tags* limited to tags that match `*.*.*`. Set it up before the first release: GitHub creates a missing
  environment by itself, without any protection.
- **The trusted publisher of `ignite-ui` on npmjs.org**: this repository, `npm-publish.yml` and the environment
  `npm`. An entry without the environment must be removed, because it trusts the workflow file on every branch.
  npm cannot change an entry, only add and remove it, and a new one expires unless a version is published with it
  within two days.

## API model

The API reference is built from the doc comments of the modules. [`tools/api-extract`](../tools/api-extract)
reads them, from a build or a published package, into one JSON model; its README has the comment grammar
and the model's schema. It has its own `package.json`, with public dependencies only, and its own tests:

```bash
cd tools/api-extract
npm ci
node src/cli.mjs ../../dist/RELEASE/debug/js --out ignite-ui.api.json --report report.md
npm test
```

## Lint

```bash
npm run lint             # ESLint over the controls, the build scripts, the tools, the specs and the harness
npm run lint -- --fix    # also fixes what can be fixed automatically
```

[`eslint.config.mjs`](../eslint.config.mjs) has two sets of rules:

- The shipped sources in `src` are ES5 scripts that customers load without a transpiler, so they are parsed
  as ES5: newer syntax is an error. The rules carry over what JSHint and the JSCS jQuery preset checked:
  double quotes, spaces inside brackets, lines of at most 100 characters (a tab counts as one). Indentation
  is not checked. The locale files in `i18n/` have no line limit.
- The build scripts, the Vitest configuration, specs, harness and test data are ES modules with 4-space
  indentation and single quotes.

Two things about the open-source modules, which were checked with JSHint and JSCS before:

- `infragistics.util.js` is the runtime of code translated from C#. It switches `camelcase`, `eqeqeq` and
  `no-bitwise` off for the whole file, as it did for JSHint.
- Fifteen files in `src/js/modules/i18n/regional` begin with two byte order marks (`ar`, `bs`, `da`, `el`,
  `fo`, `fr-CH`, `hr`, `ja`, `sq`, `sr`, `sr-SR`, `sv`, `ta`, `th`, `zh-TW`). `npm run lint -- --fix` damages
  such a file: the fixer for trailing spaces removes the character before the spaces, which can be a
  closing brace. Fix a finding in one of them by hand, or take the second mark off while ESLint fixes the
  file and put it back afterwards.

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
found so far, and the rules the QUnit tests were ported by (#2318).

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

The host needs `npm ci` at the root of the repository, the .NET 10 SDK and Node.js; `dotnet run` in
`samples/host/DevSamples` starts it. It serves the controls from `src`, over the modules of the xplatform
package in `node_modules`, so a change to a control shows when the page is refreshed, without a build.
`dotnet test` in `samples/host` loads every sample in headless Chromium.

## Releases

Publishing a GitHub release publishes packages for real: the open-source package to npmjs.org (see
[Building the open-source package](#building-the-open-source-package)), and the licensed and trial npm and NuGet
packages, which a private repository builds from the release's tag.
[`release-process.md`](release-process.md) describes how a release is versioned, built, signed and published, and
how to try one.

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
