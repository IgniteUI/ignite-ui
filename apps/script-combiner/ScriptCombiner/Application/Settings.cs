using System;
using System.Collections.Generic;

namespace Infragistics.ScriptCombiner.Application
{
    /// <summary>The "ScriptCombiner" section: the app itself.</summary>
    public sealed class ScriptCombinerOptions
    {
        public const string SectionName = "ScriptCombiner";

        /// <summary>The path the app is served under, "/download" on igniteui.com. Empty serves it at the root.</summary>
        public string PathBase { get; set; } = "/download";

        /// <summary>
        /// Where the product packages and the built downloads are kept. A shared volume keeps them across instances and
        /// deploys; the default, a folder in the temporary directory, is rebuilt from the feeds after a restart.
        /// </summary>
        public string CachePath { get; set; }

        /// <summary>
        /// Where the keys that protect the sign-in cookie and the antiforgery tokens are kept. Instances behind one load
        /// balancer must share them (a shared volume); empty keeps the framework's default, one set per instance.
        /// Read once at startup (Program.cs).
        /// </summary>
        public string DataProtectionKeysPath { get; set; }

        /// <summary>How long a built download is kept for other customers who ask for the same selection.</summary>
        public TimeSpan DownloadCacheExpiration { get; set; } = TimeSpan.FromHours(1);

        /// <summary>
        /// Where the page's scripts and styles come from: the samples browser of the same language serves jQuery,
        /// jQuery UI, prettify and the site's styles as /js/all.js and /css/all.css, as it did for the MVC 5 app.
        /// </summary>
        public string SamplesBrowserRoot { get; set; } = "https://www.igniteui.com";

        /// <summary>
        /// Local runs: the samples browser's app folder in this repository, relative to the content root. The app then
        /// serves the samples browser's all.js, all.css and images itself under /_samples-browser
        /// (Infragistics.IgniteUI.IgChrome.SamplesBrowserAssets); SamplesBrowserRoot "~/_samples-browser" uses them. Read once at startup.
        /// </summary>
        public string SamplesBrowserAssets { get; set; }

        /// <summary>Links in the product bar and the page, as on the samples browser.</summary>
        public string NavigationAssetsPath { get; set; } = "//www.infragistics.com";
        public string SamplesUrl { get; set; } = "https://www.igniteui.com/grid/overview";
        public string ThemeGeneratorUrl { get; set; } = "https://www.igniteui.com/bootstrap-theme-generator";
        public string HelpDocUrl { get; set; } = "https://www.igniteui.com/help";
        public string MainApiUrl { get; set; } = "https://www.igniteui.com/help/api/2025.1/";
        public string CanonicalUrl { get; set; } = "https://www.igniteui.com/download";

        /// <summary>The cookie domain of Google Analytics; empty leaves the analytics out (local runs).</summary>
        public string GADomain { get; set; }
    }

    /// <summary>
    /// The ScriptCombiner settings for each language: the section itself, with "ScriptCombiner:Cultures:ja" applied on
    /// top for Japanese, as the samples browser does.
    /// </summary>
    public sealed class SiteSettings
    {
        private readonly Dictionary<string, ScriptCombinerOptions> _byLanguage = new Dictionary<string, ScriptCombinerOptions>();
        private readonly ScriptCombinerOptions _default;

        public SiteSettings(Microsoft.Extensions.Configuration.IConfiguration configuration)
        {
            Microsoft.Extensions.Configuration.IConfigurationSection section = configuration.GetSection(ScriptCombinerOptions.SectionName);
            _default = new ScriptCombinerOptions();
            Microsoft.Extensions.Configuration.ConfigurationBinder.Bind(section, _default);
            foreach (Microsoft.Extensions.Configuration.IConfigurationSection culture in section.GetSection("Cultures").GetChildren())
            {
                var options = new ScriptCombinerOptions();
                Microsoft.Extensions.Configuration.ConfigurationBinder.Bind(section, options);
                Microsoft.Extensions.Configuration.ConfigurationBinder.Bind(culture, options);
                _byLanguage[culture.Key] = options;
            }
        }

        /// <summary>The settings for a two-letter language name.</summary>
        public ScriptCombinerOptions For(string language)
        {
            return language != null && _byLanguage.TryGetValue(language, out ScriptCombinerOptions options) ? options : _default;
        }

        /// <summary>The settings for the current request's language.</summary>
        public ScriptCombinerOptions Current
        {
            get { return For(System.Globalization.CultureInfo.CurrentUICulture.TwoLetterISOLanguageName); }
        }
    }

    /// <summary>The "Packages" section: where the product versions come from and which are offered.</summary>
    public sealed class PackageOptions
    {
        public const string SectionName = "Packages";

        /// <summary>
        /// The oldest volume offered: every volume from it on is listed with its latest patch, up to the newest
        /// Licensed:Volumes or Trial:Volumes of a flavor.
        /// </summary>
        public string OldestVolume { get; set; } = "18.1";

        /// <summary>How often the feeds are asked for new patches. New patches are fetched before they are listed.</summary>
        public TimeSpan RefreshInterval { get; set; } = TimeSpan.FromMinutes(15);

        /// <summary>
        /// How many of the newest volumes of each flavor must be fetched before the instance reports healthy
        /// (/healthz). The other volumes are fetched right after, newest first, and listed as they arrive.
        /// </summary>
        public int VolumesBeforeReady { get; set; } = 1;

        public LicensedFeedOptions Licensed { get; set; } = new LicensedFeedOptions();
        public TrialFeedOptions Trial { get; set; } = new TrialFeedOptions();
    }

    /// <summary>The licensed builds: the npm package on the licensed feed.</summary>
    public sealed class LicensedFeedOptions
    {
        public string Registry { get; set; } = "https://packages.infragistics.com/npm/js-licensed/";
        public string Package { get; set; } = "@infragistics/ignite-ui-full";

        /// <summary>How many of the newest volumes are offered, each with its latest patch; 0: every volume from OldestVolume on.</summary>
        public int Volumes { get; set; }

        /// <summary>
        /// A secret: read access to the feed, as npm's "_auth" value (base64 of "user:password"), sent as HTTP Basic
        /// authentication. Without it no licensed version is offered.
        /// </summary>
        public string BasicAuth { get; set; }
    }

    /// <summary>The trial builds: the IgniteUI NuGet packages on nuget.org, which hold the trial files.</summary>
    public sealed class TrialFeedOptions
    {
        /// <summary>The NuGet v3 flat container ("package base address") of the feed.</summary>
        public string FlatContainer { get; set; } = "https://api.nuget.org/v3-flatcontainer/";

        /// <summary>
        /// How many of the newest volumes are offered, each with its latest patch: trial users get the newest version
        /// only, as with the MVC 5 app. 0: every volume from OldestVolume on.
        /// </summary>
        public int Volumes { get; set; } = 1;

        /// <summary>The package per language: the English and the Japanese client files.</summary>
        public Dictionary<string, string> PackageIds { get; set; } = new Dictionary<string, string>
        {
            ["en"] = "IgniteUI",
            ["ja"] = "IgniteUI.JP",
        };
    }

    /// <summary>
    /// The "Authentication" section: the Infragistics sign-in (OpenID Connect). Without an Authority the page needs no
    /// sign-in and everyone gets the trial build; that is refused in Production.
    /// </summary>
    public sealed class SignInOptions
    {
        public const string SectionName = "Authentication";

        public string Authority { get; set; }
        public string ClientId { get; set; }

        /// <summary>A secret: never in a committed file (README, "Settings").</summary>
        public string ClientSecret { get; set; }

        public string ResponseType { get; set; } = "code id_token";
        public string Scopes { get; set; } = "openid email profile";
    }

    /// <summary>The "AccountApi" section: the account API that says which products a signed-in user may use.</summary>
    public sealed class AccountApiOptions
    {
        public const string SectionName = "AccountApi";

        public string BaseAddress { get; set; }
        public string TokenEndpoint { get; set; }
        public string ClientId { get; set; }

        /// <summary>A secret: never in a committed file (README, "Settings").</summary>
        public string ClientSecret { get; set; }

        public string Scope { get; set; } = "isapi.licensing_readonly";

        /// <summary>Product numbers whose first two characters are one of these unlock the licensed builds.</summary>
        public string[] EligibleProductPrefixes { get; set; } = { "40", "B1", "B2", "B3" };

        /// <summary>How long a user's eligibility is remembered.</summary>
        public TimeSpan EligibilityCacheDuration { get; set; } = TimeSpan.FromMinutes(30);
    }
}
