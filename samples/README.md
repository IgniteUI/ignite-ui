# Dev samples

Developer samples of the controls, for debugging: plain HTML pages and a few ASP.NET Core wrapper samples. They are not
shipped. [`host/`](host) is a small ASP.NET Core app (.NET 10) that serves them with the product loaded straight from
its sources: edit a module, refresh the page, and the sample runs your change.

## Running the host

Once, in `packages/igniteui` (it needs your account on the private feed, see the package's README):

```bash
npm ci
```

Then:

```bash
cd samples/host/DevSamples
dotnet watch      # or dotnet run
```

and open <http://localhost:5100>. Pick a sample on the left (<kbd>/</kbd> searches); it opens in the frame. *New tab*
gives it its own tab and developer tools, *Edit* opens the file in Visual Studio Code. The address keeps the sample
(`/#/samples/grid/paging/basic.html`), so a reload or a shared link opens it again. Node.js must be on the `PATH`: the
host asks the product build for its bundle lists.

`dotnet watch` rebuilds the app when you change its C# or Razor files, the wrapper samples included. The pages and the
product's scripts and styles need no rebuild: they are read from disk on every request.

## The folder

```
samples/
  <control>/              the pages of a control: grid, tree-grid, combo, data-source, …
    <feature>/            the pages of one of its features: grid/column-fixing, grid/updating, …
  shared/                 samples.css, and data more than one control uses (data/)
  host/
    DevSamples/           the app; Controllers and Views hold the ASP.NET Core wrapper samples
    DevSamples.Tests/     its tests
```

Names are lower case with hyphens. The navigation builds itself from them: `grid/column-fixing/at-specific-position.html`
is *At specific position* under *Column fixing* in *Grid*, and a feature's `basic.html` comes first. A new control
folder also gets a category in `SampleCatalog.Categories` (`host/DevSamples/Hosting/SampleCatalog.cs`); the tests fail
on one without.

## Writing a sample

A page loads jQuery, jQuery UI and the product from the host's URLs, never from a copy in the tree:

```html
<link href="/ig/css/themes/infragistics/infragistics.theme.css" rel="stylesheet" />
<link href="/ig/css/structure/infragistics.css" rel="stylesheet" />
<script src="/lib/jquery/jquery.js"></script>
<script src="/lib/jquery-ui/jquery-ui.js"></script>
<script src="/ig/js/infragistics.core.js"></script>
<script src="/ig/js/infragistics.lob.js"></script>
```

(`infragistics.dv.js` for charts and gauges; `infragistics.excel-bundled.js`, `infragistics.spreadsheet-bundled.js` and
`infragistics.scheduler-bundled.js` for those controls), or with the loader:

```html
<script src="/lib/jquery/jquery.js"></script>
<script src="/lib/jquery-ui/jquery-ui.js"></script>
<script src="/ig/js/infragistics.loader.js"></script>
<script>
    $.ig.loader({ scriptPath: "/ig/js/", cssPath: "/ig/css/", resources: "igGrid.Paging" });
</script>
```

Link the default theme, `themes/infragistics`, as above: the navigation's *Theme* replaces it. A page that links
another theme keeps it.

A library the host does not serve comes from a CDN over HTTPS with an `integrity` hash, so that a page loads only the
file it was written for.

Remote data comes from `/api/world`: the countries and cities of the MySQL "world" sample database
(`shared/data/world-*.json`), paged, sorted and filtered on the server:

| URL | Records |
|---|---|
| `/api/world/countries` | the 239 countries (`Code`, `Name`, `Continent`, `Region`, `Population`, `GNP`, …) |
| `/api/world/cities` | the 4,079 cities (`ID`, `Name`, `CountryCode`, `District`, `Population`) |
| `/api/world/hierarchy` | the countries with their cities as the child layouts `children` and `children2`; with `path=Code:BGR&layout=children`, one country's cities, for loading on demand |

They take `psize=10&page=0`, `sort(Name)=asc` and `filter(Name)=contains(an)` (the URL keys the samples set on the grid's
features) and answer `{ "totalCount": …, "records": [ … ] }`, or JSONP with `callback=`.

A wrapper sample is a controller action marked with `[Sample("<control>", "<title>")]` and its view, in
`host/DevSamples`; the layout (`Views/Shared/_Layout.cshtml`) loads the product. The navigation lists it with the
control's pages.

## What the host serves

| URL | From |
|---|---|
| `/samples/…` | this folder, as it is on disk (only files with a web content type) |
| `/ig/js/…`, `/ig/css/…` | the product, from its three sources laid over each other as `packages/igniteui/build/build.mjs` does: the open-source controls (`packages/igniteui/node_modules/ignite-ui/src`), over the licensed modules (`packages/igniteui/Source/ClientUI`), over the xplatform package's unminified modules |
| `/lib/jquery/jquery.js`, `/lib/jquery-ui/…` | the jQuery line picked in the navigation (3, 4 or 1.9, the lines the tests run against), from `packages/igniteui/node_modules` |
| `/lib/jsrender/jsrender.js` | jsRender, from the same place |
| `/api/world/…` | the remote data above |
| `/aspnetcore/…` | the ASP.NET Core wrapper samples, built against the wrapper in `packages/mvc` |

The files only the build makes are generated so that each module still loads, and can be debugged, as its own file:

- `infragistics.core.js`, `infragistics.lob.js`, `infragistics.dv.js` and the other combined files write a script tag
  for each module they combine, in the build's order. The lists come from `packages/igniteui/build/bundles.mjs`. This
  needs the combined file to be loaded by a `<script src>` in the page's markup, as pages normally do.
- `i18n/infragistics-<locale>.js` does the same for the locale files.
- `css/structure/infragistics.css` imports the module style sheets.

The modules are served as the build's `debug` folder has them, without the locale text the `en` and `ja` outputs
merge into each module; the loader loads the locale files itself, and `infragistics.core.js` carries them.

The navigation's *Locale* picks what the `ja` build differs in: `infragistics.core.js` carries the Japanese texts and
regional settings, and the loader defaults to Japanese. Its *Theme* picks one of the themes the product ships: the
default theme's URL, `css/themes/infragistics/infragistics.theme.css`, which the pages and the loader link, redirects to
the picked theme's style sheet, so that the theme's images resolve against its own folder. The choices and the jQuery
line are kept in cookies. `?jquery=4`, `?locale=ja` or `?theme=metro` (`?theme=bootstrap3/yeti`, a folder of
`css/themes`) on any URL sets them too, so a link to a sample can carry them.

### Working on an open-source control

The open-source controls come from the `ignite-ui` commit `packages/igniteui` pins. To serve your clone of
[IgniteUI/ignite-ui](https://github.com/IgniteUI/ignite-ui) instead, point the host at its `src` folder:

```bash
dotnet run -- --DevSamples:OpenSource=C:/src/ignite-ui/src
```

or set it in the environment (`DevSamples__OpenSource`) or in an `appsettings.Development.json` next to
`appsettings.json`, which `dotnet watch` reads too. The home page shows the folders in use.

## Tests

`dotnet test` in `host` (the same `npm ci` first). The first run downloads Chromium for Playwright.

- Every `src` and `href` of every page resolves, and no page points into the layout of the old repository.
- Every sample, the wrapper samples included, loads in headless Chromium on jQuery 3 without an uncaught error or a
  failed request to the host. The browser reaches only the host and the CDNs whose files the pages pin with integrity
  hashes (`BrowserTests.PinnedCdns`). `BrowserTests.NeedsTheNetwork` lists the samples left out because they need a
  service on the internet, and `BrowserTests.KnownProductBugs` the ones that fail because of a defect of the product;
  those must keep failing, so the list is taken care of when the defect is fixed.
- The product's files come from the sources in the build's order, the combined files list the build's modules, the
  jQuery lines and themes switch, `/api/world` pages, sorts and filters, and the wrapper samples render and answer their
  grids.

A sample that cannot be brought back to working with a reasonable effort is removed rather than kept broken.
