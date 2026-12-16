using System;
using System.Collections.Generic;
using Microsoft.Extensions.Configuration;

namespace Infragistics.ThemeExporter.Application
{
    /// <summary>The "ThemeExporter" section: the app itself.</summary>
    public sealed class ThemeExporterOptions
    {
        public const string SectionName = "ThemeExporter";

        /// <summary>The path the app is served under, "/bootstrap-theme-generator" on igniteui.com. Empty serves it at the root.</summary>
        public string PathBase { get; set; } = "/bootstrap-theme-generator";

        /// <summary>
        /// The product's client files, relative to the content root: the npm package @infragistics/ignite-ui-full, whose
        /// en/ and ja/ folders the app serves as /igniteui and whose Bootstrap 3 themes it compiles.
        /// </summary>
        public string ProductFiles { get; set; } = "node_modules/@infragistics/ignite-ui-full";

        /// <summary>The largest variables file a visitor can upload or post, in bytes.</summary>
        public int MaxVariablesBytes { get; set; } = 256 * 1024;

        /// <summary>How many themes can be compiled at the same time; more wait. 0: the number of processors.</summary>
        public int MaxConcurrentCompilations { get; set; }

        /// <summary>
        /// Where the keys that protect the antiforgery tokens are kept. Instances behind one load balancer must share
        /// them (a shared volume); empty keeps the framework's default, one set per instance. Read once at startup
        /// (Program.cs).
        /// </summary>
        public string DataProtectionKeysPath { get; set; }

        /// <summary>
        /// Where the page's scripts and styles come from: the samples browser of the same language serves jQuery,
        /// jQuery UI, prettify and the site's styles as /js/all.js and /css/all.css. "~/_samples-browser" with
        /// SamplesBrowserAssets serves them from this repository (local runs).
        /// </summary>
        public string SamplesBrowserRoot { get; set; } = "https://www.igniteui.com";

        /// <summary>Local runs: the samples browser's app folder in this repository, relative to the content root. Read once at startup.</summary>
        public string SamplesBrowserAssets { get; set; }

        /// <summary>Links in the product bar, as on the samples browser.</summary>
        public string NavigationAssetsPath { get; set; } = "//www.infragistics.com";
        public string SamplesUrl { get; set; } = "https://www.igniteui.com/grid/overview";
        public string ScriptCombinerUrl { get; set; } = "https://www.igniteui.com/download";
        public string HelpDocUrl { get; set; } = "https://www.igniteui.com/help";
        public string MainApiUrl { get; set; } = "https://www.igniteui.com/help/api/2025.1/";
        public string CanonicalUrl { get; set; } = "https://www.igniteui.com/bootstrap-theme-generator";

        /// <summary>The cookie domain of Google Analytics; empty leaves the analytics out (local runs).</summary>
        public string GADomain { get; set; }
    }

    /// <summary>
    /// The ThemeExporter settings for each language: the section itself, with "ThemeExporter:Cultures:ja" applied on top
    /// for Japanese, as in the samples browser and the script combiner.
    /// </summary>
    public sealed class SiteSettings
    {
        private readonly Dictionary<string, ThemeExporterOptions> _byLanguage = new Dictionary<string, ThemeExporterOptions>();
        private readonly ThemeExporterOptions _default;

        public SiteSettings(IConfiguration configuration)
        {
            IConfigurationSection section = configuration.GetSection(ThemeExporterOptions.SectionName);
            _default = new ThemeExporterOptions();
            section.Bind(_default);
            foreach (IConfigurationSection culture in section.GetSection("Cultures").GetChildren())
            {
                var options = new ThemeExporterOptions();
                section.Bind(options);
                culture.Bind(options);
                _byLanguage[culture.Key] = options;
            }
        }

        /// <summary>The settings for a two-letter language name.</summary>
        public ThemeExporterOptions For(string language)
        {
            return language != null && _byLanguage.TryGetValue(language, out ThemeExporterOptions options) ? options : _default;
        }

        /// <summary>The settings for the current request's language.</summary>
        public ThemeExporterOptions Current
        {
            get { return For(System.Globalization.CultureInfo.CurrentUICulture.TwoLetterISOLanguageName); }
        }
    }
}
