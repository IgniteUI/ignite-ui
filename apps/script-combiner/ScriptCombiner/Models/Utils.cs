#region using
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion

namespace Infragistics.ScriptCombiner.Models
{
	// static utility/help generic methods
	internal class Utils
	{
		// Parse any strings in the Web.Config
		internal static string ParseAppKey(string key, string compareKey)
		{
			var value = "";
			if (key != null)
			{
				string[] vers = key.Split(';');
				foreach (String version in vers)
				{
					var currVers = version.Split(':');

					if (currVers.Length > 1 && currVers[0] == compareKey)
					{ value = currVers[currVers.Length - 1]; break; }
				}
			}

			return value;
		}

		#region GetJsFileName
		internal static string GetJsFileName(bool mobile)
		{
			return mobile ? ScriptCombinerModel.JS_MOBILE_FILE_NAME : ScriptCombinerModel.JS_FILE_NAME;
		}
		#endregion

		#region GetCsssFileName
		internal static string GetCssFileName(bool mobile)
		{
			return mobile ? ScriptCombinerModel.CSS_MOBILE_FILE_NAME : ScriptCombinerModel.CSS_FILE_NAME;
		}
		#endregion

		#region GetResourcesPath
		// name of directory which contains js/css/image resources with all subdirectories like Release/Trial, 13.2, etc.
		internal static string GetResourcesPath()
		{
			string path = System.Configuration.ConfigurationManager.AppSettings["resources_path"];
			if (string.IsNullOrEmpty(path))
				path = System.IO.Path.Combine(System.Web.HttpContext.Current.Server.MapPath(""), "Resources");
			return path;
		}
		#endregion

		#region GetOutputCachePath
		// name of directory which contains output zip files
		internal static string GetOutputCachePath()
		{
			string path = System.Configuration.ConfigurationManager.AppSettings["output_cache_path"];
			if (string.IsNullOrEmpty(path))
				path = System.IO.Path.Combine(System.Web.HttpContext.Current.Server.MapPath(""), "Cache");
			return path;
		}
		#endregion

		#region GetTempPath
		// name of directory which contains temporary files
		internal static string GetTempPath()
		{
			string path = System.Configuration.ConfigurationManager.AppSettings["temp_path"];
			if (string.IsNullOrEmpty(path))
				path = System.IO.Path.Combine(System.Web.HttpContext.Current.Server.MapPath(""), "Temp");
			return path;
		}
		#endregion

		#region GetDefaultVersion
		// get default/latest version of jQuery/IgniteUI
		internal static string GetDefaultVersion()
		{
			string version = System.Configuration.ConfigurationManager.AppSettings["default_version"];
			return string.IsNullOrEmpty(version) ? "14.1" : version;
		}
		#endregion

		#region IsUnderscoreInFileName
		// check if underscore should be used in output zip file name
		internal static bool IsUnderscoreInFileName()
		{
			string flag = System.Configuration.ConfigurationManager.AppSettings["use_underscore_in_file_name"];
			return !string.IsNullOrEmpty(flag) && flag.ToLowerInvariant().Equals("true");
		}
		#endregion

		#region IsShortVersionInFileName
		// check if output zip file name should contain short version
		internal static bool IsShortVersionInFileName()
		{
			string flag = System.Configuration.ConfigurationManager.AppSettings["use_short_version_in_file_name"];
			return !string.IsNullOrEmpty(flag) && flag.ToLowerInvariant().Equals("true");
		}
		#endregion

		#region GetCacheExpirationTime
		// get ticks of cache expiration time
		internal static long GetCacheExpirationTime()
		{
			string time = System.Configuration.ConfigurationManager.AppSettings["cache_expiration_time_span"];
			int days = 1, hours = 0, minutes = 0;
			if (!string.IsNullOrEmpty(time))
			{
				string[] fields = time.Split(',');
				int.TryParse(fields[0], out days);
				if (fields.Length > 1)
					int.TryParse(fields[1], out hours);
				if (fields.Length > 2)
					int.TryParse(fields[2], out minutes);
			}
			return new TimeSpan(days, hours, minutes, 0).Ticks;
		}
		#endregion

		#region GetOutputFileName
		// get name of output (zip) file
		internal static string GetOutputFileName(string loader, bool isMobile, string versionNumber)
		{
			string key = isMobile ? "Infragistics.Mobile.Loader " : "Infragistics.Web.Loader ";
			int iStart = loader.IndexOf(key) + key.Length;
			int iEnd = loader.IndexOf("\n", iStart);
			string defaultVersion = String.IsNullOrEmpty(versionNumber) ? Utils.GetDefaultVersion() : versionNumber;
			string version = null;
			if (iStart < key.Length + 3 || iStart > 100 || iEnd < iStart)
				version = defaultVersion;
			else
			{
				version = loader.Substring(iStart, iEnd - iStart).Replace("\r", "").Replace("\n", "").Trim();
				if (version.IndexOf("<build_number>") >= 0)
					version = defaultVersion;
			}
			if (Utils.IsShortVersionInFileName())
			{
				iStart = version.IndexOf('.');
				if (iStart > 1 && iStart + 1 > version.Length)
					version = version.Substring(0, iStart + 1);
			}
			string name = isMobile ? ScriptCombinerModel.OUTPUT_MOBILE_FILE_NAME : ScriptCombinerModel.OUTPUT_FILE_NAME;
			name = name.Replace("<build_number>", version);
			return name;
		}
		#endregion

		#region GetListProp
		// get list of properties related to item (coming from loader)
		internal static List<string> GetListProp(string item, string prop)
		{
			List<string> list = null;
			int iStart = item.IndexOf(prop);
			int iEnd = iStart > 0 ? item.IndexOf(']', iStart) : 0;
			if (iEnd > 0)
			{
				string[] props = item.Substring(iStart, iEnd - iStart).Split(',');
				int i = -1;
				while (++i < props.Length)
				{
					prop = props[i];
					iStart = prop.IndexOf('\'');
					iEnd = iStart >= 0 ? prop.IndexOf('\'', iStart + 1) : 0;
					if (iEnd > 0)
					{
						prop = prop.Substring(iStart + 1, iEnd - iStart - 1);
						if (list == null)
							list = new List<string>();
						list.Add(prop);
					}
				}
			}
			return list;
		}
		internal static List<string> GetDependencies(string item, string prop, SortedDictionary<string, Widget> widgets)
		{
			List<string> list = null;
			int iStart = item.IndexOf(prop);
			int iEnd = iStart > 0 ? item.IndexOf(']', iStart) : 0;
			if (iEnd > 0)
			{
				string[] props = item.Substring(iStart + prop.Length, iEnd - iStart).Split(new string[] { "{name" }, StringSplitOptions.None);
				int i = -1;
				while (++i < props.Length)
				{
					prop = props[i];
					List<string> parent = GetParent(prop, "parentWidget:");
					iStart = prop.IndexOf('\'');
					iEnd = iStart >= 0 ? prop.IndexOf('\'', iStart + 1) : 0;
					if (iEnd > 0)
					{
						prop = prop.Substring(iStart + 1, iEnd - iStart - 1);
						if (list == null)
						{
							list = new List<string>();
						}
						string val = prop;
						if (parent!=null && parent.Count > 0)
						{
							val = parent[0] + "_" + val;
						}

                        if (!AddDependencies(val, widgets, list))
                        {
                            list.Add(val);
                        }
					}
				}
			}
			return list;
		}

        static bool AddDependencies(string dep, SortedDictionary<string, Widget> widgets, List<string> list)
        {
            //check if current dependecy has a parent and populate the dependency with the proper name
            if (widgets.ContainsKey(dep))
            {
                Widget widget = widgets[dep];
                if (widget.Dependancies != null)
                {
                    widget.Dependancies.ForEach(d => AddDependencies(d, widgets, list));
                }

                if (widget.Parent != null && !dep.Contains(widget.Parent))
                {
                    dep = widget.Parent + "_" + dep;
                }
                if (!list.Contains(dep))
                {
                    list.Add(dep);
                }
                return true;
            }
            return false;
        }

		internal static List<string> GetParent(string item, string prop)
		{
			List<string> list = null;
			int iStart = item.IndexOf(prop);
			int iEnd = iStart > 0 ? item.IndexOf(']', iStart) : 0;
			if (iEnd > 0)
			{
				string[] props = item.Substring(iStart, iEnd - iStart).Split(',');
				int i = -1;
				while (++i < props.Length)
				{
					prop = props[i];
					iStart = prop.IndexOf('\'');
					iEnd = iStart >= 0 ? prop.IndexOf('\'', iStart + 1) : 0;
					if (iEnd == -1)
					{
						iEnd = prop.Length;
					}
					if (iEnd > 0)
					{
						prop = prop.Substring(iStart + 1, iEnd - iStart - 1);
						if (list == null)
							list = new List<string>();
						list.Add(prop);
					}
				}
			}
			return list;
		}

		#endregion

		#region CleanCssContent
		// reduce size of content (by 15--25%) for css file: remove lines, comments, etc.
		internal static string CleanCssContent(string css)
		{
			System.Text.StringBuilder str = new System.Text.StringBuilder(css);
			// remove comments
			// NOTE: search_fill_array+StringBuilder.Remove(i,length) is twice faster than string.Substring(0,i)+string.Substring(i+length)
			// That requires more coding, but if content is long, than replacements can take dozens/hundreds of milliseconds
			//
			// get array of start-end comment blocks (from string, because StringBuilder does not support IndexOf)
			List<int[]> comments = new List<int[]>();
			int iEnd = 1, iStart = 0;
			while (iEnd > 0 && (iStart = css.IndexOf("/*", iStart)) >= 0)
			{
				iEnd = css.IndexOf("*/", iStart + 1);
				if (iEnd > 0)
					comments.Add(new int[] { iStart, iEnd - iStart + 2 });
				iStart = iEnd + 1;
			}
			// remove comment blocks from builder starting from the end: otherwise, it will remove wrong blocks
			int i = comments.Count();
			while (i-- > 0)
				str.Remove(comments[i][0], comments[i][1]);
			// fix location of background images: from "../images/" to "./images/"
			// remove new lines, double spaces, etc.
			str.Replace("../images/", "images/").Replace("\n", "").Replace("\r", "").Replace("\t", "");
			str.Replace("  ", " ").Replace("  ", " ").Replace("; ", ";").Replace(" :", ":").Replace(": ", ":").Replace(" {", "{").Replace("} ", "}").Replace("{ ", "{").Replace(" }", "}");
			return str.ToString();
		}
		#endregion
	}
}
