# Ignite UI for jQuery samples browser

The samples site (www.igniteui.com and jp.igniteui.com): the HTML samples of every control, the server-side
samples of the ASP.NET Core wrappers, and the code viewer.

> **Status:** ported from ASP.NET MVC 5 / .NET Framework 4.6.1 to ASP.NET Core / .NET 10 (IgniteUI/igniteui-jquery#22,
> pull request
> IgniteUI/igniteui-jquery#54): every sample of the catalog, the code viewer, search and the data service, in English
> and Japanese.
> What was dropped on purpose is listed under "Dropped"; deployment is under "Publishing".

## Running it

Prerequisites: the .NET 10 SDK and Node.js. `npm` must be able to read the `@infragistics` scope from the
private feed `packages.infragistics.com` (sign in once with your own account; `.npmrc` only maps the scope,
it holds no credentials). Likewise NuGet needs the licensed feed `https://packages.infragistics.com/nuget/licensed/`
as a package source, with your account, for the `Infragistics.Web.Documents.*` packages of the Excel, Word and
PDF samples (`dotnet nuget add source … --username … --password …` in your user-level configuration, never in
the repository). No database is needed.

```sh
cd apps/samples-browser/IgniteUI.SamplesBrowser/IgniteUI.SamplesBrowser
npm ci                                  # the product's client files, the other client packages, TypeScript
dotnet run --launch-profile http        # http://localhost:5080
```

The build also compiles the TypeScript samples (`TypeScriptSamples/**/*.ts` to `js/<control>/*.js`, see
`tsconfig.json`) with the TypeScript of `node_modules`; without `npm ci` it warns and those samples load no
script. `npm run build:ts` compiles them by hand. The output is not in git.

- `/` redirects to the first sample (`StartPageUrl` is empty outside Production).
- **Japanese:** `dotnet run --launch-profile http-ja` (http://localhost:5081). English and Japanese are two
  deployments of the same build; the language is the setting `Localization:Culture` (`en`, `ja`). In Development
  the English instance also answers in Japanese on http://ja.localhost:5080.
- The `https` profile adds https://localhost:5443 (needs a trusted development certificate).

## Layout

```
apps/samples-browser/
  IgniteUI.SamplesBrowser/
    IgniteUI.SamplesBrowser/      the web app (Infragistics.IgniteUI.SamplesBrowser.csproj, net10.0)
      Program.cs                  startup: services, static files, routes
      appsettings*.json           settings (were Web.config <appSettings>)
      Controllers/, Views/, Models/   the app and the server-side samples
      HtmlSamples/                the HTML samples, one folder per control
      App_Data/metadata/          the catalog: one XML file per control and per sample
      App_Data/northwind/         Northwind sample data (en.json, ja.json)
      js/, css/, images/, data-files/, data-files-ja/, AngularSamples/, TypeScriptSamples/
    Infragistics.IgniteUI.SamplesBrowser.Shared/   the catalog and source-code processing (net10.0)
    IgniteUI.SamplesBrowser.Tests/, Infragistics.IgniteUI.SamplesBrowser.Shared.UnitTests/   tests (MSTest)
    Infragistics.IgniteUI.SamplesBrowser.slnx      the solution (the projects above and the wrappers)
```

The web project was converted in place, so the sample content is where it always was. The app reads
it from its content root (the project folder); only the folders above that hold public files are served.

## How it works

- **Samples.** `/{control}/{sample}` renders `Views/Shared/Sample.cshtml`. For an HTML sample the app
  reads `HtmlSamples/{control}/{sample}.html`, embeds its head and body in the page and shows its source in
  the code viewer. For an ASP.NET sample (`<ServerRuntime>ASPNETMVC</ServerRuntime>` in its metadata) it
  requests `/aspnet/{controller}/{action}` from itself and does the same with the result; the code viewer
  shows the view, the controller and the model from disk.
- **Show In JsFiddle.** The code viewer of an HTML sample links to `/{control}/{sample}/jsfiddle`
  (`HomeController.JsFiddle`, `Views/Shared/JsFiddle.cshtml`), a page that posts the sample to jsFiddle's API
  (`https://jsfiddle.net/api/post/library/pure/`), which opens it as a new fiddle. Nothing is copied to a repository
  or built for it. `SampleSourceCodeRepository.GetJsFiddleCode` splits the sample, in the page's language and with
  its `$$(key)` strings, into jsFiddle's panels:
  - HTML: the head's style sheets, style blocks and scripts, as tags and in their order, then the body's markup with
    its style blocks. The style blocks stay after the theme's style sheets, so they override it as on the site
    (jsFiddle's CSS panel would come before the style sheets, so it is left empty). A body `style` becomes a
    `body { … }` rule, as jsFiddle has its own body (the dock manager sets its height there);
  - JavaScript: the inline scripts, run at the bottom of the body as in the sample (a TypeScript sample's compiled
    script goes here too).

  jQuery and the product come from the CDN (`IgCdnRoot`), as in the code viewer's full page. The data files
  (through `/js-data/`), the dock manager and the site's other files come from the public
  site of the page's language (`CanonicalUrlEn`, `CanonicalUrlJa`), whichever instance made the fiddle: jsFiddle
  cannot reach a local or staging site, and a saved fiddle keeps pointing at the public one. A data file or image
  that is new or changed shows in fiddles once the public site has it. The data files are requested with
  `?urls=absolute`, which gives the paths in them (images) as absolute URLs of the public site instead of paths from
  the site's root, which would point at jsFiddle. The app sends `Access-Control-Allow-Origin: *` on every answer, so
  the fiddle can load them. The CDN has the English build only, so a Japanese fiddle also loads the CDN's Japanese
  resources and calls `$.ig.util.changeGlobalLanguage("ja")`; a sample that loads the product with
  `infragistics.loader.js` gets `locale: "ja"`, `regional: "ja"` and that call in its loader's `preinit` instead.
  ASP.NET samples have no button, and neither do the HTML samples whose metadata excludes them (see "Adding a
  sample").
- **jQuery and jQuery UI.** `js/jquery.min.js` and `js/jquery-ui.min.js` (jQuery 3.8.0, jQuery UI 1.14.2) are in
  every page through `/js/all.js`, with the site's own scripts, and the samples' source refers to them. The code
  viewer's full page and the jsFiddle export use the same versions from code.jquery.com (`jQueryCDNUrl`,
  `jQueryUICDNUrl`). `npm run update:jquery` (`tools/update-jquery.mjs`) downloads the newest jQuery 3.x and jQuery
  UI 1.x from those URLs and updates the settings; `-- --jquery <version>` or `-- --jquery-ui <version>` picks another
  version or major line. A test checks that the files and the settings name the same versions. The script combiner
  and the theme exporter load the same `/js/all.js`. jQuery 4 removes `.bind`, `.delegate` and `$.isArray`, which
  samples still use.
- **Client files.** `/igniteui/…` is served from `node_modules/@infragistics/ignite-ui-full/en` or `/ja`,
  depending on the request's language. `SamplesBrowser:IgniteUIClientFiles` can point at another copy, for
  example `../../../../packages/igniteui/dist/RELEASE` for the product built from this repository.
- **ASP.NET Core wrappers.** The project references the wrapper source in this repository,
  `packages/mvc/Infragistics.Web.AspNetCore`, so the site is built and deployed with the wrappers of the same
  commit or release tag (the wrapper's build output goes to that project's `bin` and `obj` folders). Build with
  `-p:IgniteUIWrapperSource=package` to use the published `Infragistics.Web.AspNetCore` package instead
  (`-p:IgniteUIWrapperVersion=9.25.1.4` by default).
- **Data.** The Northwind data of the server-side samples is loaded into memory from
  `App_Data/northwind/{en,ja}.json` (`Application/Data/Northwind/NorthwindContext.cs`). No database is used.
  A visitor's edits are kept for that visitor (in memory, 20 minutes idle), as before.
- **Search.** The menu's search box asks `/search?query=…&page=…`
  (`Controllers/Search/SearchController.cs`), which searches an index built in memory from the sample
  metadata on the first search, one per language (`Application/Model/Search/SampleSearchIndex.cs`): every
  sample of the table of contents and each control's overview, with its title, tags, short description and
  description. A sample matches a word of the query when its title, tags or text contain it, ignoring case and
  full-width or half-width forms; samples that match more words come first. It replaces the Solr collection
  that the Indexer project filled at build time (both removed); nothing needs to be deployed or rebuilt for it.
  Japanese results show the English tag names (the Indexer translated them with a file outside this
  repository).
- **Real-time data.** grid/binding-real-time-data talks to the SignalR hub `/realtimedata`
  (`Hubs/RealTimeData.cs`) with the ASP.NET Core SignalR client (`@microsoft/signalr`, served as
  `/Scripts/signalr/`); the sample's script was changed from the ASP.NET SignalR 2 jQuery client, which ASP.NET
  Core does not support. Behind a proxy, WebSocket upgrades must be passed through (otherwise the client falls
  back to server-sent events or long polling).
- **SystemJS.** loader/datachart-systemjs and loader/categorychart-systemjs load the product's modules with SystemJS
  0.19 (`HtmlSamples/loader/systemjs-config.js`). SystemJS, its CSS plugin and TypeScript 1.8, which compiles the
  samples' ES modules in the browser, come from npm packages (`systemjs`, `systemjs-plugin-css`, `typescript-1.8`) and
  are served as `/Scripts/systemjs/`, `/Scripts/systemjs-plugin-css/` and `/Scripts/typescript/`. The product's modules
  get the page's jQuery: a second copy would replace it.
- **Documents.** The infragistics-excel, -word and -documents samples export with the `Infragistics.Web.Documents.*`
  packages (net7.0 assets; the patched SkiaSharp and System.Security.Cryptography.Pkcs are referenced directly
  because the packages ask for vulnerable versions). The PDF/XPS sample asks for the Meiryo font: the server
  needs it (it is not on Windows without the Japanese supplemental fonts, and the report then falls back to
  Microsoft Sans Serif, which has no Japanese glyphs). The packages measure text with SkiaSharp: the project
  references its Linux native libraries too, which need `libfontconfig1` on a Linux machine
  (IgniteUI/igniteui-jquery#77). The packages
  also depend on System.Drawing.Common, which .NET supports on Windows only; the samples do not call it.
- **Data service.** `/api/…` (`Controllers/DataController.cs`) is the Web API of the MVC 5 site with the same
  URLs and answers: `products` (and `products/{id}`), `employees`, `categories`, `invoices`, `customers`,
  `customers-with-orders`, `orders` (with PUT, POST and DELETE for grid/rest-editing) and `gridperformance`.
  The HTML samples load it from `https://www.igniteui.com/api/…` with JSONP: a GET with `callback=` is answered
  as `callback({ "d" : { "results": … }})`. A sample with `callback=?` in its URL sets no `responseDataType`, or
  `"jsonp"`: with `"json"`, jQuery still sends a JSONP request and igDataSource fails on the answer. The OData v3
  query options that igDataSource and igCombo send (`$filter`, `$orderby`, `$skip`, `$top`, `$select`,
  `$inlinecount=allpages`) are applied by
  `Application/Model/Util/ODataQuery.cs`; ASP.NET Core OData supports only OData v4, which has no
  `$inlinecount` or `substringof`. Differences from the old service: with `$filter`, `$inlinecount` counts the
  filtered records (it counted all of them); JSONP is served as `application/javascript`; the callback must be
  a JavaScript name; `invoices` are in order number order (the SQL view had no order); nested products of
  `categories` and orders of `customers` have all their fields (some were empty); `gridperformance` takes at
  most 20,000 rows and 20 columns; `tweets` is gone (it needed Twitter API keys, and no sample used it).

### Where the Northwind data comes from

The JSON files are a one-off export of the SQL Server databases the MVC 5 site attached through LocalDB or SQL
Express. Those databases (`App_Data/sampledata/{en,ja}/{sql10,sql11,sql13}/*.mdf` and `*.ldf`, 12 files,
51 MB) were deleted after the export; commit `96d315c70` on this branch, `59d3c951c` on `master` and the
`25.1` branch still have them. The export (2026-11-18) read `sql13/NORTHWND.MDF` (English) and
`sql13/NORTHWND-JA.mdf` (Japanese) and kept these tables and columns, without the binary `Picture` and `Photo`
columns and without `null` values; the app builds the Invoices view from them:

| Table | Columns | Rows (en / ja) |
|---|---|---|
| Categories | CategoryID, CategoryName, Description | 8 / 9 |
| Customers | CustomerID, CompanyName, ContactName, ContactTitle, Address, City, Region, PostalCode, Country, Phone, Fax | 91 / 91 |
| Employees | EmployeeID, LastName, FirstName, Title, TitleOfCourtesy, BirthDate, HireDate, Address, City, Region, PostalCode, Country, HomePhone, Extension, Notes, ReportsTo | 9 / 9 |
| Shippers | ShipperID, CompanyName, Phone | 3 / 3 |
| Suppliers | SupplierID, CompanyName, ContactName, Country | 29 / 29 |
| Products | ProductID, ProductName, SupplierID, CategoryID, QuantityPerUnit, UnitPrice, UnitsInStock, UnitsOnOrder, ReorderLevel, Discontinued | 77 / 77 |
| Orders | OrderID, CustomerID, EmployeeID, OrderDate, RequiredDate, ShippedDate, ShipVia, Freight, ShipName, ShipAddress, ShipCity, ShipRegion, ShipPostalCode, ShipCountry | 830 / 830 |
| OrderDetails | OrderID, ProductID, UnitPrice, Quantity, Discount (from `[Order Details]`) | 2155 / 2155 |

To repeat it: check out a commit that has the files, copy an `.mdf` and its `.ldf` somewhere outside the
repository (attaching upgrades the file), create a LocalDB instance (`sqllocaldb create export` and
`sqllocaldb start export`), and run this .NET 10 file-based program with `dotnet run export-northwind.cs --
<copy of the .mdf> <output .json>`; then `sqllocaldb delete export`.

<details>
<summary><code>export-northwind.cs</code></summary>

```csharp
#:package Microsoft.Data.SqlClient@6.1.2
#:property JsonSerializerIsReflectionEnabledByDefault=true
using System.Text.Encodings.Web;
using System.Text.Json;
using System.Text.Unicode;
using Microsoft.Data.SqlClient;

var mdf = Path.GetFullPath(args[0]);
var outFile = Path.GetFullPath(args[1]);
var instance = @"(localdb)\export";
var dbName = "nw_export_" + Path.GetFileNameWithoutExtension(mdf).Replace("-", "_");
var cs = $"Data Source={instance};AttachDbFilename={mdf};Initial Catalog={dbName};Integrated Security=True;TrustServerCertificate=True";

var tables = new (string Name, string Sql)[]
{
    ("Categories", "SELECT CategoryID, CategoryName, Description FROM Categories ORDER BY CategoryID"),
    ("Customers", "SELECT CustomerID, CompanyName, ContactName, ContactTitle, Address, City, Region, PostalCode, Country, Phone, Fax FROM Customers ORDER BY CustomerID"),
    ("Employees", "SELECT EmployeeID, LastName, FirstName, Title, TitleOfCourtesy, BirthDate, HireDate, Address, City, Region, PostalCode, Country, HomePhone, Extension, Notes, ReportsTo FROM Employees ORDER BY EmployeeID"),
    ("Shippers", "SELECT ShipperID, CompanyName, Phone FROM Shippers ORDER BY ShipperID"),
    ("Suppliers", "SELECT SupplierID, CompanyName, ContactName, Country FROM Suppliers ORDER BY SupplierID"),
    ("Products", "SELECT ProductID, ProductName, SupplierID, CategoryID, QuantityPerUnit, UnitPrice, UnitsInStock, UnitsOnOrder, ReorderLevel, Discontinued FROM Products ORDER BY ProductID"),
    ("Orders", "SELECT OrderID, CustomerID, EmployeeID, OrderDate, RequiredDate, ShippedDate, ShipVia, Freight, ShipName, ShipAddress, ShipCity, ShipRegion, ShipPostalCode, ShipCountry FROM Orders ORDER BY OrderID"),
    ("OrderDetails", "SELECT OrderID, ProductID, UnitPrice, Quantity, Discount FROM [Order Details] ORDER BY OrderID, ProductID"),
};

var result = new Dictionary<string, List<Dictionary<string, object?>>>();
using (var conn = new SqlConnection(cs))
{
    conn.Open();
    foreach (var (name, sql) in tables)
    {
        var rows = new List<Dictionary<string, object?>>();
        using var cmd = new SqlCommand(sql, conn);
        using var reader = cmd.ExecuteReader();
        while (reader.Read())
        {
            var row = new Dictionary<string, object?>();
            for (int i = 0; i < reader.FieldCount; i++)
            {
                object? v = reader.IsDBNull(i) ? null : reader.GetValue(i);
                if (v is DateTime d) v = d.ToString("yyyy-MM-dd'T'HH:mm:ss");
                if (v is string s) v = s.Trim();
                if (v is float f) v = (double)f;
                if (v != null) row[reader.GetName(i)] = v; // nulls are left out
            }
            rows.Add(row);
        }
        result[name] = rows;
        Console.WriteLine($"{name}: {rows.Count}");
    }
}
using (var master = new SqlConnection($"Data Source={instance};Initial Catalog=master;Integrated Security=True;TrustServerCertificate=True"))
{
    master.Open();
    SqlConnection.ClearAllPools();
    using var cmd = new SqlCommand($"ALTER DATABASE [{dbName}] SET SINGLE_USER WITH ROLLBACK IMMEDIATE; EXEC sp_detach_db '{dbName}'", master);
    cmd.ExecuteNonQuery();
}

// One table per line keeps the diffs reviewable.
var options = new JsonSerializerOptions { Encoder = JavaScriptEncoder.Create(UnicodeRanges.All) };
var lines = result.Keys.Select(k => $"  \"{k}\": " + JsonSerializer.Serialize(result[k], options));
File.WriteAllText(outFile, "{\n" + string.Join(",\n", lines) + "\n}\n");
```

</details>

## Configuration

`appsettings.json`, overridden per environment (`appsettings.Development.json`, `appsettings.Production.json`),
by environment variables (`SamplesBrowser__HelpDocUrl=…`) or on the command line (`--SamplesBrowser:HelpDocUrl=…`).
Never put credentials in these files.

| Section | What |
|---|---|
| `SamplesBrowser` | The former `<appSettings>`, same key names. `SamplesBrowser:Cultures:ja:*` overrides a key for Japanese pages. |
| `Localization` | `Culture`: the site's language, `en` (www.igniteui.com) or `ja` (jp.igniteui.com), set per deployment (`Localization__Culture=ja`). `Hosts` maps host names to a language for local testing only (`ja.localhost: ja` in `appsettings.Development.json`). |
| `IgChrome` | `Snapshot` (`production` / `staging`; default: `production` in the Production environment, `staging` otherwise), `Root`, `JapaneseFallbackToEnglish`. |

## The header and footer (ig-chrome)

The Infragistics header and footer come from the ig-chrome snapshot that the igniteui.com apps share,
`apps/shared/ig-chrome`. Its README says how the snapshot is kept current (IgniteUI/igniteui-jquery#75) and how to
update it by hand.

- **Finding the snapshot:** the app reads it from `ig-chrome` in its content root (a published app; the publish
  copies it there), or from `../../../shared/ig-chrome` when it runs from the source tree. `IgChrome:Root`
  overrides both.
- **Startup check:** the app checks the snapshot at startup and does not start with a missing or invalid one.
- **Assets:** it serves the snapshot's CSS, JS and images under `/_ig-chrome/{build}/`. Nothing is loaded from
  the marketing site at runtime except Google Fonts.
- **Which snapshot:** `production` in the Production environment and `staging` otherwise (`IgChrome:Snapshot`).
- **Japanese:** Japanese pages use `production-ja` once it exists, and the English one until then
  (`IgChrome:JapaneseFallbackToEnglish`).

## Adding a sample

1. Add the HTML file under `HtmlSamples/{control}/`, for example `HtmlSamples/grid/data-binding.html`.
   Reference the product files relatively, as the other samples do (`../../igniteui/js/infragistics.core.js`,
   `../../js/jquery.min.js`, `../../data-files/…`).
2. Add its metadata, `App_Data/metadata/{control}/data-binding.xml`:

    ```xml
    <?xml version="1.0" encoding="utf-8" ?>
    <Sample>
      <LocalizedContent Language="en">
        <Title>Data Binding</Title>
        <Description></Description>
      </LocalizedContent>
      <LocalizedContent Language="ja">
        <Title>データ バインディング</Title>
        <Description></Description>
      </LocalizedContent>
      <ServerRuntime>File</ServerRuntime>
      <Status>New</Status>
    </Sample>
    ```

3. List it in the control's `component.xml`, in the `<TOC>` of its sample group:
   `<Sample>data-binding</Sample>`.

`<ServerRuntime>` tells the app how to run the sample: `File` for an HTML sample, `ASPNETMVC` for a sample
with a controller action and a view (`Controllers/{Control}Controller.cs`, `[ActionName("data-binding")]`,
`Views/{Control}/data-binding.cshtml`).

An HTML sample gets the code viewer's "Show In JsFiddle" button. If it cannot run in jsFiddle, exclude it in its
metadata, before `<ServerRuntime>`, and say why:

```xml
<JsFiddle Exclude="true" Reason="history.js changes the page's URL, which jsFiddle's result frame does not allow." />
```

A sample cannot run there when it needs the page's own server through a relative URL (igUpload's upload URL, the
SignalR hub, SystemJS module paths) or when jsFiddle's frame or layout breaks it. A test checks that every exclusion
has a reason. Samples that fail the same way on the site, such as those of an unreachable remote service, are not
excluded.

### Localized strings

Strings shared by a control's samples are in its `component.xml`, per language:

```xml
<SampleStrings>
  <LocalizedSampleString Key="lbl_Name" Value="First Name"/>
</SampleStrings>
```

and the samples use them as `$$(lbl_Name)`. The keys must be unique. Strings of the models (`Models/`) are in
`App_Data/metadata/models.xml` and those of the shared scripts (`js/`) in `js.xml`.

The MVC 5 build wrote these strings into the source files of each language (BuildHelper). Now the app replaces them
when it serves them (`Shared/Util/SampleStrings.cs`, `Application/SampleText.cs`):

- the sample page: the running sample and every tab of the code viewer, with the strings of the control whose files
  the sample shows and those of `models.xml`, which win where both have a key;
- the text answers of the samples' controllers under `/aspnet` (JSON, views) and of igUpload, the same way;
- the files of `js/`, with `js.xml`;
- a sample's own scripts, `HtmlSamples/{control}/*.js` (the modules of the SystemJS samples), with the strings of the
  control and those of `models.xml`, as in the sample page;
- text a controller writes into a file (the Excel, Word and PDF exports) does not pass through the app afterwards,
  so those controllers call `Localize("$$(key)")` (`using static IgniteUI.SamplesBrowser.Application.SampleText`).

## Publishing

```sh
cd apps/samples-browser/IgniteUI.SamplesBrowser/IgniteUI.SamplesBrowser
npm ci
dotnet publish -c Release -o <folder>
```

The folder (about 250 MB) is self-contained apart from the ASP.NET Core 10 runtime: the app, the sample sources
and metadata, the compiled TypeScript samples, the ig-chrome snapshot, and the client packages it serves from
`node_modules` (the product's `en` and `ja` files, the dock manager, the AngularJS directives, the SignalR client,
SystemJS with its CSS plugin and TypeScript 1.8), so the server needs no npm. Run it from that folder, one process
per language:

```sh
ASPNETCORE_ENVIRONMENT=Production Localization__Culture=en ASPNETCORE_URLS=http://localhost:5000 ./Infragistics.IgniteUI.SamplesBrowser
ASPNETCORE_ENVIRONMENT=Production Localization__Culture=ja ASPNETCORE_URLS=http://localhost:5001 ./Infragistics.IgniteUI.SamplesBrowser
```

Production uses the `production` ig-chrome snapshot and `appsettings.Production.json` (`/` redirects to the
product page). For the server:

- **Behind a reverse proxy** (TLS ending there, as with the nginx in front of www.igniteui.com): pass WebSocket
  upgrades through for `/realtimedata`, and set `ASPNETCORE_FORWARDEDHEADERS_ENABLED=true` only if the app can be
  reached through the proxy alone, so that the URLs the app builds from the request (image links of the data
  service, links in the code viewer) use the original scheme.
- **The server must reach its own public URL:** an ASP.NET sample page is built by requesting
  `/aspnet/{controller}/{action}` from the URL of the incoming request, as the MVC 5 site did.
- **One instance per language**, or sticky sessions: a visitor's edits are kept in that process's memory, as
  the MVC 5 site kept them in its in-process session.
- **Windows**, as before: the Documents packages depend on System.Drawing.Common, and the PDF sample's Japanese
  text needs the Meiryo font.
- **Writable upload folder:** `SamplesBrowser:FileUploadPath` (a temporary folder by default).
- The build needs the licensed npm and NuGet feeds (see "Running it"); the server does not.

Checked: the published folder, run as above in Production on Windows, answers 200 for all 516 catalog entries in
both languages, and the browser checks of the data service, real-time, Documents, search and server-side samples
pass against it.

## Tests

```sh
cd apps/samples-browser/IgniteUI.SamplesBrowser
dotnet test Infragistics.IgniteUI.SamplesBrowser.slnx
```

`IgniteUI.SamplesBrowser.Tests` has unit tests of the app's own code (the OData query options of the data
service) and tests of the running app in memory (`WebApplicationFactory`, English and Japanese): the data service
(JSON, JSONP, errors, per-visitor REST changes), search, sample pages, 404s and redirects, the samples'
`$$(key)` strings (code viewer, `js/`, the samples' own scripts, controller answers, the Excel export), the scripts of
the SystemJS samples and the jsFiddle page (its fields, URLs, Japanese resources and exclusions). Whether the fiddles
run is checked by hand on jsFiddle; a fiddle made from a local site loads the data and the site's files from the
public site. Pages of ASP.NET samples are not
covered there: the app requests them from itself over HTTP, which needs a real server.
A test of what only a real server checks runs the app on Kestrel instead (`UseKestrel(0)` and `StartServer()` on the
factory, on a free local port): Kestrel refuses a write to an answer without a body, such as the 304 for a script
the browser already has, and the in-memory server does not. `SamplesBrowserFactory.Errors` holds the errors the app
logged, for a request that fails in the server after its answer has started.
`WrapperTests` checks the samples' server side through the wrapper source, the fixes of IgniteUI/igniteui-jquery#57 (see
"Known issues in the
ASP.NET Core wrappers"); it is left out of a build against the published package. The wrapper's own tests are in
`packages/mvc/Infragistics.Web.AspNetCore/test`.
`Infragistics.IgniteUI.SamplesBrowser.Shared.UnitTests` tests the Shared library. The MVC 5 test projects'
tests had been commented out except four, which are kept; the rest were removed with their System.Web mocks.

On Linux, the Excel export test needs `libfontconfig1` (see "Documents" above).

**CI.** `.github/workflows/samples-browser-ci.yml` runs `npm ci`, builds the solution and runs these tests on an
Ubuntu runner for every pull request that changes `apps/samples-browser`, `apps/shared` or `packages/mvc`, and
on `master`. It signs in to the licensed feeds with the organization's secrets `PACKAGES_INFRAGISTICS_COM_NPM_TOKEN`
and `PACKAGES_INFRAGISTICS_COM_NUGET_API_KEY` (the key is the password of the user `api`).

## Not ported

Nothing that was kept: all 516 catalog entries answer 200 in English and Japanese. The pivot samples that use the
XMLA data source get no data because `sampledata.infragistics.com/olap/msmdpump.dll` does not answer (the same on
www.igniteui.com). Files that no page used (MVC 5 helpers that only System.Web could run, and views no action
rendered, two of which answered 500 on www.igniteui.com) were removed rather than ported.

## Dropped

Decided for IgniteUI/igniteui-jquery#54, with the code, settings and pages that only served them:

- **The local-install zip** (LocalInstallController and the `IsLocalInstall` mode of the source processing) and
  its launcher, `Infragistics4.Guidance.Web.Start`.
- **BuildHelper and the jsFiddle GitHub repository:** the console tool that localized, copied and zipped the
  samples for the jsFiddle GitHub repository. Its localization step, which the site's build ran too, is done by the
  app (see "Localized strings"). The code viewer's "Show In JsFiddle" button is back (IgniteUI/igniteui-jquery#78),
  without the repository:
  the app posts the sample to jsFiddle (see "How it works").
- **The ADOMD pivot grid sample** (`pivot-grid/remote-adomd-provider`, which needed AdomdClient.dll); its URL
  redirects to `pivot-grid/remote-xmla-provider`.
- **`IgniteUI.Help`**, the old help site project.
- **Solr and the Indexer**, replaced by the in-memory search (see "How it works").
- **The `tweets` data service endpoint**, which needed Twitter API keys and was used by no sample.
- **`Build/`**, the MVC 5 site's TFS build (TFSBuild.proj, with the Solr collection URLs and the Indexer, BuildHelper
  and zip steps), its Web.config transforms and its Octopus deployment scripts and nuspecs. They built and
  deployed projects that are gone; the publish of this app replaces them.

### Known issues in the ASP.NET Core wrappers

Found while porting (Infragistics.Web.AspNetCore 9.25.1.4) and logged under IgniteUI/igniteui-jquery#57, each with a
reproduction in this
app, and fixed in the wrapper source of `packages/mvc`, which the app builds by default. The published package still
has them: a build with `-p:IgniteUIWrapperSource=package` defines `IGNITEUI_WRAPPER_PACKAGE`, which keeps the app's
workarounds below for that build and leaves out the tests of the fixes (`WrapperTests`, see "Tests"); the other
defects show again there. The ones that show in this app:

- IgniteUI/igniteui-jquery#58: `[TreeGridDataSourceAction]` threw on every request, so the tree grid samples with remote
  data (remote
  features, load on demand, updating, KnockoutJS) got no data.
- IgniteUI/igniteui-jquery#59: `category-chart/aspnet-mvc-helper` showed the text
  `Microsoft.AspNetCore.Mvc.Rendering.TagBuilder`
  instead of the chart.
- IgniteUI/igniteui-jquery#60: `tree/aspnet-mvc-load-on-demand` expanded to blank nodes.
- IgniteUI/igniteui-jquery#61: the upload middleware wrote its answer as UTF-16, so igUpload missed the server's errors
  and messages (a refused
  upload of `file-upload/upload-progress-manager` looked uploaded).
- IgniteUI/igniteui-jquery#62: the upload middleware did synchronous I/O, which Kestrel refuses. For the package,
  `Program.cs` buffers the
  middleware's answers and re-encodes them as UTF-8 (IgniteUI/igniteui-jquery#61, IgniteUI/igniteui-jquery#62).
- IgniteUI/igniteui-jquery#63: the upload status handler answered every request with `key` and `command` parameters,
  whatever its path, and
  then called the next middleware. For the package, `Program.cs` gives it a branch for `IGUploadStatusHandler.ashx` in
  any folder (igUpload's default progress URL is relative to the page, as on `grid/customize-updating`) and ends the
  branch there.
- IgniteUI/igniteui-jquery#65: `GridModel.GetData()` ignored remote paging, sorting and filtering without a word unless
  the model was created
  with `new GridModel(HttpContext)`; it now throws instead, and `GetData(HttpContext)` is public. The controllers here
  create their models with the request.
- IgniteUI/igniteui-jquery#68: the TileManager wrapper had no `SplitterOptions`, so `tile-manager/aspnet-mvc-helper`
  could not make its
  splitter collapsible. For the package, `Application/PublishedWrapperPackage.cs` accepts the view's options and
  leaves the default splitter.
