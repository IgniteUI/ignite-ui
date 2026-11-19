# Infragistics.Web.AspNetCore

The ASP.NET Core wrappers of Ignite UI for jQuery: the HTML helpers and tag helpers that render the controls'
markup and initialization scripts, the models of the grids, the tree and the charts with their server-side data
operations, and the igUpload middleware. They ship as the NuGet packages `Infragistics.Web.AspNetCore` and
`Infragistics.Web.AspNetCore.JP`.

Some sources are shared with other projects and are included by relative path: the upload middleware from
`../ignite-ui-mvc-lob/FileUpload.Dnx` and the generated chart models from `../ignite-ui-mvc-dv/Infragistics.Web.Mvc.Dnx`.

## Building

```sh
dotnet build src/Infragistics.Web.AspNetCore
```

builds every target framework, net5.0 through net10.0. The samples browser (`apps/samples-browser`) builds the
wrapper from this source too, for net10.0 only.

## Tests

```sh
dotnet test test/Infragistics.Web.AspNetCore.Tests
```

`test/Infragistics.Web.AspNetCore.Tests` (xUnit v3, net10.0, #18) runs the wrapper's net10.0 build: the markup
and scripts the helpers render, the data the models and action filters answer with, and the upload middleware, on
in-memory data and an in-memory server (`TestServer`). It runs through VSTest, as the samples browser's tests do;
xUnit v3 4.x needs Microsoft.Testing.Platform instead. No workflow runs these tests yet (#16).

The samples browser's tests (`apps/samples-browser`) check some of the same behaviour end to end, in the app.
