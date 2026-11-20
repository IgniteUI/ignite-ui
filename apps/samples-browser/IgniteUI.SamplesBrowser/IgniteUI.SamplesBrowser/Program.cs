using System;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Text;
using System.Text.Encodings.Web;
using System.Text.Unicode;
using System.Threading.Tasks;
using IgniteUI.SamplesBrowser;
using IgniteUI.SamplesBrowser.Application;
using IgniteUI.SamplesBrowser.Application.Data;
using IgniteUI.SamplesBrowser.Application.IgChrome;
using IgniteUI.SamplesBrowser.Application.Model;
using IgniteUI.SamplesBrowser.Hubs;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.Web.Mvc;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Http.Features;
using Microsoft.AspNetCore.Localization;
using Microsoft.AspNetCore.Rewrite;
using Microsoft.AspNetCore.StaticFiles;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.FileProviders;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.WebEncoders;
using Newtonsoft.Json.Serialization;

// The samples browser. Replaces Global.asax and App_Start/RouteConfig, FilterConfig and WebApiConfig of the
// ASP.NET MVC 5 application.

var builder = WebApplication.CreateBuilder(args);
IWebHostEnvironment environment = builder.Environment;
IConfiguration configuration = builder.Configuration;

// --- Services --------------------------------------------------------------------------------------------

builder.Services.AddHttpContextAccessor();
builder.Services.AddMemoryCache();
builder.Services.AddDistributedMemoryCache();
builder.Services.AddSession(options =>
{
    options.Cookie.Name = ".SamplesBrowser.Session";
    options.Cookie.HttpOnly = true;
    options.Cookie.IsEssential = true;
    options.IdleTimeout = SamplesBrowserContext.SessionIdleTimeout;
});

builder.Services
    .AddControllersWithViews()
    // MVC 5's JSON keeps .NET property names; the samples' client code expects them (Records, TotalRecordsCount, OrderID, …).
    .AddNewtonsoftJson(options => options.SerializerSettings.ContractResolver = new DefaultContractResolver());

// grid/binding-real-time-data's hub (/realtimedata). .NET property names, as the sample's script reads them.
builder.Services.AddSignalR().AddJsonProtocol(options => options.PayloadSerializerOptions.PropertyNamingPolicy = null);
builder.Services.AddSingleton<RealTimeDataFeeds>();

// The data service (/api, DataController) compresses its JSON and JSONP answers; it serves only public sample data.
builder.Services.AddResponseCompression(options =>
{
    options.EnableForHttps = true;
    options.MimeTypes = new[] { "application/json", "application/javascript" };
});

// Razor would write Japanese text as &#x…; entities; the old site wrote the characters.
builder.Services.Configure<WebEncoderOptions>(options => options.TextEncoderSettings = new TextEncoderSettings(UnicodeRanges.All));

// The catalog: settings, resource strings, paths and URLs. Request-dependent values are read per call.
builder.Services.AddSingleton<Config>();
builder.Services.AddSingleton<IConfig>(services => services.GetRequiredService<Config>());
builder.Services.AddSingleton<ResourceStrings>();
builder.Services.AddSingleton<IResourceStrings>(services => services.GetRequiredService<ResourceStrings>());
builder.Services.AddSingleton<FileSystemHelper>();
builder.Services.AddSingleton<IFileSystem>(services => services.GetRequiredService<FileSystemHelper>());
builder.Services.AddSingleton<AppUrlHelper>();

// The Infragistics header and footer.
builder.Services.Configure<IgChromeOptions>(configuration.GetSection(IgChromeOptions.SectionName));
builder.Services.AddSingleton<IgChromeService>();

// igUpload: files go to a temporary folder outside the source tree.
string uploadPath = configuration["SamplesBrowser:FileUploadPath"];
uploadPath = string.IsNullOrEmpty(uploadPath)
    ? Path.Combine(Path.GetTempPath(), "igniteui-samples-browser", "uploads")
    : Path.GetFullPath(Path.Combine(environment.ContentRootPath, uploadPath));
Directory.CreateDirectory(uploadPath);
builder.Services.Configure<UploadAppSettings>(settings =>
{
    settings.FileUploadPath = uploadPath;
    settings.maxFileSizeLimit = configuration["SamplesBrowser:MaxFileSizeLimit"] ?? "1048576";
});

// The site's language is a deployment setting, Localization:Culture ("en" or "ja"): English and Japanese are two
// deployments of the same build, as the MVC 5 site was (it set <globalization> per deployment). For local testing,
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

var app = builder.Build();

SamplesBrowserContext.HttpContextAccessor = app.Services.GetRequiredService<IHttpContextAccessor>();
NorthwindContext.DataDirectory = Path.Combine(environment.ContentRootPath, "App_Data", "northwind");
// igUpload's server events (App_Start/UploadConfig.cs).
UploadConfig.RegisterHandlers();

// --- Pipeline --------------------------------------------------------------------------------------------

if (!environment.IsDevelopment())
{
    app.UseExceptionHandler("/Error/500");
}
app.UseStatusCodePagesWithReExecute("/Error/{0}");

// The IIS rewrite rule RemoveTrailingSlashRule, for GET and HEAD only: a browser follows a 301 with a GET, which
// lost the body of igDataSource's REST requests (it POSTs new records to "/api/orders/").
app.UseWhen(context => HttpMethods.IsGet(context.Request.Method) || HttpMethods.IsHead(context.Request.Method),
    get => get.UseRewriter(new RewriteOptions().AddRedirect("^(.+)/$", "$1", StatusCodes.Status301MovedPermanently)));

// The data service's answers can be large (the grid performance sample's 20,000 rows); the Web API compressed them.
app.UseWhen(context => context.Request.Path.StartsWithSegments("/api"), api => api.UseResponseCompression());

app.UseRequestLocalization();

// Application_BeginRequest: samples and the help site load data from here cross-origin.
app.Use((context, next) =>
{
    context.Response.Headers.AccessControlAllowOrigin = "*";
    return next(context);
});

// The header and footer's CSS, JS and images.
app.UseIgChromeAssets(app.Services.GetRequiredService<IgChromeService>());

// The product's client files (igniteui/js, igniteui/css) from the npm package, in the request's language.
string clientFiles = Path.GetFullPath(Path.Combine(environment.ContentRootPath,
    configuration["SamplesBrowser:IgniteUIClientFiles"] ?? "node_modules/@infragistics/ignite-ui-full"));
string nodeModules = Path.Combine(environment.ContentRootPath, "node_modules");
var contentTypes = new FileExtensionContentTypeProvider();
foreach (string extension in new[] { ".shp", ".dbf", ".itf" })
    contentTypes.Mappings[extension] = "application/octet-stream";
contentTypes.Mappings[".m4v"] = "video/m4v";

void ServeFolder(IApplicationBuilder pipeline, string requestPath, string directory)
{
    if (!Directory.Exists(directory))
    {
        app.Logger.LogWarning("Not serving {RequestPath}: {Directory} does not exist. Run npm install in {ContentRoot}?", requestPath, directory, environment.ContentRootPath);
        return;
    }
    pipeline.UseStaticFiles(new StaticFileOptions
    {
        RequestPath = requestPath,
        FileProvider = new PhysicalFileProvider(directory),
        ContentTypeProvider = contentTypes,
    });
}

// Before /igniteui: the dock manager and the AngularJS directives used to be copied into the same folder.
ServeFolder(app, "/igniteui/dockmanager", Path.Combine(nodeModules, "@infragistics", "igniteui-dockmanager"));
ServeFolder(app, "/igniteui/js/extensions", Path.Combine(nodeModules, "igniteui-angularjs"));
// The ASP.NET Core SignalR client of grid/binding-real-time-data (was Scripts/jquery.signalR-1.1.4.min.js).
ServeFolder(app, "/Scripts/signalr", Path.Combine(nodeModules, "@microsoft", "signalr", "dist", "browser"));
app.UseWhen(context => CultureInfo.CurrentUICulture.TwoLetterISOLanguageName == "ja",
    ja => ServeFolder(ja, "/igniteui", Path.Combine(clientFiles, "ja")));
ServeFolder(app, "/igniteui", Path.Combine(clientFiles, "en"));

// The $$(key) strings of the shared scripts (js.xml), which the MVC 5 build wrote into the files (SampleText).
app.UseWhen(context => context.Request.Path.StartsWithSegments("/js"), js => js.UseSampleText(SampleText.ForSharedScripts));

// The site's own static files. Only these folders are public (App_Data, Views, Controllers, … are not).
foreach (string folder in new[] { "css", "js", "images", "HtmlSamples", "data-files", "data-files-ja", "AngularSamples", "ReactSamples", "TypeScriptSamples", "Scripts" })
{
    ServeFolder(app, "/" + folder, Path.Combine(environment.ContentRootPath, folder));
}

app.UseSession();

// igUpload's server side (the IGUploadModule HTTP module and IGUploadStatusHandler.ashx of the MVC 5 site).
app.UseWhen(context => context.Request.Path.Value.Contains("ig_fua34sf345sdf13sdf3454erdsf2345asd3425df5235d54df345"), upload =>
{
    // The file-upload samples' messages (FileUploadController's $$(file_exists)).
    upload.UseSampleText(context => SampleText.ForControl(context, "file-upload"));
#if IGNITEUI_WRAPPER_PACKAGE
    // Workarounds for two defects of the published package's UploadModuleMiddleware, fixed in packages/mvc:
    //  - it writes its XML answer as UTF-16 bytes, which igUpload cannot read, so server-side errors and messages (file
    //    too large, upload cancelled by a server event) never reached the page (#61);
    //  - it flushes the response synchronously, which Kestrel refuses (#62).
    // The answer is buffered (so the flush goes to memory) and re-encoded as UTF-8, as the MVC 5 module wrote it.
    upload.Use(async (context, next) =>
    {
        Stream original = context.Response.Body;
        using var buffer = new MemoryStream();
        context.Response.Body = buffer;
        try
        {
            await next(context);
        }
        finally
        {
            context.Response.Body = original;
        }
        byte[] answer = buffer.ToArray();
        if (answer.Length >= 2 && answer[0] == (byte)'<' && answer[1] == 0)
        {
            answer = Encoding.UTF8.GetBytes(Encoding.Unicode.GetString(answer));
            context.Response.ContentType = "text/xml; charset=utf-8";
        }
        await original.WriteAsync(answer);
    });
#endif
    upload.UseUploadModuleMiddleware();
});
// igUpload's status requests: IGUploadStatusHandler.ashx in any folder, as the MVC 5 site's handler mapping, because
// igUpload's default progress URL is relative to the page (grid/customize-updating asks /grid/IGUploadStatusHandler.ashx).
static bool IsUploadStatusRequest(HttpContext context) =>
    context.Request.Path.Value?.EndsWith("/IGUploadStatusHandler.ashx", StringComparison.OrdinalIgnoreCase) == true;
#if IGNITEUI_WRAPPER_PACKAGE
app.MapWhen(IsUploadStatusRequest, status =>
{
    status.UseSampleText(context => SampleText.ForControl(context, "file-upload"));
    status.UseUploadHandlerMiddleware();
    // The published package's handler answers any request with key/command parameters and then calls the next
    // middleware (#63, fixed in packages/mvc): give it a branch of its own and end the branch there.
    status.Run(context => Task.CompletedTask);
});
#else
// The status answers carry the samples' messages too.
app.UseWhen(IsUploadStatusRequest, status => status.UseSampleText(context => SampleText.ForControl(context, "file-upload")));
app.UseUploadHandlerMiddleware();
#endif

// The $$(key) strings in the text answers of the samples' controllers (JSON, HTML), with their control's strings and
// models.xml, as the MVC 5 build wrote them into the controllers, views and models. Includes the sample pages' own
// requests for the rendered ASP.NET samples.
app.UseWhen(context => context.Request.Path.StartsWithSegments("/aspnet"), aspnet => aspnet.UseSampleText(SampleText.ForRequestControl));

app.UseRouting();

// RouteConfig.RegisterRoutes
app.MapControllerRoute("TypeScriptSamples", "TypeScriptSamples/{name}/typescript.js", new { controller = "Home", action = "GetTypeScriptFile" });
app.MapControllerRoute("Default", "", new { controller = "Home", action = "Index" });
app.MapControllerRoute("Search", "search", new { controller = "Search", action = "Index" });
app.MapHub<RealTimeData>("/realtimedata");
app.MapControllerRoute("ApplicationSamples", "application-samples", new { controller = "Home", action = "ApplicationSamples" });
app.MapControllerRoute("GettingStarted", "getting-started", new { controller = "Home", action = "GettingStarted", filePath = "getting-started" });
app.MapControllerRoute("GettingStartedMobile", "getting-started-mobile", new { controller = "Home", action = "GettingStarted", filePath = "getting-started-mobile" });
app.MapControllerRoute("AllJs", "js/all.js", new { controller = "Home", action = "AllJs" });
app.MapControllerRoute("DataFiles", "js-data/{fileName}", new { controller = "Home", action = "Data" });
app.MapControllerRoute("JsFiles", "js/{fileName}", new { controller = "Home", action = "Js" });
app.MapControllerRoute("AllCss", "css/all.css", new { controller = "Home", action = "AllCss" });
app.MapControllerRoute("Error", "Error/{code:int}", new { controller = "Error", action = "Status" });
app.MapControllerRoute("Sample", "{controlPath}/{samplePath}", new { controller = "Home", action = "Sample" });
app.MapControllerRoute("ASPNET", "aspnet/{controller}/{action}", new { controller = "Home", action = "Index" });
app.MapControllerRoute("NotFound", "{*url}", new { controller = "Error", action = "NotFound" });

app.Run();

/// <summary>The entry point (top-level statements above); public for the tests' WebApplicationFactory.</summary>
public partial class Program { }

namespace IgniteUI.SamplesBrowser
{
    /// <summary>
    /// Local testing: picks the culture of a request from its host name. "Localization:Hosts" maps host names to
    /// cultures ({ "ja.localhost": "ja" }); other hosts get Localization:Culture.
    /// </summary>
    public sealed class HostRequestCultureProvider : RequestCultureProvider
    {
        private readonly Dictionary<string, string> _cultureByHost;

        public HostRequestCultureProvider(IDictionary<string, string> cultureByHost)
        {
            _cultureByHost = new Dictionary<string, string>(cultureByHost, StringComparer.OrdinalIgnoreCase);
        }

        public override Task<ProviderCultureResult> DetermineProviderCultureResult(HttpContext httpContext)
        {
            if (_cultureByHost.TryGetValue(httpContext.Request.Host.Host, out string culture))
                return Task.FromResult(new ProviderCultureResult(culture));
            return NullProviderCultureResult;
        }
    }
}
