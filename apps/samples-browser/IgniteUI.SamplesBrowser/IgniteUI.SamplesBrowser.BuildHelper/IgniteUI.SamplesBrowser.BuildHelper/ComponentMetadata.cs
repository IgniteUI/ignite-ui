using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace IgniteUI.SamplesBrowser.BuildHelper
{
    public class ComponentMetadata
    {
        public string ComponentMetaDataFile { get; private set; }
        public string ComponentName { get; private set; }
        public string ClientRuntime { get; private set; }
        public string IconImage { get; private set; }
        public string Description { get; private set; }
        public string Culture { get; private set; }
        public string ClientApiUrl {get; private set; }
        public string HelpPageName {get; private set; }
        public string ForumNumber { get; private set; }
        private bool _isValid;

        private ComponentMetadata(string componentMetaDataFile, string culture)
        {
            this.ComponentMetaDataFile = componentMetaDataFile;
            this.Culture = culture;

            using (XmlParser parser = new XmlParser(componentMetaDataFile))
            {
                if (!parser.IsValid)
                {
                    this._isValid = false;
                    return;
                }

                this.IconImage = parser.GetNodeValue(XmlSchema.Nodes.IconImage);
                this.ClientApiUrl = parser.GetNodeValue(XmlSchema.Nodes.ClientApiUrl);
                this.HelpPageName = parser.GetNodeValue(XmlSchema.Nodes.HelpPageName);
                this.ForumNumber = parser.GetNodeValue(XmlSchema.Nodes.ForumNumber);
                this.Description = parser.GetLocalizedNodeValue(XmlSchema.Nodes.Description, this.Culture);
                this.ComponentName = parser.GetLocalizedNodeValue(XmlSchema.Nodes.Name, this.Culture);
                this.ClientRuntime = parser.GetNodeValueToUpper(XmlSchema.Nodes.ClientRuntime);
                this._isValid = true;
            }
        }

        public static ComponentMetadata Create(string componentMetaDataFile, string culture)
        {
            var metadata = new ComponentMetadata(componentMetaDataFile, culture);

            return metadata._isValid ? metadata : null;
        }

    }
}