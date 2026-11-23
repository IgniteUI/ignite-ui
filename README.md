# Ignite UI for jQuery

Internal monorepo for the commercial **Ignite UI for jQuery** product: the licensed controls, the
ASP.NET MVC / ASP.NET Core wrappers, and the web apps that ship around them.

The open-source controls are **not** in this repo. They live in the public
[IgniteUI/ignite-ui](https://github.com/IgniteUI/ignite-ui) repository and are consumed here as a dependency.

> **Status:** the code was migrated from Azure DevOps on 2026-11-17. The product build in
> `packages/igniteui` and the builds of the wrappers in `packages/mvc` work in the new layout; the builds of
> the apps have not been re-wired yet, so treat the build instructions inside those folders as historical.
> See the [issues](https://github.com/IgniteUI/igniteui-jquery/issues).

## Layout

| Path | What it is | Ships as |
|---|---|---|
| [`packages/igniteui`](packages/igniteui) | Licensed modules (grid features, tree grid, pivot, scheduler, …), their localization, and the product build | npm `@infragistics/ignite-ui-full`, `@infragistics/ignite-ui-trial`; NuGet `IgniteUI`, `IgniteUI.JP`; CDN bundle |
| [`packages/mvc`](packages/mvc) | Server-side wrappers: `Infragistics.Web.Mvc` (MVC 4/5) and `Infragistics.Web.AspNetCore` | NuGet `Infragistics.Web.Mvc.4`, `Infragistics.Web.Mvc.5`, `Infragistics.Web.AspNetCore` (each with a `.JP` variant) |
| [`apps/samples-browser`](apps/samples-browser) | The samples browser site (ASP.NET Core on .NET 10, English and Japanese) | Website |
| [`apps/script-combiner`](apps/script-combiner) | The "download a custom build" page (ASP.NET Core on .NET 10, English and Japanese), which combines scripts on demand from the published packages | Website |
| [`apps/theme-exporter`](apps/theme-exporter) | The Bootstrap theme generator (ASP.NET Core on .NET 10, English and Japanese), which compiles Ignite UI themes from Bootstrap 3 variables | Website |
| [`apps/page-designer`](apps/page-designer) | The Page Designer at designer.igniteui.com: a static, client-side drag-and-drop page designer, with the component packages it loads in `modules/`. It does not build from here yet (#25) | Website |
| [`apps/shared`](apps/shared) | What the igniteui.com apps share: the Infragistics header and footer (ig-chrome snapshot), the library that renders it, and its sync script | Part of the apps |
| [`samples`](samples) | Developer demo pages and the ASP.NET Core wrapper samples, with a host (ASP.NET Core on .NET 10) that serves them with the product loaded from its sources | Not shipped |

## Running the dev samples

The dev samples are the quickest way to try a control against the current source. `samples/` holds over 200 pages for
the controls and their features, plus the ASP.NET Core wrapper samples, and a small ASP.NET Core app serves them. You
need the .NET 10 SDK, Node.js and an account on the private feed (see [Private packages](#private-packages)).

```bash
cd packages/igniteui
npm ci                                   # once, and again when the dependencies change
cd ../../samples/host/DevSamples
dotnet watch                             # then open http://localhost:5100
```

Pick a sample in the navigation, or press <kbd>/</kbd> to search. It opens in a frame; *New tab* gives it its own tab
and developer tools, *Edit* opens the file in Visual Studio Code.

How it works:

- **No product build.** The host serves the product's scripts and style sheets straight from the source folders,
  laid over each other the way the build combines them: the open-source controls over the licensed modules over the
  xplatform package (see [the next section](#where-the-products-javascript-comes-from)). It reads them from disk on
  every request, so you can edit a module, refresh, and the sample runs your change.
- **Every module is its own file.** The combined files the pages load (`infragistics.core.js`, `infragistics.lob.js`,
  …) only exist in the build's output. The host generates each one as a script that loads its modules one by one, in
  the order of the build's bundle definitions, so the browser's debugger shows each module's source as it is.
- **Switches for every sample.** The navigation picks the jQuery line (3, 4 or 1.9, the lines the tests run against),
  the locale (English or Japanese) and the theme. They are kept in cookies, and `?jquery=4`, `?locale=ja` or
  `?theme=metro` on a sample's address sets them too, so a shared link carries them.
- **Data and wrapper samples come from the host.** Samples that page, sort or filter on the server get their data
  from the host (`/api/world`). The wrapper samples are controllers and views in the host, built against the
  wrapper's source in `packages/mvc`. `dotnet watch` rebuilds them when you change their C# or Razor files.
- **Open-source controls from your clone.** To work on an open-source control, point the host at your clone of
  IgniteUI/ignite-ui: `dotnet run -- --DevSamples:OpenSource=C:/src/ignite-ui/src`.

The folder layout, how to write a sample and the host's tests are in [`samples/README.md`](samples/README.md).

## Where the product's JavaScript comes from

The product build in `packages/igniteui` assembles one distribution from three sources:

1. **Open-source controls** from [IgniteUI/ignite-ui](https://github.com/IgniteUI/ignite-ui) (Apache-2.0).
2. **Licensed modules** in `packages/igniteui/Source/ClientUI`.
3. **Data visualization modules** (charts, gauges, the Excel library, …) from the npm package `@infragistics/ignite-ui-xplatform`,
   which is generated outside this repo and published to the private Infragistics feed.

The output is produced in two flavors (`RELEASE` and `TRIAL`), each in English and Japanese, plus an
unminified `debug` copy.

## Building the product

```bash
cd packages/igniteui
npm ci
npm run build
```

The build is plain Node scripts with no task runner. Details, prerequisites and the output layout are
in [`packages/igniteui/README.md`](packages/igniteui/README.md).

## Building the wrappers

```bash
cd packages/mvc
npm run build                              # MVC 4/5 (Windows, Visual Studio, nuget.exe) and ASP.NET Core
npm run pack:nuget -- --version 0.0.1      # their NuGet packages
npm ci && npm run pack:archives -- --version 0.0.1   # the source and symbols archives
```

`--only aspnetcore` builds or packs only the ASP.NET Core wrapper, which needs just the .NET 10 SDK on any OS.
The packages go to `packages/mvc/bin/nupkg/licensed` and `trial`, the archives to `packages/mvc/bin/archives`.
They are not strong-named: only release builds have the key.

## Releases

A release is started by publishing a GitHub release whose tag is the version, for example `25.2.3`.
`.github/workflows/release.yml` then builds, signs and packs the npm and NuGet packages and the archives. See
[`docs/release-process.md`](docs/release-process.md).

## Branches

- `master` is the development branch for the next release and the only branch that contains
  `packages/mvc` and `apps/`.
- `17.2` … `24.2` are release branches. They contain `packages/igniteui` and `samples` only and exist for
  servicing and for history.

## History

The history was imported from the Azure DevOps repositories `ignite-ui`, `ignite-ui-mvc`,
`ignite-ui-mvc-dv`, `ignite-ui-mvc-lob`, `ignite-ui-api` (MVC IntelliSense XML only),
`ignite-ui-samples-browser`, `ignite-ui-script-combiner` and `ignite-ui-theme-exporter`.

It was rewritten on the way in, so commit hashes differ from Azure DevOps:

- files were moved under the folders above and submodule links were removed;
- content that is no longer used (old test suites, project templates, bug samples, large binaries) was left out;
- credentials found in old build files were redacted.

The Page Designer came in later, on 2026-11-22, from the Azure DevOps repository `Page Designer` (in the
project of the same name), in the same way. Its three submodules, the archived GitHub repositories
`IgniteUI/ig-pkg-bootstrap`, `ig-pkg-html` and `ig-pkg-igniteui`, were inlined with their history under
`apps/page-designer/modules`. The product bundles (`infragistics.*.js`) that these repositories had
committed were dropped from every commit.

Azure DevOps remains the read-only archive. `Merged PR <number>` in old commit messages refers to pull
requests there.

## Private packages

Packages in the `@infragistics` scope come from the private feed at `packages.infragistics.com`. You need
an account with access to it; never commit credentials — CI reads them from repository secrets.

## Contributing

- Fixes to open-source controls belong in [IgniteUI/ignite-ui](https://github.com/IgniteUI/ignite-ui), not here.
- Commit messages follow `type(scope): summary`, for example `fix(igHGrid): pass callbacks to each grid`
  or `feat(*): update the xplat dependency`.
- Work on a branch named `<user>/<topic>` and open a pull request against `master`. The pull request
  template asks what you verified and what you could not.
- Bug fixes and new features in the controls or the wrappers add an entry to [CHANGELOG.md](CHANGELOG.md).
- Guidance for AI coding agents is in [CLAUDE.md](CLAUDE.md).

## License

This repository contains commercial, licensed Infragistics software and is internal. See
[`packages/igniteui/License.txt`](packages/igniteui/License.txt).
