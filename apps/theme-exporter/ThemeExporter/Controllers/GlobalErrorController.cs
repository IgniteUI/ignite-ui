using Infragistics.IgniteUI.SamplesBrowser.Shared.ViewModels;
using Infragistics.ThemeExporter.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace Infragistics.ThemeExporter.Controllers
{
	public class GlobalErrorController : Controller
	{

		public ActionResult NotFound()
		{
			Config config = new Config();
			ResourceStrings resources = new ResourceStrings(config);
			FileSystem fileSystem = new FileSystem(config);
			AppUrlHelper pathHelper = new AppUrlHelper(fileSystem, resources);
			Error404ViewModel model = new Error404ViewModel(pathHelper, resources);
			return View(model);
		}

	}
}
