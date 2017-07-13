using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Enums;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Util;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Xml;
using System.Xml.Linq;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories
{
    public class ControlRepository : XmlRepositoryBase
    {

        public readonly IFileSystem FileSystem;

        public ControlRepository(string culture, IFileSystem fileHelper)
            : base(culture)
        {
            this.FileSystem = fileHelper;
        }
        private string GetControlName()
        {
            return GetElementValue(XmlSchema.Elements.Name);
        }

        //public override void ProcessXml()
        //{
        //}

        public Control GetControl(string controlPath)
        {
            base.Initialize(FileSystem.ComponentMetadataPath(controlPath));
            if (!this.IsValid)
                return null;

            Control control = new Control();

            control.Culture = this.Culture;
            control.PathID = controlPath;
            control.Name = GetControlName();
            control.ClientRuntime = GetClientRuntime();
            control.IconImage = GetElementValue(XmlSchema.Elements.IconImage);
            control.Description = GetElementValue(XmlSchema.Elements.Description);
            control.PageDescription = SampleRepository.FixMetaDescription(control.Description);
            control.PageKeywords = GetElementValue(XmlSchema.Elements.PageKeywords);
            control.ClientApiUrl = GetElementValue(XmlSchema.Elements.ClientApiUrl);
            control.HelpPageName = GetElementValue(XmlSchema.Elements.HelpPageName);
            control.ForumNumber = GetForumNumber(GetElementValue(XmlSchema.Elements.ForumNumber));
            control.LocalizedSampleStrings = ParseLocalizedSampleStrings();
            control = ParseSamplesAndSamplesGroups(control);
            control.IsFeatureComponent = GetElementValueToUpper(XmlSchema.Elements.IsFeatureComponent) == "TRUE";
            control.Status = GetStatus();

            return control;
        }

        private int? GetForumNumber(string numberString)
        {
            int? returnVal = null;
            int number;

            if (int.TryParse(numberString, out number))
                returnVal = number;

            return returnVal;
        }

        private ClientRuntime GetClientRuntime()
        {
            ClientRuntime runtime = ClientRuntime.jQueryUI;
            string runtimeVal = GetElementValueToUpper(XmlSchema.Elements.ClientRuntime);

            if (runtimeVal == XmlSchema.Values.ClientRuntime.JQueryMobile)
                runtime = ClientRuntime.jQueryMobile;

            return runtime;
        }

        private Control ParseSamplesAndSamplesGroups(Control control)
        {
            var groupNames = CreateSampleGroups();
            var tocXmlElement = GetElement(XmlSchema.Elements.Toc);

            if (tocXmlElement != null)
            {
                string id;
                XAttribute attr;
                SampleGroup sampleGroup;
                string groupName;
                bool isSuccess;

                var groupXmlElements = from t in tocXmlElement.Descendants(XmlSchema.Elements.SampleGroup)
                                       select t;

                if (groupXmlElements != null && groupXmlElements.Count() > 0)
                {
                    foreach (var groupXmlElement in groupXmlElements)
                    {
                        attr = groupXmlElement.Attribute(XmlSchema.Attributes.ID);
                        if (attr != null)
                            id = attr.Value;
                        else
                            throw new Exception(ExceptionText.ComponentMetadataTocExceptionString + " : " + control.Name);

                        isSuccess = groupNames.TryGetValue(id, out groupName);
                        sampleGroup = new SampleGroup(groupName, control);
                        sampleGroup = ParseSamplePathIDs(sampleGroup, groupXmlElement) as SampleGroup;

                        if (sampleGroup.HasSamples)
                            control.AddSampleGroup(sampleGroup);
                    }
                }

                if (!control.HasSampleGroups)
                {
                    control = ParseSamplePathIDs(control, tocXmlElement) as Control;
                }
            }

            return control;
        }

        private IHasSamples ParseSamplePathIDs(IHasSamples sampleGroup, XElement groupXmlElement)
        {
            var xmlSamplePathIDs = from t in groupXmlElement.Descendants(XmlSchema.Elements.Sample)
                                   select t;

            foreach (var xmlID in xmlSamplePathIDs)
            {
                sampleGroup.AddSampleUrlPath(xmlID.Value);
            }

            return sampleGroup;
        }

        private Dictionary<string, string> CreateSampleGroups()
        {
            var groups = new Dictionary<string, string>();
            var sampleGroups = GetElements("SampleGroups");
            if (sampleGroups != null)
            {
                var nodes = from t in sampleGroups.Descendants("SampleGroup")
                            select t;

                foreach (XElement sampleGroup in nodes)
                {
                    string id;
                    var attr = sampleGroup.Attribute(XmlSchema.Attributes.ID);
                    if (attr != null)
                        id = attr.Value;
                    else
                        throw new Exception(ExceptionText.IndexMetadataTocExceptionString);

                    string groupName = GetLocalizedContentValueById(XmlSchema.Elements.SampleGroup, id);
                    string className = GetLocalizedContentValueById(XmlSchema.Elements.SampleGroup, id, this.FileSystem.Config.DefaultCulture);
                    className = "igsb-" + className.Replace(" ", "-").ToLower();
                    groups[id] = groupName;
                }
            }

            return groups;
        }
    }
}