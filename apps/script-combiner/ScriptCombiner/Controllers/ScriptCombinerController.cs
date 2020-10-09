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
using System.Net.Http;
using System.Threading.Tasks;
using System.Security.Claims;
using IdentityModel.Client;
using System.IdentityModel.Claims;
using System.IdentityModel.Tokens.Jwt;
using IdentityModel;
using System.IO;
#endregion

namespace Infragistics.ScriptCombiner.Controllers
{
	[Authorize]
	public class ScriptCombinerController : Controller
	{
		#region Members
		private ScriptCombinerModel _model;
		#endregion

		#region ActionResult
		// raised on initial load
		public async Task<ActionResult> ScriptCombiner()
		{
			string requestUrl = Request.Url.ToString().Replace(Request.Url.Scheme + ":", "").TrimEnd('/');
			string mainPageUrl = ConfigurationManager.AppSettings["MainScriptCombinerUrl"];
			string[] allVersions = new string[] { };
			if (mainPageUrl == "" ||
				(mainPageUrl == requestUrl))
			{
				ScriptCombinerModel model = ObjectFactory.CreateScriptCombinerModel();
				model.InitModel(this.HttpContext);
				this._model = model;
				IList<EligibleProduct> allEligibleProducts = await GetEligibleProductsAsync(model);
				IList<EligibleProduct> igniteUIEligibleProducts = GetEligibleIgniteUIProducts(allEligibleProducts);
				string resourcesPath = Utils.GetResourcesPath();
				resourcesPath = System.IO.Path.Combine(resourcesPath, "Release");
				allVersions = Directory.GetDirectories(resourcesPath)
							.Select(Path.GetFileName)
							.ToArray();
				if (igniteUIEligibleProducts.Count > 0) {
					foreach(string version in allVersions)
                    {
						ProductVersion newVersion = new ProductVersion();
						newVersion.VersionNumber = version;
						newVersion.Description = "20" + version;
						model.productVersions.Add(newVersion);
					}
					model.productVersions = model.productVersions.OrderByDescending(x => x.VersionNumber).ToList();
				}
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

		//Mapped to route http(s)://{domain}/signout-oidc
		[HttpGet]
		[AllowAnonymous]
		public ActionResult LogoutFrontChannel(string sid)
		{
			//Verify session id matches current session
			var cp = (ClaimsPrincipal)User;
			if (sid != null && cp.HasClaim("sid", sid))
			{
				//Any additional cleanup before removing cookie

				//Remove Site Cookie
				Request.GetOwinContext().Authentication.SignOut("Cookies");
			}
			return new EmptyResult();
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

		//Client Factory
		public static class APIClientFactory
		{
			static string ApiBaseAddress => ConfigurationManager.AppSettings.Get("ApiBaseAddress");
			static string IdsTokenEndpoint => ConfigurationManager.AppSettings.Get("IdsTokenEndpoint");
			static string IdsClientId => ConfigurationManager.AppSettings.Get("IdsApiClientId");
			static string IdsClientSecret => ConfigurationManager.AppSettings.Get("IdsApiClientSecret");
			static string IdsScope => ConfigurationManager.AppSettings.Get("IdsApiScopes");

			public static async Task<HttpClient> CreateApiClientAsync()
			{
				using (var idsClient = new HttpClient())
				{
					//Request access token
					var tokenResponse = await idsClient.RequestClientCredentialsTokenAsync(
						new ClientCredentialsTokenRequest()
						{
							Address = IdsTokenEndpoint,
							ClientId = IdsClientId,
							ClientSecret = IdsClientSecret,
							Scope = IdsScope
						});
					if (tokenResponse.IsError)
					{
						return null;
					}

					//Create api client
					var apiClient = new HttpClient();
					apiClient.SetBearerToken(tokenResponse.AccessToken);
					apiClient.Timeout = TimeSpan.FromMinutes(1);
					apiClient.BaseAddress = new Uri(ApiBaseAddress);

					return apiClient;
				}
			}
		}

		//Customer's Product Eligibility Retrieval
		public async Task<IList<EligibleProduct>> GetEligibleProductsAsync(ScriptCombinerModel model)
		{
			var identity = Request.GetOwinContext().Authentication.User.Identity;
			string userAccountId = ((ClaimsIdentity)identity).Claims.FirstOrDefault(c => c.Type == JwtClaimTypes.Subject)?.Value;

			using (var client = await APIClientFactory.CreateApiClientAsync())
			{
				if (client == null)
					return null;
				using (var apiResponse = await client.GetAsync($"api/v1/UserAccounts/{userAccountId}/EligibleProducts?excludeExpired=true"))
				{
					if (!apiResponse.IsSuccessStatusCode)
						return null;
					var json = await apiResponse.Content.ReadAsStringAsync();
					var eligibleProducts = Newtonsoft.Json.JsonConvert.DeserializeObject<IList<EligibleProduct>>(json);
					//Return only products with User role
					return eligibleProducts?.Where(p => p.UserRoles?.Contains("User") ?? false).ToList();
				}
			}
		}

		public IList<EligibleProduct> GetEligibleIgniteUIProducts(IList<EligibleProduct> allProducts)
		{
			List<EligibleProduct> igniteUIProducts = new List<EligibleProduct>();
			string[] validProductCodes = new string[] { "40", "B1", "B2", "B3" };
			foreach (EligibleProduct product in allProducts)
            {
				string productCode = product.Product.Number.Substring(0, 2);
				foreach(string code in validProductCodes)
                {
					if(code == productCode)
                    {
						igniteUIProducts.Add(product);
                    }
                }
            }
			return igniteUIProducts;
		}
	}
}
