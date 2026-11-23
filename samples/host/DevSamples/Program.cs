using IgniteUI.DevSamples.Hosting;
using Newtonsoft.Json.Serialization;

// The dev samples host. See samples/README.md.
//
//   /                  the navigation (wwwroot)
//   /samples/…         the pages in samples/, as they are on disk
//   /ig/js, /ig/css    the product from its sources: open source, licensed, xplatform (ProductFiles)
//   /lib/…             jQuery, jQuery UI and other libraries from packages/igniteui/node_modules (LibraryFiles)
//   /api/world/…       remote data for the samples that page, sort and filter on the server (WorldApi)
//   /aspnetcore/…      the ASP.NET Core wrapper samples (Controllers, Views)

var builder = WebApplication.CreateBuilder(args);

builder.Services.Configure<DevSamplesOptions>(builder.Configuration.GetSection(DevSamplesOptions.Section));
builder.Services.AddSingleton<ProductSources>();
builder.Services.AddSingleton<BundleManifest>();
builder.Services.AddSingleton<SampleCatalog>();
builder.Services
    .AddControllersWithViews()
    // .NET property names in JSON, as the MVC 5 wrapper wrote them; the wrapper's remote data answers rely on it.
    .AddNewtonsoftJson(options => options.SerializerSettings.ContractResolver = new DefaultContractResolver());

var app = builder.Build();

var sources = app.Services.GetRequiredService<ProductSources>();
foreach (var layer in sources.Layers.Where(layer => !layer.Exists))
{
    app.Logger.LogWarning("The {Layer} sources are missing ({Path}). {Hint}", layer.Name, layer.Path, layer.Hint);
}

app.Use(HostSettings.Apply);
app.UseDefaultFiles();
app.UseStaticFiles();
app.MapProductFiles(sources, app.Services.GetRequiredService<BundleManifest>());
app.MapLibraryFiles(sources, app.Logger);
app.MapSampleFiles(sources);

app.MapGet("/_host/catalog", (HttpContext context, SampleCatalog catalog) =>
{
    var settings = HostSettings.Get(context);
    return Results.Json(new
    {
        categories = catalog.Build(),
        settings = new
        {
            settings.JQuery,
            settings.Locale,
            settings.Theme,
            JQueryLines = HostSettings.JQueryLines.Keys,
            HostSettings.Locales,
            HostSettings.Themes,
        },
        sources = sources.Layers,
    });
});

app.MapWorldApi(sources);

// The toolbar's settings: HostSettings.Apply has stored the query string's jquery, locale and theme as cookies.
app.MapGet("/_host/settings", () => Results.NoContent());

app.MapControllerRoute("aspnetcore", "aspnetcore/{controller}/{action=Index}/{id?}");

app.Run();

/// <summary>The entry point, public for the tests' WebApplicationFactory.</summary>
public partial class Program;
