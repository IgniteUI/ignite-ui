# Ignite UI for jQuery — licensed controls and product build

This package holds the licensed modules of Ignite UI for jQuery and the build that assembles the
product. See the [repository README](../../README.md) for how it fits with the rest.

## Prerequisites

- Node.js 22.12 or later (the build and the tests were verified on Node 24).
- Access to the private feed for the `@infragistics` scope. The scope is mapped in [`.npmrc`](.npmrc);
  sign in once with your own account:

  ```bash
  npm login --registry=https://packages.infragistics.com/npm/js-licensed/ --scope=@infragistics
  ```

## Build

```bash
npm ci
npm run build                          # stamps 0.0.1, the placeholder in package.json
npm run build -- --version 25.1.100    # stamps a specific version
```

The version in `package.json` is a placeholder. A release build passes the real version with
`--version`; a build that only checks that the product builds leaves the option out. An empty or
malformed `--version` fails the build.

The build is plain Node scripts in [`build/`](build); there is no task runner.

| File | What it does |
|---|---|
| `build/build.mjs` | The build, step by step |
| `build/bundles.mjs` | Which modules go into which combined file, in order, and how each is prepared |
| `build/fs-utils.mjs` | File and glob helpers |
| `build/package/` | The `package.json` and readme files of the two published packages |
| `build/nuget.mjs` | `npm run pack:nuget`: the `IgniteUI` and `IgniteUI.JP` NuGet packages |
| `build/cdn.mjs` | `npm run pack:cdn`: the CDN archive |

### Release packages

After a build with `--version`, the release workflow (`docs/release-process.md`) packs:

```bash
npm pack ./dist/RELEASE ./dist/TRIAL                 # the two npm packages
npm run pack:nuget -- --version 25.2.3               # IgniteUI and IgniteUI.JP, licensed and trial (nuget.exe, Windows)
npm run pack:cdn -- --version 25.2.3                 # IgniteUI_CDN_Files.zip
```

The NuGet packages go to `dist/nupkg/licensed` and `dist/nupkg/trial` (licensed and trial packages share their IDs),
the CDN archive to `dist/cdn`. The archive has the English licensed files under the version's patch number (with its
label for a pre-release) and the English trial files under `latest/`, with the scripts and style sheets gzipped.

### Inputs

1. **Open-source controls** — the public [IgniteUI/ignite-ui](https://github.com/IgniteUI/ignite-ui)
   repository, installed as a dependency pinned to a commit (`node_modules/ignite-ui/src`). To move to a
   newer commit, change the hash in `package.json` and run `npm install`.
2. **Licensed modules** — [`Source/ClientUI`](Source/ClientUI).
3. **Data visualization modules** — the npm package `@infragistics/ignite-ui-xplatform`. When a module
   exists both there and in the open-source repository, the open-source one is used.

### Output

`dist/` is generated and not committed.

| Folder | Contents |
|---|---|
| `dist/RELEASE/debug` | Unminified files |
| `dist/RELEASE/en`, `dist/RELEASE/ja` | Minified files and combined bundles; published as `@infragistics/ignite-ui-full` |
| `dist/TRIAL/en`, `dist/TRIAL/ja` | The same with the licensing module added; published as `@infragistics/ignite-ui-trial` |

The build stamps the version into the sources (`<build_number>`) and into `dist/*/package.json`.

The build fails when:

- a script is not valid JavaScript. The exception is the zh-Hans and zh-Hant locale files that the
  data visualization package generates incorrectly; they are listed in `KNOWN_UNPARSABLE` in
  `build/build.mjs` and shipped unminified;
- a bundle list in `build/bundles.mjs` names a file that does not exist;
- a style sheet cannot be minified without losing part of it (any error or warning from clean-css).

## Lint

```bash
npm run lint             # ESLint over the sources, build scripts, specs and harness
npm run lint -- --fix    # also fixes what can be fixed automatically
```

[`eslint.config.mjs`](eslint.config.mjs) has two sets of rules:

- The shipped sources in `Source/` are ES5 scripts that customers load without a transpiler, so they
  are parsed as ES5: newer syntax is an error. The rules carry over what JSHint and the JSCS jQuery
  preset checked: double quotes, spaces inside brackets, lines of at most 100 characters (a tab
  counts as one). Indentation is not checked. The locale files in `i18n/` have no line limit.
- The build scripts, the Vitest configuration, specs, harness and test data are ES modules with
  4-space indentation and single quotes.

Where a rule has to be switched off for a line or a region, use an `eslint-disable` comment and say
why. A disable comment that is no longer needed is an error.

## Tests

The tests run with [Vitest](https://vitest.dev) in a real, headless Chromium, against the sources (no
build needed):

```bash
npx playwright install chromium   # once, installs the browser
npm test                          # all specs, headless; non-zero exit on failure
npm run test:watch                # re-run on change, browser visible
npm run test:coverage             # with V8 coverage of Source/ClientUI in coverage/
JQUERY=4 npm test                 # another jQuery line: 3 (default), 4, 1.9, a list, or all
```

A test that covers a known critical product bug stays red until the bug is fixed. There are none at the
moment, so `npm test` passes on every jQuery line. The table in
[Known product bugs](Tests/README.md#known-product-bugs) lists which tests are red and why. Any other
red test is a regression.

The specs are in [`Tests/spec`](Tests/spec) and the shared helpers in [`Tests/harness`](Tests/harness).
[`Tests/README.md`](Tests/README.md) explains how a spec loads the product, the helpers, and how to
migrate the next control.

Only `grid/paging` has been migrated so far. The other QUnit pages in [`Tests/Dev`](Tests/Dev) were run
through Grunt, which has been removed, and have no runner until they are migrated.
