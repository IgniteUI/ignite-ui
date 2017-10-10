#region using
using System;
using System.Text;
using System.Text.RegularExpressions;
#endregion

namespace Infragistics.ScriptCombiner.Models
{
	// static utility/help methods related to writing/reading/deleting files
	internal class FileUtils
	{
		#region WriteFile
		// write file with fileName and set its content from text
		internal static void WriteFile(string fileName, string text)
		{
			//try
			//{
				System.IO.FileStream fs = new System.IO.FileStream(fileName, System.IO.FileMode.Create);
				System.IO.StreamWriter writer = new System.IO.StreamWriter(fs, new UTF8Encoding(true)); //Set the encoding to UTF-8-BOM, because the minimized files are in the same.
				writer.Write(text);
				writer.Close();
				fs.Close();
			//}
			//catch(System.IO.IOException)
			//{
			//}
		}
		#endregion

		#region CopyFiles
		// copy single file from source to destinationRoot
		internal static bool CopyFile(string source, string destinationRoot, string destinationDir)
		{
			if (!System.IO.File.Exists(source))
				return false;
			if (!System.IO.Directory.Exists(destinationRoot))
			{
				System.IO.Directory.CreateDirectory(destinationRoot);
				System.IO.DirectoryInfo dirInfo = new System.IO.DirectoryInfo(destinationRoot);
				dirInfo.Attributes &= ~System.IO.FileAttributes.ReadOnly;
			}

			string destPath, fileName;
			destinationDir = System.IO.Path.Combine(destinationRoot, destinationDir);
			if (!System.IO.Directory.Exists(destinationDir))
				System.IO.Directory.CreateDirectory(destinationDir);

			fileName = System.IO.Path.GetFileName(source);
			destPath = System.IO.Path.Combine(destinationDir, fileName);

			System.IO.File.Copy(source, destPath, true);
			System.IO.FileInfo fileInfo = new System.IO.FileInfo(destPath);
			fileInfo.IsReadOnly = false;

			return true;
		}

		// copy files from source to destinationRoot with all children
		internal static bool CopyFiles(string source, string destinationRoot, string destinationDir)
		{
			if (!System.IO.Directory.Exists(source))
				return false;
			if (!System.IO.Directory.Exists(destinationRoot))
			{
				//System.Security.AccessControl.DirectorySecurity securityRules = new System.Security.AccessControl.DirectorySecurity();
				//securityRules.AddAccessRule(new System.Security.AccessControl.FileSystemAccessRule("", System.Security.AccessControl.FileSystemRights.FullControl, System.Security.AccessControl.AccessControlType.Allow));
				//System.IO.Directory.CreateDirectory(destinationRoot, securityRules);
				System.IO.Directory.CreateDirectory(destinationRoot);
				System.IO.DirectoryInfo dirInfo = new System.IO.DirectoryInfo(destinationRoot);
				dirInfo.Attributes &= ~System.IO.FileAttributes.ReadOnly;
			}
			destinationDir = System.IO.Path.Combine(destinationRoot, destinationDir);
			if (!System.IO.Directory.Exists(destinationDir))
				System.IO.Directory.CreateDirectory(destinationDir);
			string[] files = System.IO.Directory.GetFiles(source);
			// copy first level files
			foreach (string s in files)
			{
				CopyFile(s, destinationRoot, destinationDir);
			}
			string[] dirs = System.IO.Directory.GetDirectories(source);
			foreach (string dir in dirs)
			{
				string dirName = dir.Substring(dir.LastIndexOf(System.IO.Path.DirectorySeparatorChar) + 1);
				CopyFiles(dir, destinationDir, dirName);
			}
			return true;
		}
		#endregion

		#region GetFileContent
		// returns content of file
		internal static string GetFileContent(string fileName)
		{
			fileName = fileName.Replace('/', '\\');
			if (!System.IO.File.Exists(fileName))
				return "";
			System.IO.StreamReader reader = new System.IO.StreamReader(fileName);
			string text = reader.ReadToEnd();
            reader.Close();

            var sb = new StringBuilder();

            var amdSignStart = "(function(factory){if(typeof define===\"function\"&&define.amd){define([";
            var amdSignEnd = "(function($){";
            var license = ";(function(factory){if(typeof define===\"function\"&&define.amd){define([\"jquery\"],factory)}else{factory(jQuery)}})(function($){$(document).ready(function(){var wm=$(\"#__ig_wm__\").length>0?$(\"#__ig_wm__\"):$(\"<div id='__ig_wm__'></div>\").appendTo(document.body);wm.css({position:\"fixed\",bottom:0,right:0,zIndex:1e3}).addClass(\"ui-igtrialwatermark\")})});";
			//License string changed in 17.2.
			var license2 = ";(function(factory){if(typeof define===\"function\"&&define.amd){define(\"watermark\",[\"jquery\"],factory)}else{factory(jQuery)}})(function($){$(document).ready(function(){var wm=$(\"#__ig_wm__\").length>0?$(\"#__ig_wm__\"):$(\"<div id='__ig_wm__'></div>\").appendTo(document.body);wm.css({position:\"fixed\",bottom:0,right:0,zIndex:1e3}).addClass(\"ui-igtrialwatermark\")})});";
			// M.P. 228723 and 229249 The Trial file infragistics.datachart_verticalcategory.js has a new line before "wm.css({position:"fixed",bottom:0,right:0,zIndex:1e3}).addClass("ui-igtrialwatermark")})})(jQuery);"
            if (text.Contains(";\nwm.css"))
            {
                text = text.Replace(";\nwm.css", ";wm.css");
            }

			bool hasAMDDeclarations = Regex.IsMatch(text, @"\(function\s*\(factory\)\s*\{[\s\S]*?\(function\s*\((\$?)\)\s*\{");
			if (hasAMDDeclarations)
			{
				//That file has some strange AMD dependencies and behaviour that we could not detect
				if (fileName.EndsWith("infragistics.documents.core_openxml.js"))
				{
					return text;
				}

				//Replace last newline symbol, since it can interfere with finding the license at the end of the file
				var lastNewLine = text.LastIndexOf("\n");
				if (lastNewLine >= 0)
				{
					text = text.Substring(0, lastNewLine) + text.Substring(lastNewLine + 1);
				}

				var newEndIndex = text.IndexOf(license) > 0 ? text.IndexOf(license) : text.IndexOf(license2);
				var jqueryStr = "(jQuery)";
				bool hasLicence = newEndIndex >= 0;

				//Remove license first
				if (hasLicence)
				{
					text = text.Substring(0, newEndIndex);
				}

				//Remove amd declaration from the file
				text = Regex.Replace(text, @"\(function\s*\(factory\)\s*\{[\s\S]*?\(function\s*\((\$?)\)\s*\{", "(function ($) {");

				//See if this file is minimized, for later logic. Minimized files does not contain incode comments
				var isMinimized = !Regex.Match(text, @"\}\)\)\;\s*\/\/\s*REMOVE_FROM_COMBINED_FILE.*").Success;

				//Replace all remaining declaration for things that need to be removed from combined file
				text = Regex.Replace(text, @"\}\)\)\;\s*\/\/\s*REMOVE_FROM_COMBINED_FILE.*", "})($);");

				//If the text ends with (jQuery), replace it with ($). This is after we removed the license at the end
				if (text.LastIndexOf(jqueryStr) + jqueryStr.Length == text.Length)
				{
					text = text.Replace(jqueryStr, "($);");
					sb.Append(text);
				}
				else if (isMinimized)
				{
					if (text.EndsWith(";"))
					{
						text = text.Substring(0, text.Length - 1) + "($);";
					}
					else
					{
						text = text + "($)";
					}
					sb.Append(text);
				}
				else
				{
					sb.Append(text);
				}

				//Append license back if we removed one earlier
				if (hasLicence)
				{
					sb.Append(license);
				}
			}
            return sb.Length > 0 ? sb.ToString() : text;
		}
		#endregion

		#region EnsureThemeFiles
		// ensure that theme files are copied, if not then copy all files for required theme from resources
		internal static void EnsureThemeFiles(string theme, ThemeElement[] themeContent, string pathTemp, string pathResources)
		{
			if ("none".Equals(theme) || string.IsNullOrEmpty(theme))
				return;
			string path = System.IO.Path.Combine(pathTemp, "css", "themes");
			string resPath = System.IO.Path.Combine(pathResources, "css", "themes");
			for (int i = 0; i < themeContent.Length; i++)
			{
				//Only .css or .less files can be specified, other types for examples images should be in their own folder.
				if(themeContent[i] is ThemeFile)
				{
					ThemeFile file = themeContent[i] as ThemeFile;
					string sourcePath = System.IO.Path.Combine(resPath, file.FileDest);
					if (!System.IO.File.Exists(sourcePath))
					{
						int startInd = file.FileDest.LastIndexOf("/") == -1 ? 0 : file.FileDest.LastIndexOf("/") + 1;
						var folderName = file.FileDest.Substring(0, startInd - 1);
						var fileName = file.FileDest.Substring(startInd);
						var dirs = System.IO.Directory.GetDirectories(pathResources, folderName, System.IO.SearchOption.AllDirectories);
						if (dirs.Length == 0)
						{
							throw new Exception("Server should have directory \"" + sourcePath + "\"");
						}
						sourcePath = System.IO.Path.Combine(dirs[0], fileName);
					}
					FileUtils.CopyFile(sourcePath, path, theme);
				}
				else if (themeContent[i] is ThemeFolder)
				{
					ThemeFolder folder = themeContent[i] as ThemeFolder;
					string sourcePath = System.IO.Path.Combine(resPath, folder.Name);
					if (!System.IO.Directory.Exists(sourcePath))
					{
						int startInd = folder.Name.LastIndexOf("/") == -1 ? 0 : folder.Name.LastIndexOf("/") + 1;
						var folderName = folder.Name.Substring(startInd);
						var dirs = System.IO.Directory.GetDirectories(pathResources, folderName, System.IO.SearchOption.AllDirectories);
						if (dirs.Length == 0) {
							throw new Exception("Server should have directory \"" + sourcePath + "\"");
						}
						sourcePath = dirs[0];
					}
					FileUtils.CopyFiles(sourcePath, path, folder.Name);
				}
				
			}
		}
		#endregion

		#region WriteZipFile
		// write zip file to cache directory and write/update local file which keeps expiration-date-flag
		internal static string WriteZipFile(bool exists, string pathCache, string zipFileName, string pathTemp)
		{
			string cachePath = System.IO.Path.Combine(pathCache, zipFileName);
			//try
			//{
				// write local expiration-date file
				string timeStamp = DateTime.Now.Ticks.ToString();
				string expirationPath = System.IO.Path.Combine(pathCache, ScriptCombinerModel.CACHE_EXPIRATION_FILE_NAME);
				FileUtils.WriteFile(expirationPath, timeStamp);
				if (!exists)
				{
					//System.IO.Compression.ZipFile.CreateFromDirectory(pathTemp, cachePath, System.IO.Compression.CompressionLevel.Optimal, false);
					Ionic.Zip.ZipFile zip = new Ionic.Zip.ZipFile();
					AddToZip(pathTemp, pathTemp.Length + 1, zip);
					zip.Save(cachePath);

				}
				return cachePath;
			//}
			//catch(System.IO.IOException)
			//{
			//}
			return null;
		}
		private static void AddToZip(string dir, int rootLength, Ionic.Zip.ZipFile zip)
		{
			string[] files = System.IO.Directory.GetFiles(dir);
			int len = files.Length;
			while (len-- > 0)
			{
				string file = files[len], path = file;
				path = path.Substring(0, path.LastIndexOf(System.IO.Path.DirectorySeparatorChar));
				zip.AddFile(file, path.Length > rootLength ? path.Substring(rootLength).Replace('\\', '/') : string.Empty);
			}
			string[] dirs = System.IO.Directory.GetDirectories(dir);
			len = dirs.Length;
			while (len-- > 0)
			{
				AddToZip(dirs[len], rootLength, zip);
			}
		} 
		#endregion

		#region DeleteExpiredCache
		// update file with global expiration date
		// delete all child directories/files which expiration dates passed
		internal static void DeleteExpiredCache(string pathCacheRoot)
		{
			string[] dirs = System.IO.Directory.Exists(pathCacheRoot) ? System.IO.Directory.GetDirectories(pathCacheRoot) : null;
			int len = dirs == null ? 0 : dirs.Length;
			if (len == 0)
				return;
			long time;
			long now = DateTime.Now.Ticks;
			string txt;
			// global expiration-date file
			string expirationPath = System.IO.Path.Combine(pathCacheRoot, ScriptCombinerModel.CACHE_EXPIRATION_FILE_NAME);
			if (!System.IO.File.Exists(expirationPath))
			{
				// write initial global expiration-date file
				FileUtils.WriteFile(expirationPath, now.ToString());
				return;
			}
			txt = System.IO.File.ReadAllText(expirationPath);
			long cacheExpiration = Utils.GetCacheExpirationTime();
			if (long.TryParse(txt, out time)) if (now - time < cacheExpiration)
				return;
			// update content of global expiration-date file
			FileUtils.WriteFile(expirationPath, now.ToString());
			while (len-- > 0)
			{
				// local expiration-date file
				expirationPath = System.IO.Path.Combine(dirs[len], ScriptCombinerModel.CACHE_EXPIRATION_FILE_NAME);
				if (System.IO.File.Exists(expirationPath))
				{
					txt = System.IO.File.ReadAllText(expirationPath);
					// condition to delete expired directory/files
					if (long.TryParse(txt, out time)) if (now - time > cacheExpiration)
					{
						//try
						//{
							System.IO.Directory.Delete(dirs[len], true);
						//}
						//catch(System.IO.IOException)
						//{
						//}
					}
				}
			}
		}
		#endregion

		#region CheckCache
		// returns true if zipFileName file in pathCache already exists.
		// if file not exists, then new pathCache directory is created
		internal static bool CheckCache(string pathCacheRoot, string pathCache, string zipFileName)
		{
			//try
			//{
				if (!System.IO.Directory.Exists(pathCacheRoot))
					System.IO.Directory.CreateDirectory(pathCacheRoot);
				if (System.IO.Directory.Exists(pathCache))
				{
					string[] files = System.IO.Directory.GetFiles(pathCache);
					int len = files == null ? 0 : files.Length;
					while (len-- > 0)
						if (files[len].IndexOf(zipFileName) >= 0)
							return true;
					return false;
				}
				System.IO.Directory.CreateDirectory(pathCache);
			//}
			//catch(System.IO.IOException)
			//{
			//}
			return false;
		}
		#endregion
	}
}
