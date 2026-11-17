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
using ThemeExporter.Models;
#endregion

namespace Infragistics.ThemeExporter.Models
{

	public class ThemeExporterModel : ViewModelBase
	{
		internal const string CULTURE_RESOURCES = "Resources";
		internal const string GROUPS_CONTAINER = "$.ig.loaderClass.locale";
		internal const string OUTPUT_FILE_NAME = "igniteui.<build_number>.custom";
		internal const string OUTPUT_MOBILE_FILE_NAME = "igniteui.<build_number>.mobile.custom";
		internal const string JS_FILE_NAME = "infragistics.js";
		internal const string JS_MOBILE_FILE_NAME = "infragistics.mobile.js";
		internal const string CSS_FILE_NAME = "infragistics.css";
		internal const string CSS_MOBILE_FILE_NAME = "infragistics.mobile.css";
		internal const string CACHE_EXPIRATION_FILE_NAME = "expiration.txt";

		#region Constructor
		public ThemeExporterModel()
            :base(ObjectFactory.CreateAppUrlHelper(), ObjectFactory.CreateMasterTableOfContents())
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
			this.PageTitle = Infragistics.ThemeExporter.Content.Strings.PageSEOTitle;
			this.PageDescription = Infragistics.ThemeExporter.Content.Strings.PageSEODescription;
			this.PageKeywords = Infragistics.ThemeExporter.Content.Strings.PageSEOKeywords;
			this.HeaderUpload = Infragistics.ThemeExporter.Content.Strings.HeaderUpload;
			this.ButtonUploadLabelTop = Infragistics.ThemeExporter.Content.Strings.ButtonUploadLabelTop;
			this.ButtonUploadLabelBottom = Infragistics.ThemeExporter.Content.Strings.ButtonUploadLabelBottom;
			this.UploadButtonLinkLabel = Infragistics.ThemeExporter.Content.Strings.UploadLinkButtonLabel;
			this.DownloadButtonLabel = Infragistics.ThemeExporter.Content.Strings.DownloadButtonLabel;
			this.CustomizeButtonLabel = Infragistics.ThemeExporter.Content.Strings.CustomizeButtonLabel;
			this.ButtonUploadCustomizeLabelTop = Infragistics.ThemeExporter.Content.Strings.ButtonUploadCustomizeLabelTop;
			this.ButtonUploadCustomizeLabelBottom = Infragistics.ThemeExporter.Content.Strings.ButtonUploadCustomizeLabelBottom;
			this.OwnBootstrapthemeQuestion = Infragistics.ThemeExporter.Content.Strings.OwnBootstrapthemeQuestion;
			this.NeedHelp = Infragistics.ThemeExporter.Content.Strings.NeedHelp;
			this.IgGrid = Infragistics.ThemeExporter.Content.Strings.IgGrid;
			this.IgEditors = Infragistics.ThemeExporter.Content.Strings.IgEditors;
			this.IgCombo = Infragistics.ThemeExporter.Content.Strings.IgCombo;
			this.IgTree = Infragistics.ThemeExporter.Content.Strings.IgTree;
			this.IgDialog = Infragistics.ThemeExporter.Content.Strings.IgDialog;
			this.IgDataChart = Infragistics.ThemeExporter.Content.Strings.IgDataChart;
			this.HeaderPreview = Infragistics.ThemeExporter.Content.Strings.HeaderPreview;
			this.ContinueCustomizeButton = Infragistics.ThemeExporter.Content.Strings.ContinueCustomizeButton;
			this.CustomizeThemeHeader = Infragistics.ThemeExporter.Content.Strings.CustomizeThemeHeader;
			this.PreviewButtonLabel = Infragistics.ThemeExporter.Content.Strings.PreviewButtonLabel;
			this.BackButtonLabel = Infragistics.ThemeExporter.Content.Strings.BackButtonLabel;
			this.ResetTodefaultsButtonLabel = Infragistics.ThemeExporter.Content.Strings.ResetTodefaultsButtonLabel;
			this.LessVariablesHeader = Infragistics.ThemeExporter.Content.Strings.LessVariablesHeader;
			this.CustomizeLessVarsParagraph = Infragistics.ThemeExporter.Content.Strings.CustomizeLessVarsParagraph;
			this.NeedHelpHeader = Infragistics.ThemeExporter.Content.Strings.NeedHelpHeader;
			this.WhatIsLessLabel = Infragistics.ThemeExporter.Content.Strings.WhatIsLessLabel;
			this.HelpInformation = Infragistics.ThemeExporter.Content.Strings.HelpInformation;
			this.ErrorHeader = Infragistics.ThemeExporter.Content.Strings.ErrorHeader;
			this.ErrorContent = Infragistics.ThemeExporter.Content.Strings.ErrorContent;
			this.GettingStartedTitle = Infragistics.ThemeExporter.Content.Strings.GettingStartedTitle;
			this.DefaultThemeTitle = Infragistics.ThemeExporter.Content.Strings.DefaultThemeTitle;
			this.DefaultThemeDescription = Infragistics.ThemeExporter.Content.Strings.DefaultThemeDescription;
			this.SuperheroThemeTitle = Infragistics.ThemeExporter.Content.Strings.SuperheroThemeTitle;
			this.SuperheroThemeDescription = Infragistics.ThemeExporter.Content.Strings.SuperheroThemeDescription;
			this.FlatlyThemeTitle = Infragistics.ThemeExporter.Content.Strings.FlatlyThemeTitle;
			this.FlatlyThemeDescription = Infragistics.ThemeExporter.Content.Strings.FlatlyThemeDescription;
			this.YetiThemeTitle = Infragistics.ThemeExporter.Content.Strings.YetiThemeTitle;
			this.YetiThemeDescription = Infragistics.ThemeExporter.Content.Strings.YetiThemeDescription;
			this.NeedHelpLabel = Infragistics.ThemeExporter.Content.Strings.NeedHelpLabel;
			this.PreviewDescription = Infragistics.ThemeExporter.Content.Strings.PreviewDescription;
			this.ErrorMessage = Infragistics.ThemeExporter.Content.Strings.ErrorMessage;
			this.BadFileExtensionErrorDetail = Infragistics.ThemeExporter.Content.Strings.BadFileExtensionErrorDetail;
			this.GetStartedByUpload = Infragistics.ThemeExporter.Content.Strings.GetStartedByUpload;
			this.WholeTheme = Infragistics.ThemeExporter.Content.Strings.WholeTheme;
			this.LessCssAndImages = Infragistics.ThemeExporter.Content.Strings.LessCssAndImages;
			this.JustLess = Infragistics.ThemeExporter.Content.Strings.JustLess;
			this.JustCss = Infragistics.ThemeExporter.Content.Strings.JustCss;


		}
		#endregion

		#region Props
		public string Locale { get; set; }

		public Dictionary<string, string> Locales { get; set; }

		public string UserValue { get; set; }

		internal HttpContextBase HttpContext { get; set; }

		public string HeaderUpload { get; set; }
		public string ButtonUploadLabelTop { get; set; }
		public string ButtonUploadLabelBottom { get; set; }
		public string ButtonUploadCustomizeLabelTop { get; set; }
		public string ButtonUploadCustomizeLabelBottom { get; set; }
		public string UploadButtonLinkLabel { get; set; }
		public string DownloadButtonLabel { get; set; }
		public string CustomizeButtonLabel { get; set; }
		public string OwnBootstrapthemeQuestion { get; set; }
		public string NeedHelp { get; set; }
		public string IgGrid { get; set; }
		public string IgEditors { get; set; }
		public string IgCombo { get; set; }
		public string IgTree { get; set; }
		public string IgDialog { get; set; }
		public string IgDataChart { get; set; }
		public string HeaderPreview { get; set; }
		public string ContinueCustomizeButton { get; set; }
		public string CustomizeThemeHeader { get; set; }
		public string PreviewButtonLabel { get; set; }
		public string BackButtonLabel { get; set; }
		public string ResetTodefaultsButtonLabel { get; set; }
		public string LessVariablesHeader { get; set; }
		public string CustomizeLessVarsParagraph { get; set; }
		public string NeedHelpHeader { get; set; }
		public string WhatIsLessLabel { get; set; }
		public string HelpInformation { get; set; }
		public string ErrorHeader { get; set; }
		public string ErrorContent { get; set; }
		public string GettingStartedTitle { get; set; }
		public string DefaultThemeTitle { get; set; }
		public string DefaultThemeDescription { get; set; }
		public string SuperheroThemeTitle { get; set; }
		public string SuperheroThemeDescription { get; set; }
		public string FlatlyThemeTitle { get; set; }
		public string FlatlyThemeDescription { get; set; }
		public string YetiThemeTitle { get; set; }
		public string YetiThemeDescription { get; set; }
		public string NeedHelpLabel { get; set; }
		public string PreviewDescription { get; set; }
		public string ErrorMessage { get; set; }
		public string BadFileExtensionErrorDetail { get; set; }
		public string GetStartedByUpload { get; set; }
		public string WholeTheme { get; set; }
		public string LessCssAndImages { get; set; }
		public string JustLess { get; set; }
		public string JustCss { get; set; }


		public string Theme { get; set; }
		public string UploadedThemeDirectory { get; set; }
		public bool DirectoryExists { get; set; }
		public bool FileExists { get; set; }
		public LessFile FileForCustomization { get; set; }
		public string CustomizedThemeDir { get; set; }

		#endregion

		#region InitModel
		internal void InitModel(HttpContextBase httpContext)
		{
			string userValue = this.UserValue;
			this.HttpContext = httpContext;
			//this.InitTheme();
			this.Locale = System.Globalization.CultureInfo.CurrentUICulture.TwoLetterISOLanguageName;
			//this.AuthSerializedCdnCode = httpContext.Request.Form["AuthSerializedCdnCode"];
		}
		#endregion
	}

}