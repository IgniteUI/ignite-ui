using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using Infragistics.ThemeExporter.Models;
using dotless.Core;
using System.IO;
using ThemeExporter.Models;
using System.Text;
using dotless.Core.configuration;
using System.Text.RegularExpressions;
using System.Configuration;

namespace Infragistics.ThemeExporter.Controllers
{
	public class ThemeExporterController : Controller
	{
		#region Members
		private ThemeExporterModel _model;
		#endregion

		public ActionResult ThemeExporter(string theme = "default")
		{
			string requestUrl = Request.Url.ToString().Replace(Request.Url.Scheme + ":", "").TrimEnd('/');
			string mainPageUrl = ConfigurationManager.AppSettings["MainThemeExporterUrl"];
			if (mainPageUrl == "" ||
				(mainPageUrl == requestUrl))
			{
				ThemeExporterModel model = ObjectFactory.CreateThemeExporterModel();
				model.InitModel(this.HttpContext);
				this._model = model;
				string sessionId = System.Web.HttpContext.Current.Session.SessionID;
				Session.Add(sessionId, "something");
				model.Theme = theme;
				model.CustomizedThemeDir = "~/igniteui/css/themes/bootstrap/" + theme;
				model.PageTitle = theme.Substring(0, 1).ToUpper() + theme.Substring(1) + " - " + Infragistics.ThemeExporter.Content.Strings.PageSEOTitle;
				return View(model);
			}
			else
			{
				return Redirect(mainPageUrl);
			}
		}

		public ActionResult Upload()
		{
			ThemeExporterModel model = ObjectFactory.CreateThemeExporterModel();
			model.PageTitle = Infragistics.ThemeExporter.Content.Strings.UploadPageTitle;
			model.InitModel(this.HttpContext);
			this._model = model;
			string sessionId = System.Web.HttpContext.Current.Session.SessionID;
			//if session not set go to home page so it would set the session
			if (Session[sessionId] == null)
			{
				return RedirectToAction("ThemeExporter");
			}
			model.UploadedThemeDirectory = "~/Temp/Uploads/" + sessionId;
			string FilePath = Server.MapPath(Url.Content(model.UploadedThemeDirectory + "/infragistics.theme.css"));
			model.FileExists = System.IO.File.Exists(FilePath);
			model.PageTitle = Infragistics.ThemeExporter.Content.Strings.UploadPageTitle;
			return View(model);
		}

		public ActionResult Download(string fileLocation, string themeName = "custom")
		{
			if (!System.IO.File.Exists(Server.MapPath(Url.Content(fileLocation))))
			{
				return RedirectToAction("Error");
			}
			byte[] fileBytes = System.IO.File.ReadAllBytes(Server.MapPath(Url.Content(fileLocation)));

			string fileName = fileLocation.Substring(fileLocation.LastIndexOf("/") + 1);
			fileName = fileName.StartsWith("infragistics") ? fileName : "infragistics." + fileName;

			//string theme;
			//add theme name if theme is from precompiled
			//if (fileLocation.Contains("igniteui"))
			//{
			//	theme = fileLocation.Split('/')[4] == "bootstrap" ? "default" : fileLocation.Split('/')[4];
			//}
			//else
			//{
			//	//parse first row from ~/temp/uploads/<sessionId>/finish/LESS/variables.less
			//	//first comment should be the title of the theme
			//	string sessionId = fileLocation.Split('/')[3];
			//	string location = fileLocation.Contains("finish") || fileLocation.Contains("bootstrap") ?
			//		"finish/LESS" : "custom";
			//	string variablesPath = Server.MapPath(Url.Content(
			//			String.Format("~/Temp/Uploads/{0}/{1}/variables.less", sessionId, location)
			//		));
			//	using (StreamReader reader = new StreamReader(variablesPath))
			//	{
			//		Regex titlePattern = new Regex(@"^(//\s*)(\w+)");
			//		string line = reader.ReadLine();
			//		Match match = titlePattern.Match(line);
			//		theme = match.Groups[2].Value;
			//		theme = String.IsNullOrEmpty(theme) ? "default" : theme.ToLower();
			//	}
			//}

			fileName = fileName.Substring(0, fileName.LastIndexOf(".")) + "." + themeName + fileName.Substring(fileName.LastIndexOf("."));

			return File(fileBytes, System.Net.Mime.MediaTypeNames.Application.Octet, fileName);
		}

		public ActionResult FileIsCreated(string sessionId)
		{
			Response.StatusCode = 200;
			return Content("{sessionId: '" + sessionId + "'}", "application/json");
		}

		public ActionResult Widgets(string theme = "default", bool preview = false)
		{
			string sessionId = System.Web.HttpContext.Current.Session.SessionID;
			ThemeExporterModel model = ObjectFactory.CreateThemeExporterModel();
			model.InitModel(this.HttpContext);
			this._model = model;
			model.Theme = theme;
			if (theme == "custom")
			{
				model.CustomizedThemeDir = "~/Temp/Uploads/" + sessionId + "/custom";
				//use default bootstrap.min.css
				model.Theme = "default";
			}
			else
			{
				if (preview)
				{
					model.CustomizedThemeDir = "~/Temp/Uploads/" + sessionId + "/custom";
				}
				else
				{
					model.CustomizedThemeDir = "~/igniteui/css/themes/" + (theme == "default" ? "bootstrap3" : "bootstrap3/" + theme);
				}
			}
			return PartialView(model);
		}

		public ActionResult Customize(bool continueToCustomize = false, bool fromPrecompiled = true, string precompiledTheme="default")
		{
			ThemeExporterModel model = ObjectFactory.CreateThemeExporterModel();
			model.InitModel(this.HttpContext);
			model.PageTitle = Infragistics.ThemeExporter.Content.Strings.CustomizePageTitle;
			this._model = model;
			string sessionId = System.Web.HttpContext.Current.Session.SessionID;
			string variablesPath = Server.MapPath(Url.Content("~/Temp/Uploads/" + sessionId + "/custom/variables.less"));
			string igniteuiVarsPath = Url.Content("~/IgniteUI/css/themes/bootstrap/LESS/variables-igniteui.less");
			string custimizedVariablesPath = Url.Content("~/Temp/Uploads/" + sessionId + "/custom/customizedVariables.less");
			//if session not set go to home page so it would set the session
			if (Session[sessionId] == null)
			{
				return RedirectToAction("ThemeExporter");
			}
			try
			{

				model.Theme = precompiledTheme == "" ? "custom" : precompiledTheme;
				if (continueToCustomize)
				{
					LessFile custimizedVariables = new LessFile(Server.MapPath(custimizedVariablesPath));
					model.FileForCustomization = custimizedVariables;
				}
				else
				{
					if(fromPrecompiled)
					{
						precompiledTheme = precompiledTheme == "default" ? "bootstrap" : precompiledTheme;
						string variablesFromPrecompiled = Url.Content(String.Format("~/IgniteUI/css/themes/{0}/LESS/variables.less", precompiledTheme));
						string customDir = Server.MapPath(Url.Content("~/Temp/Uploads/" + sessionId + "/custom"));
						if (!Directory.Exists(customDir))
						{
							Directory.CreateDirectory(customDir);
						}
						if (System.IO.File.Exists(variablesPath))
						{
							System.IO.File.SetAttributes(variablesPath, FileAttributes.Normal);
						}

						System.IO.File.Copy(Server.MapPath(variablesFromPrecompiled),
							variablesPath, true);

					}
					LessFile matchVars = new LessFile(Server.MapPath(igniteuiVarsPath));
					if (System.IO.File.Exists(variablesPath))
					{
						LessFile vars = new LessFile(variablesPath);
						LessFile newLess = new LessFile(matchVars, vars);
						model.FileForCustomization = newLess;
					}
					else
					{
						model.FileForCustomization = matchVars;
					}
				}
			}
			catch (Exception)
			{
				return Error();
			}

			return View(model);
		}

		[ActionName("CreateLess"), AcceptVerbs("POST")]
		public ActionResult CreateLess(string lessContent)
		{
			string sessionId = System.Web.HttpContext.Current.Session.SessionID;
			CompileCustomTheme(lessContent, sessionId);
			CopyAndZipThemeFiles(sessionId);
			return Json(new { fileLocation = String.Format("~/Temp/Uploads/{0}", sessionId) });
		}

		public ActionResult Preview(string lessContent, string themeName = "custom")
		{
			ThemeExporterModel model = ObjectFactory.CreateThemeExporterModel();
			model.InitModel(this.HttpContext);
			model.PageTitle = Infragistics.ThemeExporter.Content.Strings.PreviewPageTitle;
			this._model = model;
			string sessionId = System.Web.HttpContext.Current.Session.SessionID;
			//if session not set go to home page so it would set the session
			if (Session[sessionId] == null)
			{
				return RedirectToAction("ThemeExporter");
			}
			if (!CompileCustomTheme(lessContent, sessionId))
			{
				return Error();
			}

			CopyAndZipThemeFiles(sessionId);

			model.CustomizedThemeDir = "~/Temp/Uploads/" + sessionId;
			model.Theme = themeName;
			return View(model);
		}

		public ActionResult Help()
		{
			ThemeExporterModel model = ObjectFactory.CreateThemeExporterModel();
			model.InitModel(this.HttpContext);
			this._model = model;
			return View(model);
		}

		public ActionResult Error()
		{
			ThemeExporterModel model = ObjectFactory.CreateThemeExporterModel();
			model.InitModel(this.HttpContext);
			this._model = model;
			return View(model);
		}

		private bool CompileCustomTheme(string lessContent, string sessionId)
		{
			string customDir = Server.MapPath(Url.Content("~/Temp/Uploads/" + sessionId + "/custom"));
			if (!Directory.Exists(customDir))
			{
				Directory.CreateDirectory(customDir);
			}
			string variablesPath = customDir + @"\customizedVariables.less";
			if (System.IO.File.Exists(variablesPath))
			{
				System.IO.File.Delete(variablesPath);
			}
			try
			{
				Byte[] info = new UTF8Encoding(true).GetBytes(lessContent);
				using (System.IO.FileStream customizedVariables = System.IO.File.Create(variablesPath))
				{
					customizedVariables.Write(info, 0, info.Length);
				}

				//do compilation

				//read infragistics.theme.less
				string themeFolder = Server.MapPath(Url.Content("~/IgniteUI/css/themes/bootstrap/LESS"));
				string theme = themeFolder + @"\infragistics.theme.less";
				string frameworkLessPath = themeFolder + @"\framework.less";
				string igniteuiLessPath = themeFolder + @"\infragistics.igniteui.theme.less";

				string infragLessContent = System.IO.File.ReadAllText(theme);
				infragLessContent = infragLessContent.Replace("@import \"variables.less\";", String.Format("@import \"{0}\";", variablesPath));
				infragLessContent = infragLessContent.Replace("@import \"infragistics.igniteui.theme.less\";", String.Format("@import \"{0}\";", igniteuiLessPath));

				//read infragistics.jqueryui.theme.less
				string jqueryTheme = Server.MapPath(Url.Content("~/IgniteUI/css/themes/bootstrap/LESS/infragistics.jqueryui.theme.less"));
				string jqueryThemeContent = System.IO.File.ReadAllText(jqueryTheme);
				jqueryThemeContent = jqueryThemeContent.Replace("@import \"framework.less\";", String.Format("@import \"{0}\";", frameworkLessPath));
				infragLessContent = infragLessContent.Replace("@import \"infragistics.jqueryui.theme.less\";", jqueryThemeContent);

				//infragLessContent = String.Format("@import \"{0}\"; \r\n{1}", variablesPath, infragLessContent);
				var config = new DotlessConfiguration()
				{
					MinifyOutput = true,
					ImportAllFilesAsLess = true,
					CacheEnabled = false,
					DisableVariableRedefines = true,
					DisableUrlRewriting = true
				};
				string compiledCss = Less.Parse(infragLessContent, config);
				if (String.IsNullOrEmpty(compiledCss))
				{
					return false;
				}

				//create compiled css file
				using (FileStream compiledCssFile = System.IO.File.Create(String.Format("{0}/infragistics.theme.css", customDir)))
				{
					info = new UTF8Encoding(true).GetBytes(compiledCss);
					compiledCssFile.Write(info, 0, info.Length);
				}
			}
			catch(Exception)
			{
				return false;
			}
			return true;
		}

		private void CopyAndZipThemeFiles(string sessionId)
		{
			string sourcePath = Server.MapPath(Url.Content("~/IgniteUI/css/themes/bootstrap/images"));
			string targetPath = Server.MapPath(Url.Content("~/Temp/Uploads/" + sessionId + "/custom/images"));
			string customPath = Server.MapPath(Url.Content("~/Temp/Uploads/" + sessionId + "/custom"));

			string zipFile = Server.MapPath(Url.Content("~/Temp/Uploads/" + sessionId + "/theme.zip"));
			string zipLESSFile = Server.MapPath(Url.Content("~/Temp/Uploads/" + sessionId + "/LESS.zip"));

			string sourceLessPath = Server.MapPath(Url.Content("~/IgniteUI/css/themes/bootstrap/LESS"));
			string targetLessPath = Server.MapPath(Url.Content("~/Temp/Uploads/" + sessionId + "/custom/LESS"));

			//copy images folder
			ThemeExporterController.RecursiveCopy(sourcePath, targetPath);

			//copy LESS folder
			ThemeExporterController.RecursiveCopy(sourceLessPath, targetLessPath);

			string variablessLess = Server.MapPath(Url.Content("~/Temp/Uploads/" + sessionId + "/custom/LESS/variables.less"));

			if (System.IO.File.Exists(variablessLess))
			{
				System.IO.File.SetAttributes(variablessLess, FileAttributes.Normal);
			}

			System.IO.File.Copy(Server.MapPath(Url.Content("~/Temp/Uploads/" + sessionId + "/custom/customizedVariables.less")),
				variablessLess, true);

			if (System.IO.File.Exists(zipFile))
			{
				System.IO.File.Delete(zipFile);
			}
			System.IO.Compression.ZipFile.CreateFromDirectory(customPath, zipFile);

			if (System.IO.File.Exists(zipLESSFile))
			{
				System.IO.File.Delete(zipLESSFile);
			}
			System.IO.Compression.ZipFile.CreateFromDirectory(targetLessPath, zipLESSFile);
		}

		public static void RecursiveCopy(string sourcePath, string targetPath)
		{
			if (!System.IO.Directory.Exists(targetPath))
			{
				var stack = new Stack<Folders>();
				stack.Push(new Folders(sourcePath, targetPath));

				while (stack.Count > 0)
				{
					var folders = stack.Pop();
					Directory.CreateDirectory(folders.Target);
					foreach (var file in Directory.GetFiles(folders.Source, "*.*"))
					{
						string targetFile = Path.Combine(folders.Target, Path.GetFileName(file));
						if (System.IO.File.Exists(targetFile)) System.IO.File.Delete(targetFile);
						System.IO.File.Copy(file, targetFile);
					}

					foreach (var folder in Directory.GetDirectories(folders.Source))
					{
						stack.Push(new Folders(folder, Path.Combine(folders.Target, Path.GetFileName(folder))));
					}
				}

			}
		}
	}
}