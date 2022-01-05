#region using
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Globalization;
using System.Web.Mvc;
using System.Web;
using System.Web.Security;
using System.Linq;
using Infragistics.IgniteUI.SamplesBrowser.Shared.ViewModels;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Enums;
using Newtonsoft.Json.Linq;
using System.Security.Cryptography;
using System.Text;
#endregion

namespace Infragistics.ScriptCombiner.Models
{
	public class ScriptCombinerModel : ViewModelBase
	{
		#region Members
		private SampleCode sampleCode;
		public SampleCode Code { get { return sampleCode; } set { sampleCode = value; } }
		private Dictionary<string, Widget> _userWidgets;
		private Dictionary<string, string> _groupsMap;
		private Dictionary<string, string> _descriptions;
		public List<ProductVersion> productVersions = new List<ProductVersion>();
		private string _userTheme;
		private ThemeElement[] _userThemeContent;
		private string _pathResources;
		private string _pathTemp;
		private string _pathCache;
		private string _pathCacheRoot;
		private string _zipFileName;
		private string _authSerializedCdnCode;
		private List<CdnCode> _authDeserializedCdnCode;

		// name of xxx.resx or xxx.ja.resx files
		internal const string CULTURE_RESOURCES = "Resources";
		internal const string GROUPS_CONTAINER = "$.ig.loaderClass.locale";
		internal const string DESCRIPTIONS_CONTAINER = "$.ig.loaderClass.locale.descriptions";
		internal const string OUTPUT_FILE_NAME = "igniteui.<build_number>.custom";
		internal const string OUTPUT_MOBILE_FILE_NAME = "igniteui.<build_number>.mobile.custom";
		internal const string JS_FILE_NAME = "infragistics.js";
		internal const string JS_MOBILE_FILE_NAME = "infragistics.mobile.js";
		internal const string CSS_FILE_NAME = "infragistics.css";
		internal const string CSS_MOBILE_FILE_NAME = "infragistics.mobile.css";
		internal const string CACHE_EXPIRATION_FILE_NAME = "expiration.txt";
		#endregion

		#region Constructor
		public ScriptCombinerModel()
			: base(ObjectFactory.CreateAppUrlHelper(), ObjectFactory.CreateMasterTableOfContents())
		{
			this.Locale = "en";
			this.Locales = new Dictionary<string, string>();
			this.Locales.Add("en", "English");
			this.Locales.Add("de", "German");
			this.Locales.Add("es", "Spanish");
			this.Locales.Add("fr", "French");
			this.Locales.Add("ja", "Japanese");
			this.Locales.Add("bg", "Bulgarian");
			this.Locales.Add("ru", "Russian");
			this.PageTitle = Infragistics.ScriptCombiner.Content.Strings.PageSEOTitle;
			this.PageDescription = Infragistics.ScriptCombiner.Content.Strings.PageSEODescription;
			this.PageKeywords = Infragistics.ScriptCombiner.Content.Strings.PageSEOKeywords;
		}
		#endregion

		#region InitTheme
		internal void InitTheme()
		{
			this.Themes = new Dictionary<string, ThemeElement[]>();
			bool mobile = this.IsMobile;
            float userVersion;
			this.Theme = mobile ? "ios6" : "infragistics";
			if (mobile)
			{
				this.Themes.Add(this.Theme, new ThemeElement[] { new ThemeFolder("iOS 6") });
				this.Themes.Add("ios", new ThemeElement[] { new ThemeFolder("iOS") });
				this.Themes.Add("android_holodark", new ThemeElement[] { new ThemeFolder("Android Holo Dark") });
				this.Themes.Add("android_hololight", new ThemeElement[] { new ThemeFolder("Android Holo Light") });
				this.Themes.Add("android_hololightdark", new ThemeElement[] { new ThemeFolder("Android Holo Light Dark") });
				this.Themes.Add("windowsphone_dark", new ThemeElement[] { new ThemeFolder("Windows Phone Dark") });
				this.Themes.Add("windowsphone_light", new ThemeElement[] { new ThemeFolder("Windows Phone Light") });
			}
			else
			{

				this.Themes.Add(this.Theme, new ThemeElement[] { new ThemeFolder("infragistics") });
				this.Themes.Add("infragistics2012", new ThemeElement[] { new ThemeFolder("infragistics2012") });
				this.Themes.Add("ios", new ThemeElement[] { new ThemeFolder("ios") });
				this.Themes.Add("metro", new ThemeElement[] { new ThemeFolder("metro") });
                userVersion = float.Parse(this.UserVersion, CultureInfo.InvariantCulture.NumberFormat);
				if (userVersion > 17.1)
				{
					//different structure in 17.2
					this.Themes.Add("bootstrap3", new ThemeElement[] { new ThemeFolder("bootstrap3/default") });
					this.Themes.Add("bootstrap4", new ThemeElement[] { new ThemeFolder("bootstrap4/default") });

					this.Themes.Add("flatly", new ThemeElement[] { new ThemeFolder("bootstrap3/flatly") });
					this.Themes.Add("superhero", new ThemeElement[] { new ThemeFolder("bootstrap3/superhero") });
					this.Themes.Add("yeti", new ThemeElement[] { new ThemeFolder("bootstrap3/yeti") });
				}
				else if (userVersion <= 17.1)
				{
					this.Themes.Add("bootstrap3", new ThemeElement[] {
						new ThemeFile("bootstrap3/infragistics.theme.css"),
						new ThemeFile("bootstrap3/infragistics.theme.less"),
						new ThemeFile("bootstrap3/variables.less"),
						new ThemeFolder("bootstrap3/_shared-styles"),
						new ThemeFolder("bootstrap3/images")
					});
					this.Themes.Add("bootstrap4", new ThemeElement[] { new ThemeFolder("bootstrap4") });
					this.Themes.Add("flatly", new ThemeElement[] {
						new ThemeFolder("bootstrap3/flatly"),
						new ThemeFolder("bootstrap3/_shared-styles")
					});

					this.Themes.Add("superhero", new ThemeElement[] {
						new ThemeFolder("bootstrap3/superhero"),
						new ThemeFolder("bootstrap3/_shared-styles")
					});
					this.Themes.Add("yeti", new ThemeElement[] {
						new ThemeFolder("bootstrap3/yeti"),
						new ThemeFolder("bootstrap3/_shared-styles")
					});
				}
				else
				{
					this.Themes.Add("bootstrap", new ThemeElement[] { new ThemeFolder("bootstrap") });
					this.Themes.Add("bootstrap4", new ThemeElement[] { new ThemeFolder("bootstrap4") });

					this.Themes.Add("flatly", new ThemeElement[] { new ThemeFolder("flatly") });
					this.Themes.Add("superhero", new ThemeElement[] { new ThemeFolder("superhero") });
					this.Themes.Add("yeti", new ThemeElement[] { new ThemeFolder("yeti") });
				}
				this.Themes.Add("none", new ThemeElement[] { });
			}
		}
		#endregion

		#region InitGroups
		internal void InitGroups()
		{
			int i = this.Groups.Count;
			if (i < 1)
				return;
			foreach (string key in this.Widgets.Keys)
			{
				Widget widget = this.Widgets[key];
				string groupName = widget.Group;
				if (string.IsNullOrEmpty(groupName) || !this.Groups.ContainsKey(groupName))
					groupName = this.LastGroupName;
				Dictionary<string, Widget> group = this.Groups[groupName];
				group.Add(key, widget);
			}
		}
		#endregion

		#region Props
		public string Locale { get; set; }

		public Dictionary<string, string> Locales { get; set; }

		public Dictionary<string, ThemeElement[]> Themes { get; set; }

		public ProductVersion CurrentTrialVersion { get; set; }

		public string UserValue { get; set; }

		public string Theme { get; set; }

		public ThemeElement[] ThemeContent { get; set; }

		public string UserVersion { get; set; }

		public Dictionary<string, Dictionary<string, Widget>> Groups { get; set; }

		public bool IsUserValid { get; set; }

		public bool IsTrial { get; set; }

		public bool IsMobile { get; set; }

		public string UserNameValue { get; set; }

		internal SortedDictionary<string, Widget> Widgets { get; set; }

		internal Dictionary<string, Widget> UserWidgets
		{
			get
			{
				return _userWidgets;
			}
		}

		internal string LastGroupName { get; set; }

		internal HttpContextBase HttpContext { get; set; }

		private Dictionary<string, string> GroupMap { get; set; }

		public string CurrentTrialCDNs { get; set; }

		/// <summary>
		/// The string from the client that represents the CDN code returned during authentication
		/// </summary>
		public string AuthSerializedCdnCode
		{
			get { return this._authSerializedCdnCode; }
			set
			{
				this._authSerializedCdnCode = value;
				this._authDeserializedCdnCode = null;
			}
		}

		/// <summary>
		/// A collection of objects representing the deserialized CDN code from client-side authentication
		/// </summary>
		public IEnumerable<CdnCode> AuthDeserializedCdnCode
		{
			get
			{
				if (string.IsNullOrEmpty(this.AuthSerializedCdnCode))
					return null;

				if (this._authDeserializedCdnCode == null)
				{
					this.DeserializeCdnCode();
				}

				return this._authDeserializedCdnCode;
			}
		}

		#endregion

		#region InitModel
		internal void InitModel(HttpContextBase httpContext)
		{
			string userValue = this.UserValue;
			this.HttpContext = httpContext;
			this.Locale = System.Globalization.CultureInfo.CurrentUICulture.TwoLetterISOLanguageName;
			this.AuthSerializedCdnCode = httpContext == null ? null : httpContext.Request.Form["AuthSerializedCdnCode"];
			if (userValue == null)
			{
				this.InitUserVersion();
				this.InitTheme();
			}
			else
			{
				this._userWidgets = new Dictionary<string, Widget>();
				this.IsTrial = true;
				// get values of theme=[0], locale=[1], trial=]
				string[] props = userValue.Substring(userValue.LastIndexOf(',') + 1).Split(':');
				if (props.Length > 4)
				{
					if (props[4].Length > 2)
					{
						this.UserVersion = props[4];
					}
					else if (string.IsNullOrEmpty(this.UserVersion))
					{
						this.UserVersion = Utils.GetDefaultVersion();
					}
					this.InitTheme();

					if (props[0].Length > 1 && this.Themes.ContainsKey(props[0]))
						this.Theme = props[0];
					this.ThemeContent = this.Themes[props[0]];
					if (this.Locales.ContainsKey(props[1]))
						this.Locale = props[1];
					this.IsTrial = props[2].Equals("t");

				}
			}

			this.CurrentTrialVersion = new ProductVersion();
			this.CurrentTrialVersion.VersionNumber = Utils.GetDefaultVersion();
			this.CurrentTrialVersion.Description = string.Format(Content.Strings.TrialVersion, this.CurrentTrialVersion.VersionNumber);
			//
			this._pathCacheRoot = Utils.GetOutputCachePath();
			//
			string resourcesPath = Utils.GetResourcesPath();
			string trialRelease = this.IsTrial ? "Trial" : "Release";
			resourcesPath = System.IO.Path.Combine(resourcesPath, trialRelease);
			if (!System.IO.Directory.Exists(resourcesPath))
			{
				throw new Exception("Server should have directory \"" + resourcesPath + "\"");
			}
			resourcesPath = System.IO.Path.Combine(resourcesPath, this.UserVersion);
			if (!System.IO.Directory.Exists(resourcesPath))
			{
				throw new Exception("Server should have directory \"" + resourcesPath + "\"");
			}
			if (this.IsMobile)
			{
				resourcesPath = System.IO.Path.Combine(resourcesPath, "mobile");
				if (!System.IO.Directory.Exists(resourcesPath))
				{
					throw new Exception("Server should have directory \"" + resourcesPath + "\"");
				}
			}
			this._pathResources = resourcesPath;
			//
			string loaderPath = this.IsMobile ? "infragistics.mobile.loader.js" : "infragistics.loader.js";
			string js = this.IsMobile ? "mobile/js" : "js";
			loaderPath = this.FindFilePath(this._pathResources, js, loaderPath);

			string loader = FileUtils.GetFileContent(loaderPath);
			this.Widgets = this.GetWidgets(loader, userValue);
			this.InitGroups();
			if (userValue != null)
			{
				ModelUtils.AddUserDependencies(this.Widgets, this._userWidgets);
			}

			sampleCode = new Infragistics.IgniteUI.SamplesBrowser.Shared.Entities.SampleCode();
			sampleCode.ControlPathID = "ScriptCombiner";
			sampleCode.SamplePathID = "ID";


			// TO DO move this code to the controller
			CdnCodeGenerator gen = new CdnCodeGenerator();

			// Validate that the selected version 
			if (!this.IsTrial && !this.ValidateUserVersion())
			{
				this.IsTrial = true;
				this.UserVersion = this.CurrentTrialVersion.VersionNumber;
			}

			//LicenseType licenseType = this.IsTrial ? LicenseType.Trial : LicenseType.Full;

			// don't think I need this
			//CurrentTrialCDNs = gen.GetCDNCode(this.CurrentTrialVersion.VersionNumber, IsMobile, LicenseType.Trial);
			sampleCode.FullHtml = gen.GetCDNCode(this);
		}

		private string FindFilePath(string mainPath, string subpath, string fileName)
		{
			string fullPath = System.IO.Path.Combine(mainPath, subpath, fileName);
			if (System.IO.File.Exists(fullPath))
			{
				return fullPath;
			}
			else
			{
				string locale = this.Locale == "en" || this.Locale == "ja" ? this.Locale : "en";
				fullPath = System.IO.Path.Combine(mainPath, locale, subpath, fileName);
				if (System.IO.File.Exists(fullPath))
				{
					return fullPath;
				}
				else
				{
					var files = System.IO.Directory.GetFiles(mainPath, fileName, System.IO.SearchOption.AllDirectories);
					if (files.Length == 0)
					{
						return "";
					}
					return files[0];
				}
			}
		}
		private string FindDirPath(string mainPath, string subpath)
		{
			string fullPath = System.IO.Path.Combine(mainPath, subpath);
			if (System.IO.Directory.Exists(fullPath))
			{
				return fullPath;
			}
			else
			{
				string locale = this.Locale == "en" || this.Locale == "ja" ? this.Locale : "en";
				fullPath = System.IO.Path.Combine(mainPath, locale, subpath);
				if (System.IO.Directory.Exists(fullPath))
				{
					return fullPath;
				}
				else
				{
					throw new Exception("Server should have directory \"" + fullPath + "\"");
				}
			}
		}

		/// <summary>
		/// Validates whether the current UserVersion is contained in the authenticated versions stored on the client after
		/// authentication
		/// </summary>
		/// <returns>Whether the UserVersion is licensed and authenticated</returns>
		private bool ValidateUserVersion()
		{
			if (this.AuthDeserializedCdnCode == null || this.UserVersion == null) return false;

			var validVersion = from c in this.AuthDeserializedCdnCode
							   where c.Version == this.UserVersion
							   select c;

			if (validVersion.Count() > 0 && validVersion.First().Version == this.UserVersion)
				return true;

			return false;
		}
		#endregion


		#region GetWidgets
		internal SortedDictionary<string, Widget> GetWidgets(string loader, string userValue)
		{
			string prop;
			int iStart;
			int iEnd;
			this._userTheme = this.Theme;
			this._userThemeContent = this.ThemeContent;
			this._groupsMap = new Dictionary<string, string>();
			if (!ModelUtils.InitGroupsMap(loader, this, this._groupsMap, this.Locale))
				return null;
			//this._descriptions = new Dictionary<string, string>();
			//ModelUtils.InitDescriptions(loader, this._descriptions);
			this._zipFileName = Utils.GetOutputFileName(loader, this.IsMobile, this.UserVersion);
			if (Utils.IsUnderscoreInFileName())
				this._zipFileName = this._zipFileName.Replace('.', '_');
			this._zipFileName += ".zip";
			// block which contains all items related to widget: "[{widget: 'xxx' }, { .. } ];"
			iStart = loader.IndexOf("widget:") + 7;
			iEnd = loader.IndexOf("];", iStart + 10);
			if (iStart < 7 || iEnd < 0)
				return null;
			loader = loader.Substring(iStart, iEnd - iStart);
			// array of "widget:" items
			string[] items = loader.Split(new string[] { "widget:" }, StringSplitOptions.None);
			int i = -1, iCount = items.Length;
			SortedDictionary<string, Widget> widgets = new SortedDictionary<string, Widget>();
			SortedDictionary<string, Widget> allWidgets = new SortedDictionary<string, Widget>();
			Widget widget, parent;
			bool exists;
			while (++i < iCount)
			{
				string desc = "";
				string item = items[i].Trim().Replace('"', '\'').Substring(1);
				iStart = item.IndexOf('\'');
				string name = item.Substring(0, iStart);
				if (name.IndexOf('*') > 0)
					continue;
				item = item.Substring(iStart);
				// check if (dummy) widget already was added as parent of child
				exists = widgets.ContainsKey(name);
				if (exists)
					widget = widgets[name];
				else
					widget = new Widget();
				widget.Description = ModelUtils.GetDescription(name, this.Locale);
				widget.Hidden = item.IndexOf("internal: true") > 0 || item.IndexOf("internal:true") > 0;
				widget.Index = i;
				// check if widget was selected by user
				widget.Checked = userValue != null && userValue.IndexOf("," + i + ",") >= 0;
				widget.Name = name;
				string lbl = name.IndexOf("ig") == 0 ? name.Substring(2) : name;
				if (lbl.Length > 2 && lbl.IndexOf("m") == 0 && char.IsUpper(lbl[1]))
					lbl = lbl.Substring(1);
				widget.Label = lbl;
				widget.Group = ModelUtils.GetGroup(item, this._groupsMap);
				iStart = item.IndexOf("parentWidget:");
				if (iStart >= 0)
				{
					iStart = item.IndexOf('\'', iStart);
					prop = item.Substring(iStart + 1, item.IndexOf('\'', iStart + 2) - iStart - 1);
					iEnd = prop.IndexOf(',');
					if (iEnd > 0)
						prop = prop.Substring(0, iEnd).Trim();
					widget.Parent = prop;
					if (widget.Parent != null && widget.Parent != "")
					{
						widget.Name = widget.Parent + "_" + name;
					}
					// check if parent was already added to widgets
					if (widgets.ContainsKey(prop))
					{
						parent = widgets[prop];
					}
					else
					{
						parent = new Widget();
						widgets.Add(prop, parent);
					}
					// check if Children of parent was already created
					if (parent.Children == null)
						parent.Children = new SortedList<string, Widget>();
					// add child widget
					if (!parent.Children.ContainsKey(name))
					{
						parent.Children.Add(name, widget);
					}

					if (!allWidgets.ContainsKey(name))
					{
						allWidgets.Add(name, widget);
					}
				}
				else
				{
					if (!exists)
					{
						widgets.Add(name, widget);
						allWidgets.Add(name, widget);
					}
				}
				widget.Dependancies = Utils.GetDependencies(item, "dependency:", allWidgets);
				if (userValue != null)
					ModelUtils.FillWidgetPropsForUser(widget, item, this._userWidgets);
			}
			return widgets;
		}
		#endregion

		#region CheckCache
		// returns true if requested file (combnination of selected widgets) already exists
		internal bool CheckCache()
		{
			SortedSet<int> indexes = new SortedSet<int>();
			foreach (Widget w in this._userWidgets.Values)
			{
				indexes.Add(w.Index);
			}
			// build cache-name for directory, which should be unique and which reflects all possible
			// combinations of version, trial/release, theme, locale and selected widgets
			// format of cache: UVxxxyyA##...a###...b###...c###....
			// where
			// U - "t" or "r" (trial or release)
			// V - version of IgniteUI without ".", examples: "13.2"->"132", "14.1"->"141"
			// xxx - first 2 and last characters of theme, examples: "infragistics"->"ins", "metro"->"meo"
			// yy - locale, examples: "en", "fr"
			// A - AMD is enabled or disabled, examples: "a", ""
			// # - module-ten of index of checked widget, examples: "3"->"3", "27"->"7", "50"->"0"
			// a,b,c,d,etc. - markers for first index in tens, examples for series of tens: "141518"->"a458", "313239"->"c129", "50525556"->"e0256"
			System.Text.StringBuilder cache = new System.Text.StringBuilder(this.IsTrial ? "t" : "r");
			cache.Append(this.UserVersion.Replace(".", ""));
			string theme = this.Theme;
			if (string.IsNullOrEmpty(theme))
				theme = "infragistics";
			cache.Append(theme[0]).Append(theme[theme.Length / 2]).Append(theme.Length / 3).Append(theme[theme.Length - 1]);
			cache.Append(this.Locale);
			int lastTen = 0;
			foreach (int i in indexes)
			{
				int currentTen = i / 10;
				// check if there was already index with current dozen
				if (lastTen < currentTen)
				{
					// keep character in range of "a..z"
					cache.Append((char)((int)'a' + (currentTen - 1) % 27));
					lastTen = currentTen;
				}
				cache.Append(i % 10);
			}

			string cacheStr = CalculateMD5Hash(cache.ToString());
			this._pathCache = System.IO.Path.Combine(this._pathCacheRoot, cacheStr);
			return FileUtils.CheckCache(this._pathCacheRoot, this._pathCache, this._zipFileName);
		}

		public string CalculateMD5Hash(string input)
		{
			MD5 md5 = System.Security.Cryptography.MD5.Create();
			byte[] inputBytes = System.Text.Encoding.ASCII.GetBytes(input);
			byte[] hash = md5.ComputeHash(inputBytes);

			StringBuilder sb = new StringBuilder();

			for (int i = 0; i < hash.Length; i++)
			{
				sb.Append(hash[i].ToString("X2"));
			}
			return sb.ToString();
		}
		#endregion

		#region WriteTemporaryFiles
		internal void WriteTemporaryFiles()
		{
			List<string> userScripts = new List<string>();
			List<string> userLocale = new List<string>();
			List<string> userCss = new List<string>();
			List<string> list;
			bool igUtil = false;
			//int insertIndex = 0;
			List<Widget> orderedWidgets = ModelUtils.BuildOrderedWidgets(this._userWidgets);
			int i = -1, iCount = orderedWidgets.Count;
			//
			while (++i < iCount)
			{
				Widget widget = orderedWidgets[i];
				list = widget.Scripts;
				if (list != null) foreach (string item in list)
					{
						if (!userScripts.Contains(item))
						{
							// ensure highest priority of igUtil
							// :get around bugs in current DV and new widgets, which may not set dependency on util, but depend on it:
							if (!igUtil && item.Equals("$path$/modules/infragistics.util.js"))
							{
								igUtil = true;
								//insertIndex++;
								userScripts.Insert(0, item);
							}
							// priority defined in dv widgets is wrong and messes order of files: do not use it
							//else if (widget.Priority && userScripts.Count > 0)
							//	userScripts.Insert(insertIndex, item);
							else
								userScripts.Add(item);
						}
					}
				list = widget.Locale;
				if (list != null) foreach (string item in list)
					{
						if (!userLocale.Contains(item))
						{
							// priority defined in dv widgets is wrong and messes order of files: do not use it
							//if (widget.Priority && userScripts.Count > 0)
							//	userLocale.Insert(0, item);
							//else
							userLocale.Add(item);
						}
					}
				list = widget.Css;
				if (list != null) foreach (string item in list)
					{
						if (!userCss.Contains(item))
							userCss.Add(item);
					}
			}
			string path = System.IO.Path.Combine(this._pathResources, "js", "modules", "i18n");
			string name, js = "";
			list = userLocale;
			if (list != null) foreach (string item in list)
				{
					name = item.Replace("$localePath$", path);
					name = name.Replace("$locale$", this.Locale).Replace("$regional$", this.Locale);
					if (!System.IO.File.Exists(name))
					{
						var fileName = item.Substring(item.LastIndexOf("/") + 1).Replace("$locale$", this.Locale).Replace("$regional$", this.Locale);
						var subPath = item.Substring(0, item.LastIndexOf("/")).Replace("$localePath$", System.IO.Path.Combine("js", "modules", "i18n"));
						name = this.FindFilePath(this._pathResources, subPath, fileName);
					}
					js += FileUtils.GetFileContent(name);
				}
			// write js file
			path = System.IO.Path.Combine(this._pathResources, "js");
			list = userScripts;
			if (list != null)
			{
				foreach (string item in list)
				{
					name = item.Replace("$path$", path);
					if (!System.IO.File.Exists(name))
					{
						var fileName = item.Substring(item.LastIndexOf("/") + 1);
						var subPath = item.Substring(0, item.LastIndexOf("/")).Replace("$path$", "js");
						name = this.FindFilePath(this._pathResources, subPath, fileName);
					}
					js += FileUtils.GetFileContent(name);
				}
				if (js.Length > 0)
				{
					js = "(function(factory){if(typeof define===\"function\"&&define.amd){define([\"jquery\",\"jquery-ui\"],factory)}else{factory(jQuery)}})(function($){" + js;
					js += "});";
				}
			}
			// ensure "temp" directory
			path = Utils.GetTempPath();
			if (!System.IO.Directory.Exists(path))
				System.IO.Directory.CreateDirectory(path);
			string userID = this.HttpContext.GetHashCode().ToString();
			this._pathTemp = System.IO.Path.Combine(path, userID);
			System.IO.Directory.CreateDirectory(this._pathTemp);
			FileUtils.WriteFile(System.IO.Path.Combine(this._pathTemp, Utils.GetJsFileName(this.IsMobile)), js);
			// write css file
			string css = "";
			path = System.IO.Path.Combine(this._pathResources, "css");
			list = userCss;
			if (list != null) foreach (string item in list)
				{
					name = item.Replace("$path$", path);
					if (!System.IO.File.Exists(name))
					{
						var fileName = item.Substring(item.LastIndexOf("/") + 1);
						var subPath = item.Substring(0, item.LastIndexOf("/")).Replace("$path$", "css");
						name = this.FindFilePath(this._pathResources, subPath, fileName);
					}
					css += FileUtils.GetFileContent(name);
				}
			// ensure "temp/css/structure" directory
			path = System.IO.Path.Combine(this._pathTemp, "css");
			System.IO.Directory.CreateDirectory(path);
			path = System.IO.Path.Combine(path, "structure");
			System.IO.Directory.CreateDirectory(path);
			css = Utils.CleanCssContent(css);
			FileUtils.WriteFile(System.IO.Path.Combine(path, Utils.GetCssFileName(this.IsMobile)), css);
			// ensure "temp/images" directory and all its child files/directories
			var cssStructureImagePath = System.IO.Path.Combine(this._pathResources, "css", "structure", "images");
			if (System.IO.Directory.Exists(cssStructureImagePath))
			{
				FileUtils.CopyFiles(cssStructureImagePath, path, "images");
			}
			else
			{
				cssStructureImagePath = this.FindDirPath(this._pathResources, System.IO.Path.Combine("css", "structure", "images"));
				FileUtils.CopyFiles(cssStructureImagePath, path, "images");
				var cssStructureFonts = this.FindDirPath(this._pathResources, System.IO.Path.Combine("css", "structure", "fonts"));
				if (System.IO.Directory.Exists(cssStructureFonts))
				{
					FileUtils.CopyFiles(cssStructureFonts, path, "fonts");
				}
			}
			// write theme files
			FileUtils.EnsureThemeFiles(this._userTheme, this._userThemeContent, this._pathTemp, this._pathResources);
		}
		#endregion

		#region WriteZipFile
		internal string WriteZipFile(bool exists)
		{
			return FileUtils.WriteZipFile(exists, this._pathCache, this._zipFileName, this._pathTemp);
		}
		#endregion

		#region DeleteTemporaryFiles
		internal void DeleteTemporaryFiles()
		{
			// initial load: delete expired cache files/directories
			if (this._userWidgets == null)
				FileUtils.DeleteExpiredCache(this._pathCacheRoot);
			// user requested to get combined files: delete temporary files
			else if (!string.IsNullOrEmpty(this._pathTemp))
			{
				System.IO.Directory.Delete(this._pathTemp, true);
				this._pathTemp = null;
			}
		}
		#endregion

		#region InitUserVersion
		private void InitUserVersion()
		{
			if (!this.IsUserValid)
			{
				this.IsUserValid = false;
				this.IsTrial = true;
				this.UserVersion = Utils.GetDefaultVersion();
			}
		}
		#endregion

		/// <summary>
		/// Populates the AuthDeserializedCdnCode property by parsing the AuthSerializedCdnCode property.
		/// </summary>
		private void DeserializeCdnCode()
		{
			this._authDeserializedCdnCode = new List<CdnCode>();

			JToken tokens = JToken.Parse(this._authSerializedCdnCode);
			JProperty property;
			CdnCode cdnCode;
			string propRuntime;

			foreach (var token in tokens)
			{
				cdnCode = new CdnCode();
				property = token as JProperty;

				// extract version from property name
				cdnCode.Version = property.Name.Substring(0, 4);

				// extract client runtime from property
				propRuntime = property.Name.Substring(4);
				cdnCode.ClientRuntime = propRuntime == "mobile" ? ClientRuntime.jQueryMobile : ClientRuntime.jQueryUI;

				cdnCode.Code = property.Value.ToString();

				this._authDeserializedCdnCode.Add(cdnCode);
			}

		}
	}
}
