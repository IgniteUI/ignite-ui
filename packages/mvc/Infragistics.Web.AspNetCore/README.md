# Infragistics.Web.AspNetCore

The ASP.NET Core wrappers of Ignite UI for jQuery: the HTML helpers and tag helpers that render the controls'
markup and initialization scripts, the models of the grids, the tree and the charts with their server-side data
operations, and the igUpload middleware. They ship as the NuGet packages `Infragistics.Web.AspNetCore` and
`Infragistics.Web.AspNetCore.JP`.

Some sources live outside this folder and are included by relative path: the upload middleware from
`../ignite-ui-mvc-lob/FileUpload.Dnx` and the generated chart models from `../ignite-ui-mvc-dv/Infragistics.Web.Mvc.Dnx`.

## Client files

The package holds the server side only. It does not depend on the `IgniteUI` NuGet package of the client files
(IgniteUI/igniteui-jquery#69): projects of its target frameworks (.NET 5 and later) do not get a package's `content/`
files, and that package
brought old jQuery packages with known vulnerabilities. An application gets the controls' JavaScript and CSS from:

- npm: `@infragistics/ignite-ui-full` (licensed, from the private feed `packages.infragistics.com`; English files in
  `en`, Japanese in `ja`) or `@infragistics/ignite-ui-trial`. The samples browser serves them from `node_modules`
  ("How it works" in `apps/samples-browser/README.md`);
- the Infragistics CDN, for example `https://cdn-na.infragistics.com/igniteui/2025.1/latest/js/infragistics.core.js`.

## Building

```sh
dotnet build src/Infragistics.Web.AspNetCore
```

builds every target framework, net5.0 through net10.0. The samples browser (`apps/samples-browser`) builds the
wrapper from this source too, for net10.0 only.

`dotnet pack src/Infragistics.Web.AspNetCore -c Release` packs it with `src/Infragistics.Web.AspNetCore/Infragistics.Web.AspNetCore.nuspec`.
The version of the assemblies and the package is `VersionPrefix` in the project file; a release build passes the
real one with `-p:Version=…`. The English IntelliSense XML is the compiler's documentation file, so public members need
XML comments; the Japanese one comes from `../ignite-ui-api/MVC/JP/AspNetCore`.

## Tests

```sh
dotnet test test/Infragistics.Web.AspNetCore.Tests
```

`test/Infragistics.Web.AspNetCore.Tests` (xUnit v3, net10.0, IgniteUI/igniteui-jquery#18) runs the wrapper's net10.0
build: the markup
and scripts the helpers render, the data the models and action filters answer with, and the upload middleware, on
in-memory data and an in-memory server (`TestServer`). It runs through VSTest, as the samples browser's tests do;
xUnit v3 4.x needs Microsoft.Testing.Platform instead. `mvc-ci.yml` runs these tests.

The samples browser's tests (`apps/samples-browser`) check some of the same behaviour end to end, in the app.
