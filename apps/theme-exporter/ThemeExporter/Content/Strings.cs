using System.Globalization;
using System.Resources;

namespace Infragistics.ThemeExporter.Content
{
    /// <summary>
    /// The page's strings, from Strings.resx and Strings.ja.resx, in the current UI culture. Written by hand in place of the
    /// MVC 5 project's designer files: one property per string; keep it in step with the .resx files.
    /// </summary>
    public static class Strings
    {
        private static readonly ResourceManager Resources = new ResourceManager("Infragistics.ThemeExporter.Content.Strings", typeof(Strings).Assembly);

        private static string Get(string name) => Resources.GetString(name, CultureInfo.CurrentUICulture);

        public static string ApiReference => Get("ApiReference");
        public static string BackButtonLabel => Get("BackButtonLabel");
        public static string BadFileExtensionErrorDetail => Get("BadFileExtensionErrorDetail");
        public static string ButtonUploadCustomizeLabelBottom => Get("ButtonUploadCustomizeLabelBottom");
        public static string ButtonUploadCustomizeLabelTop => Get("ButtonUploadCustomizeLabelTop");
        public static string ButtonUploadLabelBottom => Get("ButtonUploadLabelBottom");
        public static string ButtonUploadLabelTop => Get("ButtonUploadLabelTop");
        public static string CompileFailed => Get("CompileFailed");
        public static string ContinueCustomizeButton => Get("ContinueCustomizeButton");
        public static string CustomBuild => Get("CustomBuild");
        public static string CustomizeButtonLabel => Get("CustomizeButtonLabel");
        public static string CustomizeLessVarsParagraph => Get("CustomizeLessVarsParagraph");
        public static string CustomizePageTitle => Get("CustomizePageTitle");
        public static string CustomizeText => Get("CustomizeText");
        public static string CustomizeThemeHeader => Get("CustomizeThemeHeader");
        public static string DataChartSubtitle => Get("DataChartSubtitle");
        public static string DataChartTitle => Get("DataChartTitle");
        public static string DataChartYAxesTitle => Get("DataChartYAxesTitle");
        public static string DefaultThemeDescription => Get("DefaultThemeDescription");
        public static string DefaultThemeTitle => Get("DefaultThemeTitle");
        public static string DownloadButtonLabel => Get("DownloadButtonLabel");
        public static string DownloadTrial => Get("DownloadTrial");
        public static string ErrorContent => Get("ErrorContent");
        public static string ErrorHeader => Get("ErrorHeader");
        public static string ErrorMessage => Get("ErrorMessage");
        public static string FileTooLarge => Get("FileTooLarge");
        public static string FlatlyThemeDescription => Get("FlatlyThemeDescription");
        public static string FlatlyThemeTitle => Get("FlatlyThemeTitle");
        public static string GetStartedByUpload => Get("GetStartedByUpload");
        public static string GettingStartedTitle => Get("GettingStartedTitle");
        public static string HeaderPreview => Get("HeaderPreview");
        public static string HeaderUpload => Get("HeaderUpload");
        public static string HelpInformation => Get("HelpInformation");
        public static string HelpTopics => Get("HelpTopics");
        public static string IgCombo => Get("IgCombo");
        public static string IgDataChart => Get("IgDataChart");
        public static string IgDialog => Get("IgDialog");
        public static string IgEditors => Get("IgEditors");
        public static string IgGrid => Get("IgGrid");
        public static string IgTree => Get("IgTree");
        public static string JustCss => Get("JustCss");
        public static string JustLess => Get("JustLess");
        public static string LessCssAndImages => Get("LessCssAndImages");
        public static string LessVariablesHeader => Get("LessVariablesHeader");
        public static string LinkWgoh => Get("LinkWgoh");
        public static string NeedHelp => Get("NeedHelp");
        public static string NeedHelpHeader => Get("NeedHelpHeader");
        public static string NeedHelpLabel => Get("NeedHelpLabel");
        public static string NoFile => Get("NoFile");
        public static string OpenDialogLabel => Get("OpenDialogLabel");
        public static string OwnBootstrapthemeQuestion => Get("OwnBootstrapthemeQuestion");
        public static string PageSEODescription => Get("PageSEODescription");
        public static string PageSEOKeywords => Get("PageSEOKeywords");
        public static string PageSEOTitle => Get("PageSEOTitle");
        public static string PreviewButtonLabel => Get("PreviewButtonLabel");
        public static string PreviewDescription => Get("PreviewDescription");
        public static string PreviewPageTitle => Get("PreviewPageTitle");
        public static string ProductBarTitle => Get("ProductBarTitle");
        public static string RefusedVariables => Get("RefusedVariables");
        public static string ResetTodefaultsButtonLabel => Get("ResetTodefaultsButtonLabel");
        public static string Samples => Get("Samples");
        public static string SiteName => Get("SiteName");
        public static string SuperheroThemeDescription => Get("SuperheroThemeDescription");
        public static string SuperheroThemeTitle => Get("SuperheroThemeTitle");
        public static string UploadLinkButtonLabel => Get("UploadLinkButtonLabel");
        public static string UploadPageTitle => Get("UploadPageTitle");
        public static string WhatIsLessLabel => Get("WhatIsLessLabel");
        public static string WholeTheme => Get("WholeTheme");
        public static string YetiThemeDescription => Get("YetiThemeDescription");
        public static string YetiThemeTitle => Get("YetiThemeTitle");
    }
}
