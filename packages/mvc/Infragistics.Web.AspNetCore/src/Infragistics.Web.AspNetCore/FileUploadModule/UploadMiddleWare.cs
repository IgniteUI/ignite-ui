using Infragistics.Web.Mvc.MiddleWare;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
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

        public static IApplicationBuilder UseUploadHandlerMiddleware(this IApplicationBuilder app)
        {
            return app.UseMiddleware<UploadStatusHandler>();
        }
    }
}
