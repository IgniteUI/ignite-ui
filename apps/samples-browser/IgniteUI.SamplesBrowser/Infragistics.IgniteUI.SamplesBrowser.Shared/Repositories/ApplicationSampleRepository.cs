using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Util;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Xml;
using System.Xml.Linq;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories
{
    public class ApplicationSampleRepository : XmlRepositoryBase
    {
        private const string _accentText = "AccentText";

        private List<string> GetAccentTexts(XElement parentElement)
        {
            List<string> texts = new List<string>();
            string text;

            var textElements = base.GetElements(parentElement, _accentText);

            foreach (var textElement in textElements)
            {
                text = base.GetElementValue(textElement, _accentText);
                if (text != null)
                    texts.Add(text);
            }

            return texts;
        }

        public readonly IFileSystem FileSystem;

        public ApplicationSampleRepository(string culture, IFileSystem fileHelper)
            : base(fileHelper.AppSamplesMetadataFile, culture)
        {
            FileSystem = fileHelper;
        }

        public IEnumerable<ApplicationSample> GetApplicationSamples()
        {
            this.Initialize();
            if (!this.IsValid)
                return null;

            List<ApplicationSample> appSamples = new List<ApplicationSample>();
            var nodes = GetElements("Sample");

            foreach (XElement sample in nodes)
            {
                ApplicationSample sampleData = new ApplicationSample();
                sampleData.Name = base.GetElementValue(sample, "Name");
                sampleData.Description = base.GetElementValue(sample, "Description");
                sampleData.ShortDescription = base.GetElementValue(sample, "ShortDescription");

                var tempNavItem = this.GetNavItemsWithImageFromElement(sample).First();
                sampleData.Url = CreateFullAppSampleUrl(tempNavItem.Url);                
                sampleData.ImageUrl = tempNavItem.ImageUrl;

                IEnumerable<XElement> controls = sample.Descendants("Control");

                if (controls != null && controls.Count<XElement>() > 0)
                {
                    ControlGroup cntl = new ControlGroup("");
                    foreach (XElement c in controls)
                    {
                        cntl.AddControlPathID(c.Value);
                    }
                    sampleData.SetControls(cntl);
                }

                sampleData.GitUrl = GetElementValue(sample, "GitUrl");
                sampleData.DownloadUrl = GetElementValue(sample, "DownloadUrl");

                appSamples.Add(sampleData);

            }
            return appSamples.Count() > 0 ? appSamples : null;
        }

        private string CreateFullAppSampleUrl(string relativeUrl)
        {
            string url = null;
            string rootUrl = this.FileSystem.Config.ApplicationSampleUrlRoot;
            string showcaseUrlPath = relativeUrl.TrimStart("~/".ToCharArray());

            if (relativeUrl.StartsWith("http") || relativeUrl.StartsWith("//"))
            {
                url = relativeUrl;
            }
            else if (rootUrl != null)
            {
                url = rootUrl + showcaseUrlPath;
            }

            return url;
        }
    }
}