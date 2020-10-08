using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.Web.Routing;
using System.Web.Http;
using System.Net.Http.Headers;

namespace Infragistics.ScriptCombiner
{
	// Note: For instructions on enabling IIS6 or IIS7 classic mode, 
	// visit http://go.microsoft.com/?LinkId=9394801

	public class MvcApplication : System.Web.HttpApplication
	{
		public static void RegisterGlobalFilters(GlobalFilterCollection filters)
		{
			filters.Add(new HandleErrorAttribute());
		}

		public static void RegisterRoutes(RouteCollection routes)
		{
			routes.IgnoreRoute("{resource}.axd/{*pathInfo}");

            // set up to handle requests for licensed versions
            // /api/licensedversions/getforuser/test/pass
            GlobalConfiguration.Configuration.Routes.MapHttpRoute(
                name: "LicensedVersions",
                routeTemplate: "api/licensedversions/getforuser",
                defaults: new { controller = "LicensedVersions", action = "GetForUser" }
            );

            // set up to handle requests for file lists
            // /api/filelist
            GlobalConfiguration.Configuration.Routes.MapHttpRoute(
                name: "FileList",
                routeTemplate: "api/filelist",
                defaults: new { controller = "FileList", action = "Get" }
            );

            GlobalConfiguration.Configuration.Routes.MapHttpRoute(
                name: "FileListWithVersion",
                routeTemplate: "{version}/download/api/filelist",
                defaults: new { version = UrlParameter.Optional, controller = "FileList", action = "Get" }
            );

            GlobalConfiguration.Configuration.Routes.MapHttpRoute(
                name: "FileListWithDownload",
                routeTemplate: "download/api/filelist",
                defaults: new { controller = "FileList", action = "Get" }
            );

            GlobalConfiguration.Configuration.Routes.MapHttpRoute(
                name: "LogoutFrontChannel",
                routeTemplate: "signout-oidc",
                defaults: new { controller = "ScriptCombiner", action = "LogoutFrontChannel" }
            );

            routes.MapRoute(
				 "Default", // Route name
				 "{controller}/{action}/{id}", // URL with parameters
				 new { controller = "ScriptCombiner", action = "ScriptCombiner", id = UrlParameter.Optional } // Parameter defaults
			);

            GlobalConfiguration.Configuration.Formatters.JsonFormatter.SupportedMediaTypes.Add(new MediaTypeHeaderValue("text/html"));
        }

		protected void Application_Start()
		{
			AreaRegistration.RegisterAllAreas();

			RegisterGlobalFilters(GlobalFilters.Filters);
			RegisterRoutes(RouteTable.Routes);
		}

        //// Sep 21, 2020 - The nginx environment doesn't require this
        //// Force all requests to download app to HTTPS
        //void Application_BeginRequest(object sender, EventArgs e)
        //{
        //    string hostName = HttpContext.Current.Request.ServerVariables["SERVER_Name"].ToLower();
        //    bool isHttpsOn = HttpContext.Current.Request.ServerVariables["HTTPS"] == "on";

        //    // Redirects to HTTPS when not on localhost
        //    if (hostName != "localhost" && !isHttpsOn)
        //    {
        //        HttpContext.Current.Response.Redirect(HttpContext.Current.Request.Url.AbsoluteUri.Replace("http://", "https://"));
        //    }
        //}
	}
}