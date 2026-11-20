using Infragistics.IgniteUI.SamplesBrowser.Shared.Util;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Configuration;
using System.Globalization;

namespace IgniteUI.SamplesBrowser.Application.Model
{
    /// <summary>
    /// The samples browser settings: the "SamplesBrowser" section of the configuration (appsettings.json,
    /// environment variables SamplesBrowser__Key, command line --SamplesBrowser:Key=…).
    /// </summary>
    public class Config : ConfigBase
    {
        public const string SectionName = "SamplesBrowser";

        private readonly IConfiguration _settings;

        public Config(IConfiguration configuration, IHttpContextAccessor httpContextAccessor, IWebHostEnvironment environment)
            : base(configuration.GetSection(SectionName), httpContextAccessor, environment.ContentRootPath)
        {
            _settings = configuration.GetSection(SectionName);
        }

        /// <summary>
        /// A value under SamplesBrowser:Cultures:&lt;language&gt; wins for requests in that language: one app serves
        /// both languages, where the MVC 5 site had a Web.config per language.
        /// </summary>
        protected override string GetAppSetting(string key, bool checkNull = true)
        {
            string language = CultureInfo.CurrentUICulture.TwoLetterISOLanguageName;
            return _settings["Cultures:" + language + ":" + key] ?? base.GetAppSetting(key, checkNull);
        }

        /// <summary>Where "/" redirects; the first sample when empty (production: the product page).</summary>
        public string StartPageUrl { get { return GetAppSetting("StartPageUrl", false); } }

        /// <summary>The Infragistics site (www.infragistics.com or jp.infragistics.com) for links to it.</summary>
        public string NavigationAssetsPath { get { return GetAppSetting("NavigationAssetsPath", false); } }

        /// <summary>The theme generator (apps/theme-exporter), linked from the product bar.</summary>
        public string ThemeGeneratorUrl { get { return GetAppSetting("ThemeGeneratorUrl", false); } }
    }
}
