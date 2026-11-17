using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace IgniteUI.SamplesBrowser.BuildHelper
{
    static internal class BuildHelperConfig
    {
        public const string MetaDataPath = "App_Data\\metadata\\";
        public const string HtmlSamplePath = "HtmlSamples\\";
        public const string ControllersPath = "Controllers\\";
        public const string ViewsPath = "Views\\";
        public static string DemosPath = string.Format("{0}\\",DemosFolderName);
        public const string DemosFolderName = "demos";
        public const string DefaultCulture = "EN";
        public const string ComponentXmlName = "component.xml";
        public const string Key = "Key";
        public const string Value = "Value";
        public const string Language = "Language";
        public const string LocalizedContent = "LocalizedContent";
        public const string LocalizedSampleString = "LocalizedSampleString";
        public const string ServerRuntime = "ServerRuntime";
        public const string ASPNETRuntime = "ASPNETMVC";
        public const string XmlTitle = "Title";
        public const string XmlName = "Name";
        public const string XmlDescription = "Description";
        public const string IndexPage = "index.html";
        public const string ComponentIndexPage = "component-index.html";
        public const string ComponentListPlaceholder = "$$(REPLACE_COMPONENT_LINKS)";
        public const string ComponentNamePlaceholder = "$$(Component_Name)";
        public const string ComponentDescriptionPlaceholder = "$$(Component_Description)";
        public const string ComponentApiDocUrlFormat = "http://help.infragistics.com/jQuery/2014.1/{0}";
        public const string ComponentApiDocUrlPlaceholder = "$$(Component_API_Url)";
        public const string ComponentForumNumberlPlaceholder = "$$(Component_ForumNumber)";
        public const string ComponentSampleListPlaceholder = "$$(Component_Sample_List)";
        public const string ComponentHelpPagePlaceholder = "$$(Component_HelpPage)";
        public const string ComponentImageUrlPlaceholder = "$$(Component_Image_Url)";
        public const string JsPath = "js\\";
        public static string ModelsPath = "Models\\";
        public static string JsMetadataFile = MetaDataPath + "js.xml";
        public static string ModelsMetadataFile = MetaDataPath + "models.xml";
        public static string DataFilesPath = "data-files";
        
        public static string ClientRuntime = "ClientRuntime";
        
    }
}
