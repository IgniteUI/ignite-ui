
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
        public readonly string HelpTopic = "HelpTopic";
        public readonly string IsResponsive = "IsResponsive";
        public readonly string IsFullPostBack = "IsFullPostBack";
        public readonly string IsFeatureComponent = "IsFeatureComponent";
        public readonly string Samples = "Samples";
        public readonly string ControlGroup = "ControlGroup";
        public readonly string MinSampleSize = "MinSampleSize";
        public readonly string SampleGroup = "SampleGroup";
        public readonly string TocGroup = "TocGroup";
        public readonly string Link = "Link";
        public readonly string PageContentBlock = "PageContentBlock";
        public readonly string ApiLink = "ApiLink";
        public readonly string IsOSS = "IsOSS";
        public readonly string OSSSampleUrl = "OSSSampleUrl";
        /// <summary>&lt;JsFiddle Exclude="true" Reason="…" /&gt;: a sample that cannot run in jsFiddle, and why.</summary>
        public readonly string JsFiddle = "JsFiddle";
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
        public readonly string TopicName = "TopicName";
		public readonly string ShortDescription = "ShortDescription";
        public readonly string ID = "ID";
        public readonly string Location = "Location";
        public readonly string Exclude = "Exclude";
        public readonly string Class = "Class";
    }

    #region Values

    public class XmlValues
    {
        public XmlClientRuntimeValues ClientRuntime { get { return new XmlClientRuntimeValues(); } } 
        public XmlSampleStatusValues SampleStatus { get { return new XmlSampleStatusValues(); } } 
        public XmlServerRuntimeValues ServerRuntime { get { return new XmlServerRuntimeValues(); } }
        public XmlSampleSizeValues SampleSize { get { return new XmlSampleSizeValues(); } } 
    }

    public class XmlClientRuntimeValues
    {
        public readonly string JQueryUI = "JQUERYUI";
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