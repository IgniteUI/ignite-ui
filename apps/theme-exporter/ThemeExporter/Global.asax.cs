using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Http;
using System.Web.Mvc;
using System.Web.Optimization;
using System.Web.Routing;

namespace ThemeExporter
{
	// Note: For instructions on enabling IIS6 or IIS7 classic mode, 
	// visit http://go.microsoft.com/?LinkId=9394801

	public class MvcApplication : System.Web.HttpApplication
	{
		protected void Application_Start()
		{
			AreaRegistration.RegisterAllAreas();

			FilterConfig.RegisterGlobalFilters(GlobalFilters.Filters);
			RouteConfig.RegisterRoutes(RouteTable.Routes);
			
			UploadConfig.RegisterHandlers();
		}

		protected void Session_End(object sender, EventArgs evts)
		{
			string sessionId = Session.SessionID;
			string sessionFolderPath = System.Web.Hosting.HostingEnvironment.ApplicationPhysicalPath + "Temp\\Uploads\\" + sessionId;
			try
			{
				if (System.IO.Directory.Exists(sessionFolderPath))
				{
					System.IO.Directory.Delete(sessionFolderPath, true);
				}
			}
			catch (Exception)
			{
			}
		}
	}
}