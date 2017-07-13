using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Web;
using Infragistics.Web.Mvc;
using dotless.Core;
using System.Text;
using System.Web.Routing;
using System.Web.Mvc;
using ThemeExporter.Models;
using dotless.Core.configuration;
using dotless.Core.Input;
using Infragistics.ThemeExporter.Controllers;


namespace ThemeExporter
{
	public class UploadConfig
	{
		public static void RegisterHandlers()
		{
			UploadProgressManager upm = UploadProgressManager.Instance;
			upm.AddFinishingUploadEventHandler("uploadMain", new EventHandler<UploadFinishingEventArgs>(UploadConfig.DeleteFile));
			// TODO should rename DeleteFile to something else

			upm.AddFinishingUploadEventHandler("uploadMain2", new EventHandler<UploadFinishingEventArgs>(UploadConfig.CreateEditors));

		}

		protected static void DeleteFile(object sender, UploadFinishingEventArgs e)
		{
			HttpCookieCollection col = System.Web.HttpContext.Current.Request.Cookies;
			string session = col["ASP.NET_SessionId"].Value;
			string filePath = String.Format("{0}{1}", e.FolderPath, e.TemporaryFileName);
			string newPath = String.Format("{0}{1}\\bootstrap\\variables.less", e.FolderPath, session);
			string sessionDirectory = String.Format("{0}/{1}", e.FolderPath, session);
			string variablessLess = String.Format("{0}/finish/LESS/variables.less", sessionDirectory);

			if (File.Exists(filePath))
			{
				try
				{
					if (Directory.Exists(String.Format("{0}/bootstrap", sessionDirectory)))
					{
						Directory.Delete(String.Format("{0}/bootstrap", sessionDirectory), true);
					}

					if (File.Exists(String.Format("{0}/infragistics.theme.css", sessionDirectory)))
					{
						File.Delete(String.Format("{0}/infragistics.theme.css", sessionDirectory));
						File.Delete(String.Format("{0}/infragistics.theme.less", sessionDirectory));
					}

					if (!Directory.Exists(sessionDirectory))
					{
						Directory.CreateDirectory(sessionDirectory);
					}
					if (!Directory.Exists(String.Format("{0}/{1}/bootstrap", e.FolderPath, session)))
					{
						Directory.CreateDirectory(String.Format("{0}/{1}/bootstrap", e.FolderPath, session));
					}

					DirectoryInfo di = new DirectoryInfo(e.FolderPath);
					DirectoryInfo serverMain = di.Parent.Parent;
					DirectoryInfo themeFolder = serverMain.GetDirectories(@"IgniteUI\css\themes\bootstrap", SearchOption.AllDirectories)[0];
					DirectoryInfo images = themeFolder.GetDirectories("images", SearchOption.TopDirectoryOnly)[0];

					DirectoryInfo lessFolder = themeFolder.GetDirectories("LESS", SearchOption.TopDirectoryOnly)[0];
					FileInfo infragLess = lessFolder.GetFiles("infragistics.theme.less", SearchOption.TopDirectoryOnly)[0];
					FileInfo frameworkLessPath = lessFolder.GetFiles("framework.less", SearchOption.TopDirectoryOnly)[0];
					FileInfo igniteuiLessPath = lessFolder.GetFiles("infragistics.igniteui.theme.less", SearchOption.TopDirectoryOnly)[0];
					
					//infragLess.CopyTo(String.Format("{0}/{1}/infragistics.theme.less", e.FolderPath, session));
					File.Move(filePath, newPath);

					//string infragLessContent = File.ReadAllText(String.Format("{0}/{1}/infragistics.theme.less", e.FolderPath, session));
					string infragLessContent = File.ReadAllText(infragLess.FullName);
					infragLessContent = infragLessContent.Replace("@import \"variables.less\";", String.Format("@import \"{0}\";", newPath));
					infragLessContent = infragLessContent.Replace("@import \"infragistics.igniteui.theme.less\";", String.Format("@import \"{0}\";", igniteuiLessPath.FullName));

					//read infragistics.jqueryui.theme.less
					FileInfo jqueryTheme = lessFolder.GetFiles("infragistics.jqueryui.theme.less", SearchOption.TopDirectoryOnly)[0];
					string jqueryThemeContent = System.IO.File.ReadAllText(jqueryTheme.FullName);
					jqueryThemeContent = jqueryThemeContent.Replace("@import \"framework.less\";", String.Format("@import \"{0}\";", frameworkLessPath.FullName));
					infragLessContent = infragLessContent.Replace("@import \"infragistics.jqueryui.theme.less\";", jqueryThemeContent);

					//Directory.SetCurrentDirectory(String.Format("{0}/{1}/", e.FolderPath, session));

					var config = new DotlessConfiguration()
					{
						MinifyOutput = true,
						ImportAllFilesAsLess = true,
						CacheEnabled = false,
						DisableVariableRedefines = true,
						DisableUrlRewriting = true
					};
					string compiledCss = Less.Parse(infragLessContent, config);

					if (!Directory.Exists((String.Format("{0}/finish", sessionDirectory))))
					{
						Directory.CreateDirectory((String.Format("{0}/finish", sessionDirectory)));
					}

					FileStream compiledCssFile = File.Create(String.Format("{0}/{1}/finish/infragistics.theme.css", e.FolderPath, session));
					Byte[] info = new UTF8Encoding(true).GetBytes(compiledCss);
					compiledCssFile.Write(info, 0, info.Length);
					compiledCssFile.Close();

					//copy images
					ThemeExporterController.RecursiveCopy(images.FullName, String.Format("{0}/finish/images", sessionDirectory));

					//copy less folder
					ThemeExporterController.RecursiveCopy(lessFolder.FullName, String.Format("{0}/finish/LESS", sessionDirectory));

					if (System.IO.File.Exists(variablessLess))
					{
						System.IO.File.SetAttributes(variablessLess, FileAttributes.Normal);
					}

					System.IO.File.Copy(newPath, variablessLess, true);

					//zip whole theme and less folder
					string zipFile = String.Format("{0}/bootstrap/theme.zip", sessionDirectory);
					string zipLESSFile = String.Format("{0}/bootstrap/LESS.zip", sessionDirectory);

					if (System.IO.File.Exists(zipFile))
					{
						System.IO.File.Delete(zipFile);
					}
					System.IO.Compression.ZipFile.CreateFromDirectory(String.Format("{0}/finish", sessionDirectory), zipFile);

					if (System.IO.File.Exists(zipLESSFile))
					{
						System.IO.File.Delete(zipLESSFile);
					}
					System.IO.Compression.ZipFile.CreateFromDirectory(lessFolder.FullName, zipLESSFile);

					//get directory of the new compiled css theme
					e.ServerMessage = string.Format("~/Temp/Uploads/{0}/", session);

				}
				catch (Exception)
				{

				}
			}
			e.Cancel = true;
		}

		protected static void CreateEditors(object sender, UploadFinishingEventArgs e)
		{
			HttpCookieCollection col = System.Web.HttpContext.Current.Request.Cookies;
			string session = col["ASP.NET_SessionId"].Value;
			string filePath = String.Format("{0}{1}", e.FolderPath, e.TemporaryFileName);
			string sessionDirectory = String.Format("{0}{1}", e.FolderPath, session);
			string newPath = String.Format("{0}{1}\\custom\\variables.less", e.FolderPath, session);
			DirectoryInfo di = new DirectoryInfo(e.FolderPath);
			DirectoryInfo serverMain = di.Parent.Parent;

			if (File.Exists(filePath))
			{
				try
				{
					DirectoryInfo sessionDI = new DirectoryInfo(sessionDirectory);
					if (Directory.Exists(sessionDirectory))
					{
						DeleteFilesInFolderRecursive(sessionDI, session);
					}
					else
					{
						sessionDI.Create();
					}
					if (!Directory.Exists(String.Format("{0}\\custom", sessionDirectory)))
					{
						sessionDI.CreateSubdirectory("custom");
					}

					File.Copy(filePath, newPath);
					File.Delete(filePath);

				}
				catch (Exception)
				{
				}
			}
			e.Cancel = true;
		}

		private static void DeleteFilesInFolderRecursive(DirectoryInfo baseDir, string sessionId)
		{
			baseDir.Attributes = FileAttributes.Normal;
			foreach (var childDir in baseDir.GetDirectories())
				DeleteFilesInFolderRecursive(childDir, sessionId);

			foreach (var file in baseDir.GetFiles())
			{
				file.IsReadOnly = false;
				file.Delete();
			}

			if (baseDir.Name != sessionId && baseDir.Name != "custom")
				baseDir.Delete(true);
		}
	}
}