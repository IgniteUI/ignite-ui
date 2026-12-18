using System;
using System.Collections.Concurrent;
using System.IO;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Hosting.Server;
using Microsoft.AspNetCore.Hosting.Server.Features;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;

namespace Infragistics.Web.AspNetCore.Tests.Olap
{
    /// <summary>
    /// An XMLA server on a local port, as the wrapper's XMLA client connects to the server itself. It answers every
    /// request with what <c>respond</c> writes and keeps the requests it got.
    /// </summary>
    public sealed class FakeXmlaServer : IAsyncDisposable
    {
        public const string Rowset = "urn:schemas-microsoft-com:xml-analysis:rowset";
        public const string MdDataset = "urn:schemas-microsoft-com:xml-analysis:mddataset";
        public const string Empty = "urn:schemas-microsoft-com:xml-analysis:empty";

        private IHost _host;

        private FakeXmlaServer()
        {
        }

        public ConcurrentQueue<(string Body, string ContentType)> Requests { get; } = new ConcurrentQueue<(string, string)>();

        public string Url { get; private set; }

        public static async Task<FakeXmlaServer> StartAsync(Func<HttpContext, Task> respond)
        {
            FakeXmlaServer server = new FakeXmlaServer();
            server._host = await new HostBuilder().ConfigureWebHost(web =>
            {
                web.UseKestrel();
                web.UseUrls("http://127.0.0.1:0");
                web.Configure(app => app.Run(async context =>
                {
                    using StreamReader reader = new StreamReader(context.Request.Body);
                    server.Requests.Enqueue((await reader.ReadToEndAsync(), context.Request.ContentType));
                    await respond(context);
                }));
            }).StartAsync();
            IServer kestrel = server._host.Services.GetRequiredService<IServer>();
            server.Url = kestrel.Features.Get<IServerAddressesFeature>().Addresses.Single() + "/olap/msmdpump.dll";
            return server;
        }

        /// <summary>Answers a Discover or Execute request with a result, root, in this namespace and with this content.</summary>
        public static Func<HttpContext, Task> Result(string method, string rootNamespace, string content)
        {
            return Soap($"<{method}Response xmlns='urn:schemas-microsoft-com:xml-analysis'><return>"
                + $"<root xmlns='{rootNamespace}'>{content}</root></return></{method}Response>");
        }

        public static Func<HttpContext, Task> Soap(string body)
        {
            return context =>
            {
                context.Response.ContentType = "text/xml";
                return context.Response.WriteAsync(
                    $"<soap:Envelope xmlns:soap='http://schemas.xmlsoap.org/soap/envelope/'><soap:Body>{body}</soap:Body></soap:Envelope>");
            };
        }

        public async ValueTask DisposeAsync()
        {
            await _host.StopAsync();
            _host.Dispose();
        }
    }
}
