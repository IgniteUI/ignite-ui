using System;
using System.Net.Http;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.TestHost;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;

namespace Infragistics.Web.AspNetCore.Tests.Infrastructure
{
    /// <summary>
    /// An app in memory (TestServer) with Kestrel's defaults (no synchronous I/O) and MVC with the controllers of this
    /// assembly. <paramref name="configure"/> adds middleware before routing.
    /// </summary>
    public sealed class TestSite : IAsyncDisposable
    {
        private readonly IHost _host;

        private TestSite(IHost host)
        {
            _host = host;
        }

        public IServiceProvider Services => _host.Services;

        public static async Task<TestSite> StartAsync(Action<IApplicationBuilder> configure = null,
            Action<IServiceCollection> services = null, string contentRoot = null)
        {
            IHostBuilder builder = new HostBuilder().ConfigureWebHost(web =>
            {
                web.UseTestServer(options => options.AllowSynchronousIO = false);
                if (contentRoot != null)
                {
                    web.UseContentRoot(contentRoot);
                }
                web.ConfigureServices(s =>
                {
                    s.AddControllersWithViews().AddApplicationPart(typeof(TestSite).Assembly);
                    services?.Invoke(s);
                });
                web.Configure(app =>
                {
                    configure?.Invoke(app);
                    app.UseRouting();
                    app.UseEndpoints(endpoints => endpoints.MapControllers());
                });
            });
            IHost host = await builder.StartAsync();
            return new TestSite(host);
        }

        public HttpClient CreateClient()
        {
            return _host.GetTestClient();
        }

        /// <summary>A client whose requests carry X-Requested-With, as the grids' AJAX requests do.</summary>
        public HttpClient CreateAjaxClient()
        {
            HttpClient client = _host.GetTestClient();
            client.DefaultRequestHeaders.Add("X-Requested-With", "XMLHttpRequest");
            return client;
        }

        public async ValueTask DisposeAsync()
        {
            await _host.StopAsync();
            _host.Dispose();
        }
    }
}
