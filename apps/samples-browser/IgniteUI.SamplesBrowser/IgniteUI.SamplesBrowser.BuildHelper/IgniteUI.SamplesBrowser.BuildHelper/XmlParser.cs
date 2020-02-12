using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Xml;
using System.Xml.Linq;

namespace IgniteUI.SamplesBrowser.BuildHelper
{
    public class XmlParser : IDisposable
    {
        public string ParsePath { get; private set; }
        public bool IsValid { get; private set; }
        private XDocument _xml;

        public XmlParser(string path)
        {
            this.ParsePath = path;
            XmlReader rdr;

            try
            {
                rdr = XmlReader.Create(path);
            }
            catch (Exception)
            {
                rdr = null;
                _xml = null;
                this.IsValid = false;
            }

            if (rdr != null)
            {
                using (rdr)
                {                    
                    _xml = XDocument.Load(rdr);
                    this.IsValid = true;
                }
            }
        }

        public string GetNodeValue(string nodeName)
        {
            var element = GetNode(nodeName);
            return element != null ? element.Value : null;
        }

        public string GetLocalizedNodeValue(string nodeName, string culture)
        {     
            IEnumerable<XElement> targetNodes;            
            XElement targetNode = null;

            targetNodes = GetLocalizedContentNodes(nodeName, culture);

            if (targetNodes != null && targetNodes.Count() != 0)
                targetNode = targetNodes.First();

            return targetNode != null ? targetNode.Value : null;
        }

        // Returns the node matching the provided culture or if provided culture is not present
        // provides the node of the default culture node
        private IEnumerable<XElement> GetLocalizedContentNodes(string nodeName, string culture)
        {
            XElement localizedContent = null;

            var localizedContents = GetNodes(BuildHelperConfig.LocalizedContent);

            if (localizedContents.Count() == 0)
                return null;

            if (localizedContents.Count() > 1)
            {
                var filteredContents = from n in localizedContents
                                       where n.Attribute(BuildHelperConfig.Language).Value.ToUpper() == culture
                                       select n;

                if (filteredContents.Count() > 0)
                    localizedContent = filteredContents.First();
                else
                    localizedContent = localizedContents.First();
            }
            else
                localizedContent = localizedContents.First();

            return from t in localizedContent.Descendants(nodeName)
                   select t;
        }

        public string GetNodeAttributeValue(string nodeName, string attributeName)
        {
            var element = GetNode(nodeName);
            var attr = (from a in element.Attributes()
                        where a.Name == attributeName
                        select a).First();
            return attr != null ? attr.Value : null;
        }

        public string GetNodeValueToUpper(string nodeName)
        {
            var val = GetNodeValue(nodeName);
            return !string.IsNullOrEmpty(val) ? val.ToUpper() : null;
        }

        private XElement GetNode(string nodeName)
        {
            if (_xml != null)
            {
                var nodes = GetNodes(nodeName);
                return nodes.Count() > 0 ? nodes.First() : null;
            }
            return null;
        }

        private IEnumerable<XElement> GetNodes(string nodeName)
        {
            return from t in _xml.Descendants(nodeName)
                   select t;
        }

        public Dictionary<string, string> ParseLocalizedSampleStrings(string culture)
        {
            var localizedStrings = new Dictionary<string, string>();

            var nodes = GetLocalizedContentNodes(BuildHelperConfig.LocalizedSampleString, culture);
            XAttribute key;
            XAttribute value;

            var duplicatedStrings = new Dictionary<string, string>(); 

            foreach (var node in nodes)
            {
                key = node.Attribute(BuildHelperConfig.Key);
                value = node.Attribute(BuildHelperConfig.Value);

                if (key != null && value != null)
                {
                    var strKey = key.Value;
                    var strValue = value.Value;
                     
                    if (localizedStrings.ContainsKey(key.Value))
                    {
                        duplicatedStrings.Add(strKey, strValue);
                    }
                    else
                    { 
                        localizedStrings.Add(strKey, strValue);
                    }
                }
            }

            if (duplicatedStrings.Count > 0)
            {
                var msg = "Cannot add duplicated localization strings: \n";
                foreach (var str in duplicatedStrings)
                {
                    msg += "- " + str.Key + " = " + str.Value + "\n";
                } 
                Log.Error(msg);
                throw new Exception("Remove duplicated strings in LocalizedSampleStrings element of above file.");
            }

            return localizedStrings;
        }

        public void Dispose()
        {
            this.ParsePath = null;
            this._xml = null;
        }


    }
}