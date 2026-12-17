using System;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Text.Encodings.Web;
using System.Text.Unicode;
using System.Threading.Tasks;
using Infragistics.IgniteUI.IgChrome;
using Infragistics.ThemeExporter.Application;
using Infragistics.ThemeExporter.Application.Themes;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.DataProtection;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Localization;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.FileProviders;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Options;
using Microsoft.Extensions.WebEncoders;

// The theme exporter (the Bootstrap theme generator, igniteui.com/bootstrap-theme-generator). See ../README.md.
WebApplicationBuilder builder = WebApplication.CreateBuilder(args);
IConfiguration configuration = builder.Configuration;

// The site's language is a deployment setting, Localization:Culture ("en" or "ja"), as in the samples browser.
// Localization:Hosts (appsettings.Development.json) maps host names such as ja.localhost to the other language.
var supportedCultures = new[] { new CultureInfo("en"), new CultureInfo("ja") };
string siteCulture = configuration["Localization:Culture"] ?? "en";
if (!supportedCultures.Any(c => c.Name == siteCulture))
    throw new InvalidOperationException($"Localization:Culture is '{siteCulture}'; use 'en' or 'ja'.");
var cultureByHost = configuration.GetSection("Localization:Hosts").Get<Dictionary<string, string>>() ?? new Dictionary<string, string>();
builder.Services.Configure<RequestLocalizationOptions>(options =>
{
    options.DefaultRequestCulture = new RequestCulture(siteCulture);
    options.SupportedCultures = supportedCultures;
    options.SupportedUICultures = supportedCultures;
    options.RequestCultureProviders = new List<IRequestCultureProvider>();
    if (cultureByHost.Count > 0)
        options.RequestCultureProviders.Add(new HostRequestCultureProvider(cultureByHost));
});

builder.Services.Configure<ThemeExporterOptions>(configuration.GetSection(ThemeExporterOptions.SectionName));
builder.Services.Configure<IgChromeOptions>(configuration.GetSection(IgChromeOptions.SectionName));
builder.Services.AddSingleton<SiteSettings>();
builder.Services.AddSingleton<IgChromeService>();
// The compiled themes, about 140 KB each: at most 64 MB of them.
builder.Services.AddMemoryCache(options => options.SizeLimit = 64L * 1024 * 1024);
builder.Services.AddSingleton<ProductThemes>();
builder.Services.AddSingleton<ThemeCompiler>();
builder.Services.AddSingleton<ThemePackager>();

// The keys that protect the antiforgery tokens of the forms. Instances behind one load balancer must share them:
// ThemeExporter:DataProtectionKeysPath on a shared volume. Without it each instance has its own, and a form posted to
// another instance than the one that served it is refused.
string keysPath = configuration[ThemeExporterOptions.SectionName + ":" + nameof(ThemeExporterOptions.DataProtectionKeysPath)];
if (!string.IsNullOrWhiteSpace(keysPath))
{
    builder.Services.AddDataProtection()
        .SetApplicationName("igniteui-theme-exporter")
        .PersistKeysToFileSystem(new DirectoryInfo(keysPath));
}

builder.Services.AddControllersWithViews();
// Japanese text as it is, not as character references, as in the samples browser.
builder.Services.Configure<WebEncoderOptions>(options => options.TextEncoderSettings = new TextEncoderSettings(UnicodeRanges.All));

WebApplication app = builder.Build();
ThemeExporterOptions settings = app.Services.GetRequiredService<IOptions<ThemeExporterOptions>>().Value;
ProductThemes themes = app.Services.GetRequiredService<ProductThemes>();
if (!themes.Exists)
    throw new InvalidOperationException($"The product files are missing at {themes.Root}: run npm ci in {app.Environment.ContentRootPath} (see ../README.md).");

if (!app.Environment.IsDevelopment())
    app.UseExceptionHandler("/theme/error");

// Served under /bootstrap-theme-generator on igniteui.com.
if (!string.IsNullOrEmpty(settings.PathBase))
    app.UsePathBase(settings.PathBase);

app.UseRequestLocalization();

// The pages must not be framed by other sites (the preview frames its own).
app.Use((context, next) =>
{
    context.Response.Headers["X-Frame-Options"] = "SAMEORIGIN";
    context.Response.Headers["Content-Security-Policy"] = "frame-ancestors 'self'";
    context.Response.Headers["X-Content-Type-Options"] = "nosniff";
    return next(context);
});

// ASP.NET Core sends every page with an antiforgery token as "no-cache, no-store". With "no-store", Back from the preview
// loses the visitor's variables: Firefox doesn't restore the fields, and browsers ask to resubmit the form when the
// customize page was the response to a post. "private" still keeps the token out of shared caches. The header is set when
// the token is made, so it can only be changed as the response starts.
app.Use((context, next) =>
{
    context.Response.OnStarting(() =>
    {
        IHeaderDictionary headers = context.Response.Headers;
        if (context.Response.StatusCode == StatusCodes.Status200OK && headers.CacheControl.ToString().Contains("no-store", StringComparison.OrdinalIgnoreCase))
            headers.CacheControl = "private, no-cache";
        return Task.CompletedTask;
    });
    return next(context);
});

app.UseStaticFiles();
app.UseIgChromeAssets(app.Services.GetRequiredService<IgChromeService>());

// The product's client files (igniteui/js, igniteui/css) from the npm package, in the request's language.
var englishFiles = new StaticFileOptions { RequestPath = "/igniteui", FileProvider = new PhysicalFileProvider(themes.ClientFiles("en")) };
var japaneseFiles = new StaticFileOptions { RequestPath = "/igniteui", FileProvider = new PhysicalFileProvider(themes.ClientFiles("ja")) };
app.UseWhen(_ => CultureInfo.CurrentUICulture.TwoLetterISOLanguageName == "ja", japanese => japanese.UseStaticFiles(japaneseFiles));
app.UseStaticFiles(englishFiles);

// Local runs: the samples browser's scripts and styles from this repository (appsettings.Development.json).
if (!string.IsNullOrWhiteSpace(settings.SamplesBrowserAssets))
    app.MapSamplesBrowserAssets(Path.GetFullPath(Path.Combine(app.Environment.ContentRootPath, settings.SamplesBrowserAssets)));

app.UseRouting();
app.MapControllers();

// The checks the app depends on, at startup: the chrome snapshot (IgChromeService throws when it is missing).
app.Services.GetRequiredService<IgChromeService>();

await app.RunAsync();

/// <summary>The entry point, for WebApplicationFactory in the tests.</summary>
public partial class Program
{
}
