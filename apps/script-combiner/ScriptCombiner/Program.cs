using System;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Text.Encodings.Web;
using System.Text.Unicode;
using System.Threading.Tasks;
using Infragistics.IgniteUI.IgChrome;
using Infragistics.ScriptCombiner;
using Infragistics.ScriptCombiner.Application;
using Infragistics.ScriptCombiner.Application.Accounts;
using Infragistics.ScriptCombiner.Application.Combining;
using Infragistics.ScriptCombiner.Application.Products;
using Infragistics.ScriptCombiner.Controllers;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authentication.OpenIdConnect;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.DataProtection;
using Microsoft.AspNetCore.Diagnostics.HealthChecks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Localization;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using Microsoft.Extensions.WebEncoders;

// The script combiner ("download a custom build", igniteui.com/download). See ../README.md.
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
// The languages whose client files are fetched: the site's, and those a development host name maps to.
builder.Services.AddSingleton(new ProductLanguages(new[] { siteCulture }.Concat(cultureByHost.Values).Distinct().ToList()));

builder.Services.Configure<ScriptCombinerOptions>(configuration.GetSection(ScriptCombinerOptions.SectionName));
builder.Services.Configure<PackageOptions>(configuration.GetSection(PackageOptions.SectionName));
builder.Services.Configure<AccountApiOptions>(configuration.GetSection(AccountApiOptions.SectionName));
builder.Services.Configure<IgChromeOptions>(configuration.GetSection(IgChromeOptions.SectionName));
builder.Services.AddSingleton<SiteSettings>();
builder.Services.AddSingleton<IgChromeService>();
builder.Services.AddMemoryCache();

// The product feeds: large downloads, so a long timeout.
builder.Services.AddHttpClient(NpmProductFeed.HttpClientName, client => client.Timeout = TimeSpan.FromMinutes(10));
builder.Services.AddHttpClient(NuGetProductFeed.HttpClientName, client => client.Timeout = TimeSpan.FromMinutes(10));
builder.Services.AddHttpClient(AccountApiEligibilityService.HttpClientName, client => client.Timeout = TimeSpan.FromSeconds(30));
builder.Services.AddSingleton<IProductFeed, NpmProductFeed>();
builder.Services.AddSingleton<IProductFeed, NuGetProductFeed>();
builder.Services.AddSingleton<CachePaths>();
builder.Services.AddSingleton<ProductPackageStore>();
builder.Services.AddHostedService<PackageRefreshService>();
builder.Services.AddSingleton<CustomBuildService>();
builder.Services.AddSingleton<IEligibilityService, AccountApiEligibilityService>();
builder.Services.AddHealthChecks().AddCheck<PackagesReadyHealthCheck>("packages");

// The Infragistics sign-in (OpenID Connect), as the MVC 5 app had it. Without an Authority the page needs no sign-in
// and everyone gets the trial build: for local runs only. The Japanese site has its own client:
// Authentication:Cultures:ja applies on top when the deployment is Japanese (Localization:Culture).
IConfigurationSection signInSection = configuration.GetSection(SignInOptions.SectionName);
var signIn = signInSection.Get<SignInOptions>() ?? new SignInOptions();
signInSection.GetSection("Cultures:" + siteCulture).Bind(signIn);
bool signInEnabled = !string.IsNullOrWhiteSpace(signIn.Authority);
if (!signInEnabled && builder.Environment.IsProduction())
    throw new InvalidOperationException("Authentication:Authority is not set: the script combiner needs the Infragistics sign-in in Production.");
if (signInEnabled)
{
    builder.Services.AddAuthentication(options =>
        {
            options.DefaultScheme = CookieAuthenticationDefaults.AuthenticationScheme;
            options.DefaultChallengeScheme = OpenIdConnectDefaults.AuthenticationScheme;
        })
        .AddCookie(options =>
        {
            options.ExpireTimeSpan = TimeSpan.FromMinutes(30);
            options.SlidingExpiration = true;
            options.Cookie.SecurePolicy = CookieSecurePolicy.SameAsRequest;
        })
        .AddOpenIdConnect(options =>
        {
            options.Authority = signIn.Authority;
            options.ClientId = signIn.ClientId;
            options.ClientSecret = signIn.ClientSecret;
            options.ResponseType = signIn.ResponseType;
            options.Scope.Clear();
            foreach (string scope in (signIn.Scopes ?? "").Split(' ', StringSplitOptions.RemoveEmptyEntries))
                options.Scope.Add(scope);
            // The paths registered with the identity server: /download/signin-oidc and the front-channel /download/signout-oidc.
            options.CallbackPath = "/signin-oidc";
            options.RemoteSignOutPath = "/signout-oidc";
            options.SaveTokens = false;
            options.MapInboundClaims = false;
            options.TokenValidationParameters.NameClaimType = "preferred_username";
        });
}
builder.Services.AddAuthorization(options => options.AddPolicy(SignInPolicy.Name, policy =>
{
    if (signInEnabled)
        policy.RequireAuthenticatedUser();
    else
        policy.RequireAssertion(_ => true);
}));

// The keys that protect the sign-in cookie and the antiforgery tokens. Instances behind one load balancer must share
// them: ScriptCombiner:DataProtectionKeysPath on a shared volume. Without it each instance has its own.
string keysPath = configuration[ScriptCombinerOptions.SectionName + ":" + nameof(ScriptCombinerOptions.DataProtectionKeysPath)];
if (!string.IsNullOrWhiteSpace(keysPath))
{
    builder.Services.AddDataProtection()
        .SetApplicationName("igniteui-script-combiner")
        .PersistKeysToFileSystem(new DirectoryInfo(keysPath));
}

builder.Services.AddControllersWithViews();
// Japanese text as it is, not as character references, as in the samples browser.
builder.Services.Configure<WebEncoderOptions>(options => options.TextEncoderSettings = new TextEncoderSettings(UnicodeRanges.All));

WebApplication app = builder.Build();
ILogger logger = app.Services.GetRequiredService<ILoggerFactory>().CreateLogger("Infragistics.ScriptCombiner");
if (!signInEnabled)
    logger.LogWarning("Authentication:Authority is not set: the page needs no sign-in and everyone gets the trial build.");

if (!app.Environment.IsDevelopment())
    app.UseExceptionHandler("/error");

// Served under /download on igniteui.com. Requests without the prefix (/healthz from a load balancer) still work.
string pathBase = app.Services.GetRequiredService<IOptions<ScriptCombinerOptions>>().Value.PathBase;
if (!string.IsNullOrEmpty(pathBase))
    app.UsePathBase(pathBase);

app.UseRequestLocalization();

// The page must not be framed by other sites.
app.Use((context, next) =>
{
    context.Response.Headers["X-Frame-Options"] = "SAMEORIGIN";
    context.Response.Headers["Content-Security-Policy"] = "frame-ancestors 'self'";
    context.Response.Headers["X-Content-Type-Options"] = "nosniff";
    return next(context);
});

app.UseStaticFiles();
app.UseIgChromeAssets(app.Services.GetRequiredService<IgChromeService>());

// Local runs: the samples browser's scripts and styles from this repository (appsettings.Development.json).
string samplesBrowserAssets = configuration[ScriptCombinerOptions.SectionName + ":" + nameof(ScriptCombinerOptions.SamplesBrowserAssets)];
if (!string.IsNullOrWhiteSpace(samplesBrowserAssets))
    app.MapSamplesBrowserAssets(Path.GetFullPath(Path.Combine(app.Environment.ContentRootPath, samplesBrowserAssets)));

app.UseRouting();
if (signInEnabled)
    app.UseAuthentication();
app.UseAuthorization();

// Healthy once the newest product versions are fetched (Packages:VolumesBeforeReady): route traffic from then on.
app.MapHealthChecks("/healthz", new HealthCheckOptions { AllowCachingResponses = false });
app.MapGet("/error", () => Results.Problem("The download could not be prepared.", statusCode: 500));
app.MapControllers();

// The checks the app depends on, at startup: the chrome snapshot (IgChromeService throws when it is missing).
app.Services.GetRequiredService<IgChromeService>();

await app.RunAsync();

/// <summary>The entry point, for WebApplicationFactory in the tests.</summary>
public partial class Program
{
}

namespace Infragistics.ScriptCombiner
{
    /// <summary>
    /// Local testing: picks the culture of a request from its host name. "Localization:Hosts" maps host names to cultures
    /// ({ "ja.localhost": "ja" }); other hosts get Localization:Culture.
    /// </summary>
    public sealed class HostRequestCultureProvider : RequestCultureProvider
    {
        private readonly Dictionary<string, string> _cultureByHost;

        public HostRequestCultureProvider(Dictionary<string, string> cultureByHost)
        {
            _cultureByHost = new Dictionary<string, string>(cultureByHost, StringComparer.OrdinalIgnoreCase);
        }

        public override Task<ProviderCultureResult> DetermineProviderCultureResult(HttpContext httpContext)
        {
            return Task.FromResult(_cultureByHost.TryGetValue(httpContext.Request.Host.Host, out string culture)
                ? new ProviderCultureResult(culture)
                : null);
        }
    }
}
