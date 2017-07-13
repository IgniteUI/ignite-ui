using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Enums;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Util;
using System;
using System.Collections;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Xml;
using System.Xml.Linq;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories
{
    public class XmlRepositoryBase
    {
        private bool? _isValid = null;
        private const string _duplicateKeyErrorFormatString = "Duplicate localization key '{0}' exists in file: {1}";

        #region Private Methods

        // Returns the node matching the provided culture or if provided culture is not present
        // provides the node of the default culture node
        private IEnumerable<XElement> GetLocalizedContentElements(XElement parentElement, string elementName, string culture = null)
        {
            if (string.IsNullOrEmpty(culture))
                culture = this.Culture;
            
            XElement localizedContent = null;

            var localizedContents = GetElements(parentElement, XmlSchema.Elements.LocalizedContent);

            if (localizedContents.Count() == 0)
                return null;

            if (localizedContents.Count() > 1)
            {
                var filteredContents = from n in localizedContents
                                       where n.Attribute(XmlSchema.Attributes.Language).Value.ToUpper() == culture
                                       select n;

                if (filteredContents.Count() > 0)
                    localizedContent = filteredContents.First();
                else
                    localizedContent = localizedContents.First();
            }
            else
                localizedContent = localizedContents.First();

            return from t in localizedContent.Descendants(elementName)
                   select t;
        }

        private IEnumerable<XElement> GetLocalizedContentElements(string elementName, string culture = null)
        {
            return GetLocalizedContentElements(this.Xml.Root, elementName, culture);
        }


        #endregion //Private Methods

        #region Protected Methods

        protected HighlightStatusValue GetStatus()
        {
            string statusString = GetElementValueToUpper(XmlSchema.Elements.Status);

            if (statusString == XmlSchema.Values.SampleStatus.New)
                return HighlightStatus.New;
            if (statusString == XmlSchema.Values.SampleStatus.Updated)
                return HighlightStatus.Updated;
            if (statusString == XmlSchema.Values.SampleStatus.Ctp)
                return HighlightStatus.Ctp;

            return HighlightStatus.None;
        }

        protected IEnumerable<XElement> GetElements(XElement parentElement, string elementName)
        {
            bool isXmlRoot = parentElement == this.Xml.Root;
            IEnumerable<XElement> localizedParentNodes;
            bool isLocalizedNode = false;
            var elements = from t in parentElement.DescendantsAndSelf(elementName)
                        select t;

            if (isXmlRoot)
            {
                foreach (var node in elements)
                {
                    localizedParentNodes = from p in node.Ancestors(XmlSchema.Elements.LocalizedContent)
                                           select p;

                    if (localizedParentNodes.Count() > 0)
                    {
                        isLocalizedNode = true;
                        break;
                    }
                }
            }

            if (isLocalizedNode)
                elements = GetLocalizedContentElements(elementName);

            return elements;
        }

        protected IEnumerable<XElement> GetElements(string elementName)
        {
            return GetElements(this.Xml.Root, elementName);
        }

        protected IEnumerable<NavItem> GetNavItemsWithImageFromElement(XElement parentElement)
        {
            var list = new List<NavItem>();

            var nodes = from n in parentElement.Descendants(XmlSchema.Elements.ImageLink)
                        select n;

            XAttribute text;
            XAttribute imageUrl;
            XAttribute url;
            XAttribute altText;

            foreach (var node in nodes)
            {
                text = node.Attribute(XmlSchema.Attributes.Text);
                imageUrl = node.Attribute(XmlSchema.Attributes.ImageUrl);
                url = node.Attribute(XmlSchema.Attributes.LinkUrl);
                altText = node.Attribute(XmlSchema.Attributes.ImageAltText);

                list.Add(new NavItem((text != null ? text.Value : ""), url.Value, imageUrl.Value));
            }

            return list.AsEnumerable();
        }

        protected string GetLocalizedContentValueById(string elementName, string id, string culture = null)
        {
            XElement element = GetLocalizedXElementById(elementName, id, culture);
            return element != null ? element.Value : null;
        }

        protected XElement GetLocalizedXElementById(string elementName, string id, string culture = null)
        {
            XElement element = null;
            var elements = from x in GetLocalizedContentElements(elementName, culture)
                           where (x.Name.LocalName == elementName
                               && x.Attribute(XmlSchema.Attributes.ID) != null
                               && x.Attribute(XmlSchema.Attributes.ID).Value == id)
                           select x;
            element = elements != null ? elements.First() : null;
            return element;
        }

        protected IEnumerable<NavItem> ParseNavItemsWithImages(string parentElement)
        {
            var parent = GetElements(parentElement).First();
            return GetNavItemsWithImageFromElement(parent);
        }

        protected string GetElementValue(XElement parentElement, string elementName)
        {
            var element = GetElement(parentElement, elementName);
            return element != null ? element.Value : null;
        }

        protected string GetElementValue(string elementName)
        {
            return GetElementValue(Xml.Root, elementName);
        }

        protected string GetElementValueToUpper(string elementName)
        {
            var val = GetElementValue(elementName);
            return !string.IsNullOrEmpty(val) ? val.ToUpper() : null;
        }

        protected string GetElementValueToUpper(XElement parentElement, string elementName)
        {
            var val = GetElementValue(parentElement, elementName);
            return !string.IsNullOrEmpty(val) ? val.ToUpper() : null;
        }

        protected bool GetElementBooleanValue(string elementName)
        {
            bool parseResult;
            string val = GetElementValue(elementName);

            bool boolVal = bool.TryParse(val, out parseResult);

            return parseResult ? boolVal : false;
        }

        protected string GetElementAttributeValue(string elementName, string attributeName)
        {
            return GetElementAttributeValue(Xml.Root, elementName, attributeName);
        }

        protected string GetElementAttributeValue(XElement parentElement, string elementName, string attributeName)
        {
            var element = GetElement(parentElement, elementName);
            if (element == null)
                return null;
            var attrs = from a in element.Attributes()
                        where a.Name == attributeName
                        select a;
            return attrs.Count() > 0 ? attrs.First().Value : null;
        }

        protected XElement GetElement(string elementName)
        {
            var nodes = GetElements(elementName);
            return nodes.Count() > 0 ? nodes.First() : null;
        }

        protected XElement GetElement(XElement parentElement, string elementName)
        {
            var nodes = GetElements(parentElement, elementName);
            return nodes.Count() > 0 ? nodes.First() : null;
        }

        protected Dictionary<string, string> ParseLocalizedSampleStrings()
        {
            return ParseStringDictionary(XmlSchema.Elements.LocalizedSampleString, 
                XmlSchema.Attributes.Key, XmlSchema.Attributes.Value);
        }

        protected IEnumerable<Video> ParseVideos(string elementName)
        {
            var videoData = GetLocalizedContentElements(elementName).Descendants();
            var videos = new List<Video>();
            string title;
            string description;
            string url;

            foreach (var item in videoData)
            {
                title = item.Attribute(XmlSchema.Attributes.Title) != null ? item.Attribute(XmlSchema.Attributes.Title).Value : "";
                description = item.Attribute(XmlSchema.Attributes.Description) != null ? item.Attribute(XmlSchema.Attributes.Description).Value : "";
                url = item.Attribute(XmlSchema.Attributes.VideoUrl) != null ? item.Attribute(XmlSchema.Attributes.VideoUrl).Value : "";

                videos.Add(new Video(title, url, description));
            }

            return videos;
        }

        protected IEnumerable<HelpTopic> ParseHelpTopics()
        {
            var topicData = ParseStringDictionary(XmlSchema.Elements.HelpTopic, XmlSchema.Attributes.TopicName, XmlSchema.Attributes.Title);
            var topics = new List<HelpTopic>();

            foreach (var item in topicData)
            {
                topics.Add(new HelpTopic(item.Value, item.Key));
            }

            return topics;
        }

        protected IEnumerable<ApiLink> ParseApiLinks()
        {
            var elements = GetElements(XmlSchema.Elements.ApiLink);
            string url, text;
            List<ApiLink> apiLinks = new List<ApiLink>();

            foreach (var element in elements)
            {
                url = this.GetElementAttributeValue(element, XmlSchema.Elements.ApiLink, XmlSchema.Attributes.LinkUrl);
                text = this.GetElementAttributeValue(element, XmlSchema.Elements.ApiLink, XmlSchema.Attributes.Text);

                apiLinks.Add(new ApiLink(url, text));
            }

            return apiLinks;
        }

        protected Dictionary<string, string> ParseStringDictionary(string nodeName, 
            string keyAttributeName, string valueAttributeName)
        {
            Dictionary<string, string> dictionary = new Dictionary<string, string>();

            var nodes = GetLocalizedContentElements(nodeName);
            XAttribute key;
            XAttribute value;

            foreach (var node in nodes)
            {
                key = node.Attribute(keyAttributeName);
                value = node.Attribute(valueAttributeName);

                if (key != null && value != null)
                {
                    if (dictionary.ContainsKey(key.Value))
                    {
                        throw new Exception(string.Format(_duplicateKeyErrorFormatString, key.Value, XmlFile));
                    }
                    dictionary.Add(key.Value, value.Value);
                }
            }

            return dictionary;
        }

        #endregion //Protected Methods

        protected XmlRepositoryBase(string filePath, string culture)
        {
            if (string.IsNullOrEmpty(culture) || string.IsNullOrEmpty(filePath))
                throw new ArgumentException(ExceptionText.ArgumentStringNullOrEmpty);

            if (culture.Length != 2)
                throw new ArgumentException(ExceptionText.ArgumentTwoCharacterCultureString);

            if (!File.Exists(filePath))
                _isValid = false;

            Culture = culture;
            XmlFile = filePath;
        }

        protected XmlRepositoryBase(string culture)
        {
            if (string.IsNullOrEmpty(culture))
                throw new ArgumentException(ExceptionText.ArgumentStringNullOrEmpty);

            if (culture.Length != 2)
                throw new ArgumentException(ExceptionText.ArgumentTwoCharacterCultureString);

            Culture = culture;
        }

        public readonly string Culture;

        public bool IsValid { get; private set; }
        public XDocument Xml { get; protected set; }
        public string XmlFile { get; protected set; }

        #region Public Methods

        public void Initialize()
        {            
            if (Validate())
            {
                ProcessXml();
                IsValid = true;
            }
        }

        protected void Initialize(string filePath)
        {
            XmlFile = filePath;
            _isValid = null;
            Initialize();
        }

        public virtual bool Validate()
        {
            if (!_isValid.HasValue)
                _isValid = true;

            if (_isValid.Value)
            {
                try
                {
                    using (var rdr = XmlReader.Create(XmlFile))
                    {
                        Xml = XDocument.Load(rdr);
                    }
                    if (Xml != null)
                        _isValid = true;
                }
                catch
                {
                    _isValid = false;
                }
            }

            return _isValid.Value;
        }

        public virtual void ProcessXml()
        {

        }

        #endregion

    }
}