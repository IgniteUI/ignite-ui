# Ignite UI for jQuery — licensed controls and product build

This package holds the licensed modules of Ignite UI for jQuery and the build that assembles the
product. See the [repository README](../../README.md) for how it fits with the rest.

## Prerequisites

- Node.js 22 or later (the build was verified on Node 24).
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

## Tests

The tests in [`Tests/Dev`](Tests/Dev) are QUnit pages. They were run through Grunt, which has been
removed; a new runner is being set up as part of the test modernization.
