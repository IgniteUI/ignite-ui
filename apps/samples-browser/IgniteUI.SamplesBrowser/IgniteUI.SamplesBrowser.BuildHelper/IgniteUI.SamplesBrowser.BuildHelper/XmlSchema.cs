using System;
using System.Collections.Generic; 
using System.Linq; 
using System.Web;

namespace IgniteUI.SamplesBrowser.BuildHelper
{
    public static class XmlSchema
    {
        public static XmlNodes Nodes { get { return new XmlNodes(); } }
        public static XmlAttributes Attributes { get { return new XmlAttributes(); } }
        public static XmlValues Values { get { return new XmlValues(); } }
    }

    public class XmlNodes
    {
        public readonly string Title = "Title";
        public readonly string Description = "Description";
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
        public readonly string Video = "Video";
        public readonly string HelpTopic = "HelpTopic";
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
        public readonly string Text = "Text";
        public readonly string Title = "Title";
        public readonly string VideoUrl = "VideoUrl";
        public readonly string TopicName = "TopicName";
    }

    #region Values

    public class XmlValues
    {
        public XmlClientRuntimeValues ClientRuntime { get { return new XmlClientRuntimeValues(); } } 
        public XmlSampleStatusValues SampleStatus { get { return new XmlSampleStatusValues(); } } 
        public XmlServerRuntimeValues ServerRuntime { get { return new XmlServerRuntimeValues(); } } 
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

    #endregion
}