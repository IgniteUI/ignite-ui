
namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories
{
    public static class XmlSchema
    {
        private static XmlElements _elements;
        private static XmlAttributes _attributes;
        private static XmlValues _values;

        public static XmlElements Elements { 
            get 
            {
                if (_elements == null)
                    _elements = new XmlElements();
                return _elements; 
            } 
        }

        public static XmlAttributes Attributes 
        { 
            get 
            {
                if (_attributes == null)
                    _attributes = new XmlAttributes();
                return _attributes; 
            } 
        }
        
        public static XmlValues Values 
        { 
            get 
            { 
                if (_values == null)
                    _values = new XmlValues();
                return _values;
            } 
        }
    }

    public class XmlElements
    {
        public readonly string Title = "Title";
		public readonly string Description = "Description";
		public readonly string ShortDescription = "ShortDescription";
        public readonly string PageDescription = "PageDescription";
        public readonly string PageKeywords = "PageKeywords";
        public readonly string Tags = "Tags";
        public readonly string ServerRuntime = "ServerRuntime";
        public readonly string ClientRuntime = "ClientRuntime";
        public readonly string Name = "Name";
        public readonly string Toc = "TOC";
        public readonly string Header = "Header";
        public readonly string Subheader = "Subheader";
        public readonly string Component = "Component";
        public readonly string Sample = "Sample";
        public readonly string AspNetController = "ASPNETController";
        public readonly string AspNetAction = "ASPNETAction";
        public readonly string RedirectToSample = "RedirectToSample";
        public readonly string LocalizedContent = "LocalizedContent";
        public readonly string LocalizedSampleString = "LocalizedSampleString";
        public readonly string HelpLinks = "HelpLinks";
        public readonly string ImageLink = "ImageLink";
        public readonly string ApplicationSamples = "ApplicationSamples";
        public readonly string IconImage = "IconImage";
        public readonly string ClientApiUrl = "ClientApiUrl";
        public readonly string HelpPageName = "HelpPageName";
        public readonly string ForumNumber = "ForumNumber";
        public readonly string Status = "Status";
        public readonly string Videos = "Videos";
        public readonly string YouTubeVideos = "YouTubeVideos";
        public readonly string HelpTopic = "HelpTopic";
        public readonly string IsResponsive = "IsResponsive";
        public readonly string IsFullPostBack = "IsFullPostBack";
        public readonly string JsFiddle = "JsFiddle";
        public readonly string IsFeatureComponent = "IsFeatureComponent";
        public readonly string Structure = "Structure";
        public readonly string Section = "Section";
        public readonly string CodeExample  = "CodeExample";
		public readonly string TabbedCodeSample = "TabbedCodeSample";
        public readonly string Block = "Block";
        public readonly string Paragraph = "Paragraph";
        public readonly string RunningSample = "RunningSample";
        public readonly string TabbedCode = "TabbedCode";
        public readonly string FullCode = "FullCode";
        public readonly string Content = "Content";
        public readonly string Samples = "Samples";
        public readonly string ControlGroup = "ControlGroup";
        public readonly string MinSampleSize = "MinSampleSize";
        public readonly string SampleGroup = "SampleGroup";
        public readonly string HtmlContent = "HtmlContent";
        public readonly string TocGroup = "TocGroup";
        public readonly string Link = "Link";
        public readonly string PageContentBlock = "PageContentBlock";
        public readonly string HelpContent = "HelpContent";
        public readonly string CodeSnippet = "CodeSnippet";
        public readonly string ExcludeFromZip = "ExcludeFromZip";
        public readonly string ApiLink = "ApiLink";
        public readonly string IsOSS = "IsOSS";
        public readonly string OSSSampleUrl = "OSSSampleUrl";
    }

    public class XmlAttributes
    {
        public readonly string CopyTargetTitleAndDescription = "CopyTargetTitleAndDescription";
        public readonly string Language = "Language";
        public readonly string Key = "Key";
        public readonly string Value = "Value";
        public readonly string ImageUrl = "ImageUrl";
        public readonly string ImageAltText = "ImageAltText";
        public readonly string LinkUrl = "LinkUrl";
        public readonly string Status = "Status";
        public readonly string Text = "Text";
        public readonly string Title = "Title";
        public readonly string VideoUrl = "VideoUrl";
        public readonly string TopicName = "TopicName";
        public readonly string Exclude = "Exclude";
		public readonly string Description = "Description";
		public readonly string ShortDescription = "ShortDescription";
        public readonly string ID = "ID";
        public readonly string Collapsible = "Collapsible";
        public readonly string Location = "Location";
        public readonly string Class = "Class";
        public readonly string TitleID = "TitleID";
        public readonly string ContentID = "ContentID";
        public readonly string SamplePathID = "SamplePathID";
        public readonly string ControlPathID = "ControlPathID";
    }

    #region Values

    public class XmlValues
    {
        public XmlClientRuntimeValues ClientRuntime { get { return new XmlClientRuntimeValues(); } } 
        public XmlSampleStatusValues SampleStatus { get { return new XmlSampleStatusValues(); } } 
        public XmlServerRuntimeValues ServerRuntime { get { return new XmlServerRuntimeValues(); } } 
        public XmlExpansionValues Expansion { get { return new XmlExpansionValues(); } } 
        public XmlSampleSizeValues SampleSize { get { return new XmlSampleSizeValues(); } } 
    }

    public class XmlClientRuntimeValues
    {
        public readonly string JQueryUI = "JQUERYUI";
        public readonly string JQueryMobile = "JQUERYMOBILE";
    }

    public class XmlSampleStatusValues
    {
        public readonly string New = "NEW";
        public readonly string Updated = "UPDATED";
        public readonly string Ctp = "CTP";
    }

    public class XmlServerRuntimeValues
    {
        public readonly string ASPNETMVC = "ASPNETMVC";
        public readonly string Hosted = "HOSTED";
        public readonly string File = "FILE";
        public readonly string Remote = "REMOTE";
        public readonly string HostedRemote = "HOSTEDREMOTE";
    }

    public class XmlExpansionValues
    {
        public readonly string Collapsed = "Collapsed";
        public readonly string Expanded = "Expanded";
    }

    public class XmlSampleSizeValues
    {
        public readonly string PhonePortrait = "PHONEPORTRAIT";
        public readonly string PhoneLandscape = "PHONELANDSCAPE";
        public readonly string TabletPortrait = "TABLETPORTRAIT";
        public readonly string TabletLandscape = "TABLETLANDSCAPE";
        public readonly string Desktop = "DESKTOP";
    }
    #endregion
}