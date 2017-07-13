using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.Web.Routing;

namespace ThemeExporter
{
	public class RouteConfig
	{
		public static void RegisterRoutes(RouteCollection routes)
		{
			routes.IgnoreRoute("{resource}.axd/{*pathInfo}");
			routes.IgnoreRoute("IGUploadStatusHandler.ashx/{*pathInfo}");

			routes.MapRoute(
				name: "DefaultTheme",
				url: "default/",
				defaults: new { controller = "ThemeExporter", action = "ThemeExporter", theme = "default" }
			);

			routes.MapRoute(
				name: "SuperheroTheme",
				url: "superhero/",
				defaults: new { controller = "ThemeExporter", action = "ThemeExporter", theme = "superhero" }
			);

			routes.MapRoute(
				name: "FlatlyTheme",
				url: "flatly/",
				defaults: new { controller = "ThemeExporter", action = "ThemeExporter", theme = "flatly" }
			);

			routes.MapRoute(
				name: "YetiTheme",
				url: "yeti/",
				defaults: new { controller = "ThemeExporter", action = "ThemeExporter", theme = "yeti" }
			);

			routes.MapRoute(
				name: "Help",
				url: "Help",
				defaults: new { controller = "ThemeExporter", action = "Help" }
			);

			routes.MapRoute(
				name: "Defaults",
				url: "",
				defaults: new { controller = "ThemeExporter", action = "ThemeExporter", id = UrlParameter.Optional }
			);

			routes.MapRoute(
				name: "DefaultWithParams",
				url: "theme/{action}/{id}",
				defaults: new { controller = "ThemeExporter", action = "ThemeExporter", id = UrlParameter.Optional }
			);

			routes.MapRoute(
				name: "404Error",
				url: "{*path}",
				defaults: new { controller = "GlobalError", action = "NotFound" }
			);

		}
	}
}