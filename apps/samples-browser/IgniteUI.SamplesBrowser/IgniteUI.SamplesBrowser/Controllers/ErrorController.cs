using IgniteUI.SamplesBrowser.Application.Model;
using Infragistics.IgniteUI.SamplesBrowser.Shared.ViewModels;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Web;
using System.Web.Mvc;

namespace IgniteUI.SamplesBrowser.Controllers
{
	public class ErrorController : Controller
	{
		public ActionResult NotFound()
		{
			Config config = new Config();
			ResourceStrings resources = new ResourceStrings(config);
			FileSystemHelper fileSystem = new FileSystemHelper(config);
			AppUrlHelper pathHelper = new AppUrlHelper(fileSystem, resources);
			Error404ViewModel errorViewModel = new Error404ViewModel(pathHelper, resources);
			return new ViewResult
			{
				ViewName = "Error",
				ViewData = new ViewDataDictionary<CustomErrorViewModelBase>(errorViewModel)
			};
		}

		public ActionResult HttpError404()
		{
			return View("NotFound");
		}
		public ActionResult HttpError500()
		{
			return View("ServerError");
		}        

		// Shhh .. secret test method .. ooOOooOooOOOooohhhhhhhh
		public ActionResult ThrowError()
		{
			throw new NotImplementedException("Pew ^ Pew");
		}


	}
}
