using IgniteUI.SamplesBrowser.Application.Model;
using Infragistics.IgniteUI.SamplesBrowser.Shared.ViewModels;
using Microsoft.AspNetCore.Mvc;

namespace IgniteUI.SamplesBrowser.Controllers
{
	/// <summary>
	/// The error pages. MVC 5's CustomExceptionFilterAttribute and HttpException(404) are replaced by
	/// UseStatusCodePagesWithReExecute("/Error/{code}") and UseExceptionHandler("/Error/500") (Program.cs).
	/// </summary>
	public class ErrorController : Controller
	{
		private readonly AppUrlHelper _pathHelper;
		private readonly ResourceStrings _resources;

		public ErrorController(AppUrlHelper pathHelper, ResourceStrings resources)
		{
			_pathHelper = pathHelper;
			_resources = resources;
		}

		/// <summary>No route matched ({*url}).</summary>
		public new ActionResult NotFound()
		{
			return Status(404);
		}

		/// <summary>/Error/{code}: re-executed for 404 and other status codes, and for unhandled exceptions (500).</summary>
		public ActionResult Status(int code)
		{
			CustomErrorViewModelBase errorViewModel = code == 404
				? new Error404ViewModel(_pathHelper, _resources)
				: new Error500ViewModel(_pathHelper, _resources);
			Response.StatusCode = code == 404 ? 404 : 500;
			return View("Error", errorViewModel);
		}
	}
}
