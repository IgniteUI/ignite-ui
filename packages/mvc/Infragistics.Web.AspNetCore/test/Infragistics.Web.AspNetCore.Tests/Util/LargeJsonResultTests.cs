using System.Collections.Generic;
using System.IO;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using Infragistics.Web.AspNetCore.Tests.Infrastructure;
using Infragistics.Web.Mvc;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Abstractions;
using Microsoft.AspNetCore.Routing;
using Xunit;

namespace Infragistics.Web.AspNetCore.Tests.Util
{
    public class LargeJsonController : Controller
    {
        [HttpGet("large-json/probe")]
        public IActionResult Probe()
        {
            return new LargeJsonResult(new[] { new { A = 1 } });
        }
    }

    /// <summary>LargeJsonResult, which the models return from GetData (IgniteUI/igniteui-jquery#67).</summary>
    public class LargeJsonResultTests
    {
        /// <summary>A response body whose writes complete only after a while, as a network's can.</summary>
        private sealed class SlowStream : MemoryStream
        {
            public override async Task WriteAsync(byte[] buffer, int offset, int count, CancellationToken cancellationToken)
            {
                await Task.Delay(50, cancellationToken);
                Write(buffer, offset, count);
            }

            public override async ValueTask WriteAsync(System.ReadOnlyMemory<byte> buffer, CancellationToken cancellationToken = default)
            {
                await Task.Delay(50, cancellationToken);
                Write(buffer.Span);
            }
        }

        /// <summary>The body written when ExecuteResultAsync has completed.</summary>
        private static async Task<string> ExecuteOnSlowStreamAsync(IActionResult result)
        {
            var httpContext = new DefaultHttpContext();
            using var body = new SlowStream();
            httpContext.Response.Body = body;
            await result.ExecuteResultAsync(new ActionContext(httpContext, new RouteData(), new ActionDescriptor()));
            return Encoding.UTF8.GetString(body.ToArray());
        }

        [Fact]
        public async Task WritesTheValueItWasCreatedWith()
        {
            Assert.Equal("[{\"A\":1}]", await TestResults.ExecuteAsync(new LargeJsonResult(new[] { new { A = 1 } })));

            await using TestSite site = await TestSite.StartAsync();
            Assert.Equal("[{\"A\":1}]", await site.CreateClient().GetStringAsync("/large-json/probe"));
        }

        [Fact]
        public async Task WritesTheValueSetAfterwards()
        {
            // As the models do: DataView = new LargeJsonResult(...); DataView.Value = response;
            LargeJsonResult result = new LargeJsonResult(null);
            result.Value = new List<int> { 1, 2 };
            Assert.Equal("[1,2]", await TestResults.ExecuteAsync(result));
            JsonResult asJsonResult = result;
            Assert.Same(result.Value, asJsonResult.Value);
        }

        [Fact]
        public async Task CompletesOnlyWhenTheBodyIsWritten()
        {
            Assert.Equal("[{\"A\":1}]", await ExecuteOnSlowStreamAsync(new LargeJsonResult(null) { Value = new[] { new { A = 1 } } }));
            Assert.Equal("[{\"A\":1}]", await ExecuteOnSlowStreamAsync(new ComboJsonResult(null, new[] { new { A = 1 } })));
        }
    }
}
