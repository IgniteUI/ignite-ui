using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;

namespace IgniteUI.SamplesBrowser.Tests.IntegrationTests
{
    /// <summary>
    /// The app in memory (TestServer), with its content root, metadata and Northwind data, in one language.
    /// Pages of ASP.NET samples are not tested this way: the app requests them from itself over HTTP (the /aspnet
    /// loopback), which needs a real server.
    /// </summary>
    public sealed class SamplesBrowserFactory : WebApplicationFactory<Program>
    {
        private readonly string _culture;

        public SamplesBrowserFactory(string culture = "en")
        {
            _culture = culture;
        }

        protected override void ConfigureWebHost(IWebHostBuilder builder)
        {
            builder.UseSetting("Localization:Culture", _culture);
        }
    }
}
