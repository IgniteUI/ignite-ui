using System.IO;
using System.Text;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Abstractions;
using Microsoft.AspNetCore.Routing;

namespace Infragistics.Web.AspNetCore.Tests.Infrastructure
{
    /// <summary>Executes an action result, as MVC does after an action, and returns the body it wrote.</summary>
    public static class TestResults
    {
        public static async Task<string> ExecuteAsync(IActionResult result)
        {
            var httpContext = new DefaultHttpContext();
            using var body = new MemoryStream();
            httpContext.Response.Body = body;
            await result.ExecuteResultAsync(new ActionContext(httpContext, new RouteData(), new ActionDescriptor()));
            return Encoding.UTF8.GetString(body.ToArray());
        }
    }
}
