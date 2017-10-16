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
using System.Text.RegularExpressions;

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
			string lessFolder = String.Format("{0}/finish/LESS", sessionDirectory);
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
					DirectoryInfo themeFolder = serverMain.GetDirectories(@"IgniteUI\css\themes\bootstrap3\default", SearchOption.AllDirectories)[0];
					DirectoryInfo modulesFolder = themeFolder.GetDirectories("modules", SearchOption.TopDirectoryOnly)[0];
					DirectoryInfo images = themeFolder.GetDirectories("images", SearchOption.TopDirectoryOnly)[0];

					FileInfo infragLess = themeFolder.GetFiles("infragistics.theme.less", SearchOption.TopDirectoryOnly)[0];
					FileInfo frameworkLessPath = themeFolder.GetFiles("framework.less", SearchOption.TopDirectoryOnly)[0];
					FileInfo igniteVariablesLessPath = themeFolder.GetFiles("ignite-ui-variables.less", SearchOption.TopDirectoryOnly)[0];
					FileInfo igniteMixinsLessPath = themeFolder.GetFiles("mixins.less", SearchOption.TopDirectoryOnly)[0];
					FileInfo iconsStylesCssPath = themeFolder.GetFiles("icons-styles.css", SearchOption.TopDirectoryOnly)[0];
					FileInfo igniteuiModulesLessPath = modulesFolder.GetFiles("modules.less", SearchOption.TopDirectoryOnly)[0];

					//Move uploaded variables temp file into the bootstrap folder
					File.Move(filePath, newPath);

					/* ---------------------- Combine Less Files --------------------- */
					string infragLessContent = System.IO.File.ReadAllText(infragLess.FullName);
					infragLessContent = infragLessContent.Replace("@import \"variables.less\";", System.IO.File.ReadAllText(newPath));
					infragLessContent = infragLessContent.Replace("@import \"framework.less\";", System.IO.File.ReadAllText(frameworkLessPath.FullName));
					infragLessContent = infragLessContent.Replace("@import \"ignite-ui-variables\";", System.IO.File.ReadAllText(igniteVariablesLessPath.FullName));
					infragLessContent = infragLessContent.Replace("@import \"mixins.less\";", System.IO.File.ReadAllText(igniteMixinsLessPath.FullName));

					//Remove icon-styles temporary because it is css type. We will add it manually later
					infragLessContent = infragLessContent.Replace("@import (css)\"icons-styles.css\";", "");

					//Compile module since it is separated in multiple less files for each control
					string modulesContent = System.IO.File.ReadAllText(igniteuiModulesLessPath.FullName);
					string importPattern = "\".*?\"";
					Regex r = new Regex(importPattern);
					MatchCollection m = r.Matches(modulesContent);
					for (int i = 0; i < m.Count; i++)
					{
						string modulePath = modulesFolder.FullName + "\\" + m[i].Value.Replace("\"", "").Replace("/", "\\");
						string moduleContent = System.IO.File.ReadAllText(modulePath);
						modulesContent = modulesContent.Replace("@import " + m[i].Value + ";", moduleContent);
					}
					infragLessContent = infragLessContent.Replace("@import \"modules/modules.less\";", modulesContent);

					var config = new DotlessConfiguration()
					{
						MinifyOutput = true,
						ImportAllFilesAsLess = true,
						CacheEnabled = false,
						DisableVariableRedefines = true,
						DisableUrlRewriting = true
					};
					string compiledCss = Less.Parse(infragLessContent, config);

					//Add icon styles content that we removed the @import for it.
					string iconStylesContent = System.IO.File.ReadAllText(iconsStylesCssPath.FullName);
					compiledCss = iconStylesContent + compiledCss;
					/* ---------------------- End Combine Less Files --------------------- */

					if (!Directory.Exists((String.Format("{0}/finish", sessionDirectory))))
					{
						Directory.CreateDirectory((String.Format("{0}/finish", sessionDirectory)));
					}

					FileStream compiledCssFile = File.Create(String.Format("{0}/{1}/finish/infragistics.theme.css", e.FolderPath, session));
					Byte[] info = new UTF8Encoding(true).GetBytes(compiledCss);
					compiledCssFile.Write(info, 0, info.Length);
					compiledCssFile.Close();

					/* ---------------------- Create final full Folder --------------------- */
					ThemeExporterController.RecursiveCopy(themeFolder.FullName, String.Format("{0}/finish/theme", sessionDirectory));
					/* ---------------------- End Create final full Folder --------------------- */

					/* ---------------------- Create final LESS Folder --------------------- */
					if (!Directory.Exists(lessFolder))
					{
						Directory.CreateDirectory(lessFolder);
					}

					string[] lessFiles =
						{
							@"\framework.less",
							@"\ignite-ui-variables.less",
							@"\infragistics.theme.less",
							@"\mixins.less",
							@"\variables.less"
						};

					for (int index = 0; index < lessFiles.Length; index++)
					{
						System.IO.File.Copy(themeFolder.FullName + lessFiles[index], lessFolder + lessFiles[index], true);
					}
					ThemeExporterController.RecursiveCopy(modulesFolder.FullName, String.Format("{0}/finish/LESS/modules", sessionDirectory));

					if (System.IO.File.Exists(variablessLess))
					{
						System.IO.File.SetAttributes(variablessLess, FileAttributes.Normal);
					}
					System.IO.File.Copy(newPath, variablessLess, true);
					/* ---------------------- End Create final LESS Folder --------------------- */

					//zip whole theme and less folder
					string zipFullFile = String.Format("{0}/theme.zip", sessionDirectory);
					string zipLESSFile = String.Format("{0}/LESS.zip", sessionDirectory);

					if (System.IO.File.Exists(zipFullFile))
					{
						System.IO.File.Delete(zipFullFile);
					}
					System.IO.Compression.ZipFile.CreateFromDirectory(String.Format("{0}/finish/theme", sessionDirectory), zipFullFile);

					if (System.IO.File.Exists(zipLESSFile))
					{
						System.IO.File.Delete(zipLESSFile);
					}
					System.IO.Compression.ZipFile.CreateFromDirectory(lessFolder, zipLESSFile);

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
 