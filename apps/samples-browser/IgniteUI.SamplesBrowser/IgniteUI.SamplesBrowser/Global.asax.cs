using IgniteUI.SamplesBrowser.Application.Data;
using IgniteUI.SamplesBrowser.Application.Model;
using SolrNet;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Linq;
using System.Net;
using System.Web;
using System.Web.Http;
using System.Web.Mvc;
using System.Web.Routing;
using System.Web.SessionState;

namespace IgniteUI.SamplesBrowser
{
    // Note: For instructions on enabling IIS6 or IIS7 classic mode, 
    // visit http://go.microsoft.com/?LinkId=9394801
    public class MvcApplication : System.Web.HttpApplication
    {
        private const string _WebApiPrefix = "api";
        private static string _WebApiExecutionPath = String.Format("~/{0}", _WebApiPrefix); 

        protected void Application_Start()
        {
			RouteTable.Routes.MapHubs();
            GlobalConfiguration.Configuration.Formatters.Insert(0,
                new IgniteUI.SamplesBrowser.Application.Model.JsonpFormatter());
            AreaRegistration.RegisterAllAreas();
            WebApiConfig.Register(GlobalConfiguration.Configuration);
            FilterConfig.RegisterGlobalFilters(GlobalFilters.Filters);
            RouteConfig.RegisterRoutes(RouteTable.Routes);
            // Register igUpload server side handlers
            UploadConfig.RegisterHandlers();

            // M.P.: 235047 - MVC samples don't load on production when using https connection.
            // production uses TLS1.2 while dev and staging use TLS1.1
            ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls | (SecurityProtocolType)3072 /* Tls 1.2 */ | SecurityProtocolType.Ssl3;

            GlobalConfiguration.Configuration.Formatters.Remove(GlobalConfiguration.Configuration.Formatters.XmlFormatter);

			if (!string.IsNullOrEmpty(ConfigurationManager.AppSettings["SearchServiceUrl"]))
			{
				Startup.Init<SampleSearchItem>(ConfigurationManager.AppSettings["SearchServiceUrl"]); 
			}
        }

        protected void Application_BeginRequest(object sender, EventArgs e)
        {
            HttpContext.Current.Response.AddHeader("Access-Control-Allow-Origin", "*");
        }

        protected void Application_PostAuthorizeRequest()
        {
            //HttpRequest request = HttpContext.Current.Request;
            //Config config = new Config();
			
            // Redirects from HTTPS to HTTP if request is not from config host site value
            //if (request.IsSecureConnection && ((request.UrlReferrer == null) || !request.UrlReferrer.DnsSafeHost.Contains(config.Host)))
            //{
            //    HttpContext.Current.Response.Redirect(request.Url.AbsoluteUri.Replace("https://", "http://"));
            //}

            if (IsWebApiRequest())
            {
                HttpContext.Current.SetSessionStateBehavior(SessionStateBehavior.Required);
            }
        }

        private static bool IsWebApiRequest()
        {
            return HttpContext.Current.Request.AppRelativeCurrentExecutionFilePath.StartsWith(_WebApiExecutionPath);
        }
    }
}