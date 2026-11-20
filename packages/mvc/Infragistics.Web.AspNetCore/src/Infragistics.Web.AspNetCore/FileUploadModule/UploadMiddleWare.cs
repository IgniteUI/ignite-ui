using Infragistics.Web.Mvc.MiddleWare;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc
{
    public static class BuilderExtensions
    {
        public static IApplicationBuilder UseUploadModuleMiddleware(this IApplicationBuilder app)
        {
            return app.UseMiddleware<UploadModuleMiddleware>();
        }

        /// <summary>
        /// The file name of igUpload's status requests that <see cref="UseUploadHandlerMiddleware(IApplicationBuilder)"/>
        /// answers in any folder: igUpload's default progress URL, which is relative to the page, and the one the
        /// documentation gives. The ASP.NET MVC handler is mapped to this file name in the same way.
        /// </summary>
        public const string UploadStatusHandlerFileName = "IGUploadStatusHandler.ashx";

        /// <summary>
        /// Adds the handler of igUpload's status requests (progress, cancel, file size) for the requests whose path ends
        /// with the file name <see cref="UploadStatusHandlerFileName"/>, in any folder: a page at /Home/Upload with the
        /// default progress URL asks /Home/IGUploadStatusHandler.ashx. Other requests go on to the next middleware.
        /// </summary>
        /// <param name="app">The application's pipeline.</param>
        /// <returns>The pipeline.</returns>
        public static IApplicationBuilder UseUploadHandlerMiddleware(this IApplicationBuilder app)
        {
            return app.UseWhen(context => IsUploadStatusHandlerFile(context.Request),
                status => status.UseMiddleware<UploadStatusHandler>());
        }

        /// <summary>
        /// Adds the handler of igUpload's status requests (progress, cancel, file size) for a path: the progress URL
        /// of the igUpload controls, when it has another file name. Other requests go on to the next middleware.
        /// </summary>
        /// <param name="app">The application's pipeline.</param>
        /// <param name="path">The path of the status requests, starting with "/".</param>
        /// <returns>The pipeline.</returns>
        public static IApplicationBuilder UseUploadHandlerMiddleware(this IApplicationBuilder app, PathString path)
        {
            return app.UseWhen(context => IsUploadStatusRequest(context.Request, path),
                status => status.UseMiddleware<UploadStatusHandler>());
        }

        private static bool IsUploadStatusHandlerFile(HttpRequest request)
        {
            // The path's last segment; at the end of a branch mapped to the file,
            // app.Map("/IGUploadStatusHandler.ashx", branch => branch.UseUploadHandlerMiddleware()), the branch path's.
            string path = request.Path.HasValue && request.Path.Value != "/" ? request.Path.Value : request.PathBase.Value;
            return path != null && path.EndsWith("/" + UploadStatusHandlerFileName, StringComparison.OrdinalIgnoreCase);
        }

        private static bool IsUploadStatusRequest(HttpRequest request, PathString path)
        {
            if (request.Path.Equals(path, StringComparison.OrdinalIgnoreCase))
            {
                return true;
            }
            // The end of a branch mapped to the path: app.Map(path, branch => branch.UseUploadHandlerMiddleware()).
            return path.HasValue && (!request.Path.HasValue || request.Path.Value == "/") && request.PathBase.HasValue
                && request.PathBase.Value.EndsWith(path.Value, StringComparison.OrdinalIgnoreCase);
        }
    }
}
