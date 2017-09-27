#region using
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using Infragistics.ScriptCombiner.Models;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories;
using IgniteUI.SamplesBrowser.Application.Model;
using Infragistics.ScriptCombiner.Content;
using System.Globalization;
using System.Configuration;
#endregion

namespace Infragistics.ScriptCombiner.Controllers
{
	public class ScriptCombinerController : Controller
	{
		#region Members
		private ScriptCombinerModel _model;
		#endregion

		#region ActionResult
		// raised on initial load
		public ActionResult ScriptCombiner()
		{
			string requestUrl = Request.Url.ToString().Replace(Request.Url.Scheme + ":", "").TrimEnd('/');
			string mainPageUrl = ConfigurationManager.AppSettings["MainScriptCombinerUrl"];
			if (mainPageUrl == "" ||
				(mainPageUrl == requestUrl))
			{
				ScriptCombinerModel model = ObjectFactory.CreateScriptCombinerModel();
				model.InitModel(this.HttpContext);
				this._model = model;
				return View(model);
			}
			else
			{
				return Redirect(mainPageUrl);
			}
		}

		// raised when user requested combined files
		[HttpPost]
		public ActionResult ScriptCombiner(ScriptCombinerModel model, string returnUrl)
		{
            //try
            //{
                string userValue = model.UserValue;
                this._model = model;
                // "mobile" is flag from client, which was set when explicit postback was triggered after click/toggle the "mobile/desktop" button
                if (!string.IsNullOrEmpty(userValue) && userValue.StartsWith("mobile"))
                {
                    // format: "mobile:X:Y", where X can be "r" or "t" (release/trial), and Y is version
                    string[] fields = userValue.Split(':');
                    model.UserVersion = fields[2];
                    model.IsUserValid = fields[1].Equals("r");
                    model.IsTrial = !model.IsUserValid;
                    model.UserValue = userValue = null;
                }
                model.InitModel(this.HttpContext);
                // ":vchange" is suffix-flag from client, which was set when explicit postback was triggered after "version" change by SELECT.id="version"
                if (userValue == null || userValue.LastIndexOf(":vchange") + 8 == userValue.Length)
                    return View(model);
                bool exists = model.CheckCache();
                if (!exists)
                    model.WriteTemporaryFiles();
                string filePath = model.WriteZipFile(exists);
                if (string.IsNullOrEmpty(filePath))
                    return View(model);
					try
					{
						string userName = model.UserNameValue;
						string userVersion = string.IsNullOrEmpty(userName) ? null : ProductVersion.GetSupportedVersionFromISKey(model.UserVersion, CultureInfo.CurrentCulture).VersionNumber;
						if (!string.IsNullOrEmpty(userVersion))
						{
							string productCode = System.Configuration.ConfigurationManager.AppSettings["ProductCode"];
							if (string.IsNullOrEmpty(productCode))
								productCode = "40";
							Infragistics.ScriptCombiner.CustomerService.CustomerServiceClient client = new CustomerService.CustomerServiceClient();
                            client.TrackDownloadActivityByProductVersionAndType(userName, productCode, userVersion, CustomerService.ProductInstallerTypes.ScriptCombiner, "1C3ABDA9-DCD3-E011-AB51-0050568A4049");
						}
					}
					catch(Exception)
					{
                    
					}
                return File(filePath, "application/zip", System.IO.Path.GetFileName(filePath));                
            //}
            //catch (Exception ex)
            //{
            //    Elmah.ErrorSignal.FromCurrentContext().Raise(ex);
            //    return View("ScriptCombiner", model);
            //}
		}
		#endregion

		#region Dispose
		// delete temporary files
		protected override void Dispose(bool disposing)
		{
			if (this._model != null)
				this._model.DeleteTemporaryFiles();
			base.Dispose(disposing);
		}
		#endregion
	}
}
