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
        /// The path of igUpload's status requests (its progress URL) that <see cref="UseUploadHandlerMiddleware(IApplicationBuilder)"/>
        /// answers: IGUploadStatusHandler.ashx in the application's root, as with the ASP.NET MVC handler.
        /// </summary>
        public const string UploadStatusHandlerPath = "/IGUploadStatusHandler.ashx";

        /// <summary>
        /// Adds the handler of igUpload's status requests (progress, cancel, file size) for the path
        /// <see cref="UploadStatusHandlerPath"/>. Other requests go on to the next middleware.
        /// </summary>
        /// <param name="app">The application's pipeline.</param>
        /// <returns>The pipeline.</returns>
        public static IApplicationBuilder UseUploadHandlerMiddleware(this IApplicationBuilder app)
        {
            return app.UseUploadHandlerMiddleware(UploadStatusHandlerPath);
        }

        /// <summary>
        /// Adds the handler of igUpload's status requests (progress, cancel, file size) for a path: the progress URL
        /// of the igUpload controls. Other requests go on to the next middleware.
        /// </summary>
        /// <param name="app">The application's pipeline.</param>
        /// <param name="path">The path of the status requests, starting with "/".</param>
        /// <returns>The pipeline.</returns>
        public static IApplicationBuilder UseUploadHandlerMiddleware(this IApplicationBuilder app, PathString path)
        {
            return app.UseWhen(context => IsUploadStatusRequest(context.Request, path),
                status => status.UseMiddleware<UploadStatusHandler>());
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
