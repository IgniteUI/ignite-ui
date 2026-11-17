# CLAUDE.md

Guidance for AI coding agents working in this repository. Read [README.md](README.md) first for what
the repo is and how it is laid out.

## State of the repo

This monorepo was assembled from several Azure DevOps repositories on 2026-11-17. The code is here, but
**the builds are not wired to the new layout yet**. Concretely:

- `packages/igniteui/Gruntfile.js` still reads open-source sources from `modules/igniteui/src`, a git
  submodule that no longer exists. The replacement is a pinned git dependency on
  [IgniteUI/ignite-ui](https://github.com/IgniteUI/ignite-ui).
- `apps/script-combiner` and `apps/theme-exporter` still reference shared files through
  `..\modules\samples-browser\…`, another former submodule. Those files are now in `apps/samples-browser`.
- There are no GitHub workflows yet. The old pipelines were classic Azure DevOps definitions on
  on-premises agents.
- The toolchains are old: Grunt 0.4.5, Bower, JSHint and JSCS on Node 10 for the JavaScript; classic
  (non-SDK) .NET Framework 4.x projects with `packages.config` for most of the .NET code.

If your issue depends on a build that does not work yet, say so in the pull request instead of working
around it. When you change how something is built or tested, update this file and the README in the
same pull request.

## Rules that always apply

1. **Never commit credentials.** No passwords, API keys, tokens or connection strings with passwords,
   in code, config, comments or commit messages. Old ones were redacted from history and show up as
   `***REMOVED***`; do not restore them. Use repository secrets and environment variables.
2. **Keep the open-source boundary.** Open-source controls live in the public IgniteUI/ignite-ui repo.
   Do not copy licensed code from this repo into it, and do not vendor its sources into this repo. A
   fix to an open-source control is a pull request there.
3. **Do not break consumers.** The shipped bundles are used directly through script tags. Do not rename
   or move files in the distribution, change public widget APIs, options or events, or change global
   names, unless the issue explicitly says so.
4. **English and Japanese ship together.** Anything that changes output, packaging or localization must
   keep both variants working.
5. **No large or generated files.** Do not commit build output, `node_modules`, NuGet `packages`
   folders, tool executables or database files. Binaries of 1 MB and more were deliberately removed.
6. **Leave release branches alone.** `17.2` … `24.2` are for servicing. Work on `master` unless the issue
   names a release branch.
7. **Stay inside the issue.** One issue per pull request. If you find something else that needs fixing,
   open or suggest a separate issue rather than widening the change.

## Things worth knowing

- **Three-source product build.** The distribution is assembled from open-source controls, the licensed
  modules in `packages/igniteui/Source/ClientUI`, and the data visualization modules in the npm package
  `@infragistics/ignite-ui-xplatform` (private feed). When a file exists in both the open-source source
  and the xplatform package, the open-source one wins.
- **Output shape.** `dist/RELEASE` and `dist/TRIAL`, each with `en` and `ja`, plus `dist/RELEASE/debug`
  with unminified files. Trial builds include `licensing.js`, `licensing.css` and the trial watermark;
  release builds exclude them.
- **Version stamping.** Source files carry `<build_number>` and `<year>` placeholders that the build
  replaces. Keep the placeholders in source.
- **Widgets are jQuery UI widgets.** Controls are defined with `$.widget(...)` inside AMD-style
  `define([...])` wrappers and use jQuery UI's widget factory, key codes and some interactions
  (draggable, droppable, resizable).
- **Localization** lives in `Source/ClientUI/js/modules/i18n` (one file per control and language).
- **Tests.** `packages/igniteui/Tests/Dev` holds QUnit tests as HTML pages, grouped by control and
  configured through `packages/igniteui/config/<control>/*.json`. `packages/mvc` has no tests yet.
- **MVC layout.** `packages/mvc/ignite-ui-mvc-dv`, `ignite-ui-mvc-lob` and `ignite-ui-api` used to be
  submodules; the project files include their sources by relative path, so do not move them without
  updating every project that references them. `ignite-ui-api/MVC` holds the IntelliSense XML that is
  packaged into the NuGet packages.
- **Legacy build files.** `Build/TFSBuild.proj`, `.nuget/` and `.octopack/` folders belong to the old
  build system. Do not extend them; they are scheduled for removal.
- **Private feed.** `@infragistics` packages come from `packages.infragistics.com`. Authentication is
  supplied through environment variables in CI; never write it into a committed `.npmrc`.

## Conventions

- Commit messages: `type(scope): summary`, with the control or area as scope and `*` for cross-cutting
  changes. Examples: `fix(igHGrid): pass callbacks to each grid`, `feat(dep): update the xplat dependency`.
- Branches: `<user>/<topic>`; pull requests target `master`.
- JavaScript in `packages/igniteui` follows the jQuery style preset in `.jscsrc` and the rules in
  `.jshintrc`. Match the style of the file you are editing.
- In a pull request, say what you ran to verify the change and what you could not verify.
