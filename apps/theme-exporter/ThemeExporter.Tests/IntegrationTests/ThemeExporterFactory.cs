using System;
using System.Net.Http;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.Logging;

namespace Infragistics.ThemeExporter.Tests.IntegrationTests
{
    /// <summary>
    /// The app in memory, on the real product package (npm ci in ../ThemeExporter), English, and Japanese on the host
    /// ja.localhost. The page's scripts and styles come from the samples browser's files in the repository, as in local
    /// runs.
    /// </summary>
    public sealed class ThemeExporterFactory : WebApplicationFactory<Program>
    {
        protected override void ConfigureWebHost(IWebHostBuilder builder)
        {
            builder.UseEnvironment("Testing");
            builder.UseSetting("Localization:Hosts:ja.localhost", "ja");
            builder.UseSetting("ThemeExporter:SamplesBrowserAssets", "../../samples-browser/IgniteUI.SamplesBrowser/IgniteUI.SamplesBrowser");
            builder.UseSetting("ThemeExporter:SamplesBrowserRoot", "~/_samples-browser");
            builder.UseSetting("ThemeExporter:Cultures:ja:SamplesBrowserRoot", "~/_samples-browser");
            builder.ConfigureLogging(logging => logging.SetMinimumLevel(LogLevel.Warning));
        }

        public HttpClient Client(bool japanese = false)
        {
            return CreateClient(new WebApplicationFactoryClientOptions
            {
                BaseAddress = new Uri(japanese ? "http://ja.localhost/" : "http://localhost/"),
                AllowAutoRedirect = false,
            });
        }
    }
}
