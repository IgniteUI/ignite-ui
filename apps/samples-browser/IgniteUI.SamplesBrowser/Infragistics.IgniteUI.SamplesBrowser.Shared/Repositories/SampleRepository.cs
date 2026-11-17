using System;
using System.Web;
using System.Linq;
using System.Collections.Generic;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Enums;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Util;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories
{
    public class SampleRepository : XmlRepositoryBase
    {
        private string _tempTitle;
		private string _tempDescription;
		private string _tempShortDescription;
        private string _redirectSourcePath;
        private IEnumerable<HelpTopic> _helpTopics;
        private IEnumerable<ApiLink> _apiLinks;

        protected enum TitleAndDescription
        {
            title,
            description,
            none,
            both
        }

        private void ProcessTempTitleAndDescription()
        {
            _tempTitle = GetElementValue(XmlSchema.Elements.Title);
			_tempDescription = GetElementValue(XmlSchema.Elements.Description);
			_tempShortDescription = GetElementValue(XmlSchema.Elements.ShortDescription);
        }

        private void ProcessTempTitle()
        {
            _tempTitle = GetElementValue(XmlSchema.Elements.Title);
            _tempDescription = null;
			_tempShortDescription = null;
		}

        private void ProcessTempDescription()
        {
			_tempDescription = GetElementValue(XmlSchema.Elements.Description);
			_tempShortDescription = GetElementValue(XmlSchema.Elements.ShortDescription);
            _tempTitle = null;
        }

        private void ProcessNoTitleAndDescription()
        {
            _tempTitle = null;
            _tempDescription = null;
			_tempShortDescription = null;
		}

        private string GetSampleControllerPath(Sample sample)
        {
            return sample.IsAspNetMvc ?
                string.Format("{0}/{1}Controller.cs",
                    FileSystem.ControllersDirectory, sample.ControlPathResolved.Replace("-", ""))
                : null;
        }

        private string GetSampleViewPath(Sample sample)
        {
            return sample.IsAspNetMvc ?
                string.Format("{0}/{1}/{2}.cshtml",
                    FileSystem.ViewsDirectory, sample.ControlPathResolved.Replace("-", ""), sample.SamplePathResolved)
                : null;
        }

        private bool GetIsExcludedFromJsFiddle()
        {
            bool boolValue = false;
            string value = GetElementAttributeValue(XmlSchema.Elements.JsFiddle, XmlSchema.Attributes.Exclude);
            if (!string.IsNullOrEmpty(value))
                bool.TryParse(value, out boolValue);
            return boolValue;
        }

        private Sample ProcessSampleXml(Sample sample)
        {
            sample.Title = !string.IsNullOrEmpty(_tempTitle) ? _tempTitle : GetElementValue(XmlSchema.Elements.Title);
			sample.Description = !string.IsNullOrEmpty(_tempDescription) ? _tempDescription : GetElementValue(XmlSchema.Elements.Description);
			sample.ShortDescription = !string.IsNullOrEmpty(_tempShortDescription) ? _tempShortDescription : GetElementValue(XmlSchema.Elements.ShortDescription);
            sample.PageDescription = GetElementValue(XmlSchema.Elements.PageDescription);
            sample.PageKeywords = GetElementValue(XmlSchema.Elements.Tags);
            sample.ServerRuntime = GetElementValueToUpper(XmlSchema.Elements.ServerRuntime);
            sample.ExcludeFromZip = GetElementBooleanValue(XmlSchema.Elements.ExcludeFromZip);
            sample.IsResponsive = GetElementBooleanValue(XmlSchema.Elements.IsResponsive);
            sample.IsFullPostBack = GetElementBooleanValue(XmlSchema.Elements.IsFullPostBack);
            sample.MinSampleSize = GetMinimumSampleSize();
            sample.Status = GetStatus();
            sample.IsOSS = GetElementBooleanValue(XmlSchema.Elements.IsOSS);
            sample.OSSSampleUrl = GetElementValue(XmlSchema.Elements.OSSSampleUrl);
            sample.HelpTopics = _helpTopics != null && _helpTopics.Count() > 0 ? _helpTopics : ParseHelpTopics();
            sample.ApiLinks = _apiLinks != null && _apiLinks.Count() > 0 ? _apiLinks : ParseApiLinks();

            return sample;
        }

        private SampleSize GetMinimumSampleSize()
        {
            // Default Value
            SampleSize size = SampleSize.PhonePortrait;

            string xmlVal = GetElementValueToUpper(XmlSchema.Elements.MinSampleSize);

            if (xmlVal == XmlSchema.Values.SampleSize.Desktop)
                size = SampleSize.Desktop;
            if (xmlVal == XmlSchema.Values.SampleSize.TabletLandscape)
                size = SampleSize.TabletLandscape;
            if (xmlVal == XmlSchema.Values.SampleSize.TabletPortrait)
                size = SampleSize.TabletPortrait;
            if (xmlVal == XmlSchema.Values.SampleSize.PhoneLandscape)
                size = SampleSize.PhoneLandscape;

            return size;
        }

        internal static string FixMetaDescription(string description)
        {
            if (string.IsNullOrEmpty(description))
                return string.Empty;
            description = description.Replace("\n", "").Replace("\r", "").Replace("\t", " ").Replace("   ", " ").Replace("  ", " ").Trim();
            int len = description.Length;
            if (len <= 160)
                return description;
            len = 160;
            while (description[--len] != ' ')
                if (len < 120 || description[len] == '.')
                    break;
            return description.Substring(0, len + 1);
        }

        public IFileSystem FileSystem;

        public SampleRepository(string culture, IFileSystem fileHelper) :
            base(culture)
        {
            this.FileSystem = fileHelper;
        }

        public Sample GetSample(string samplePath, Control control)
        {
            this.Initialize(FileSystem.SampleMetadataPath(samplePath, control.PathID));
            if (!this.IsValid)
                return null;

            Sample sample = new Sample();
            sample.PathID = samplePath;
            sample.Control = control;
            sample.RedirectSourcePath = _redirectSourcePath;
            sample = ProcessSampleXml(sample);
            sample.IsExcludedFromJsFiddle = GetIsExcludedFromJsFiddle();
            sample.SampleViewPathResolved = GetSampleViewPath(sample);
            sample.SampleControllerPathResolved = GetSampleControllerPath(sample);
            return sample;
        }

        public override bool Validate()
        {
            if (!base.Validate())
                return false;

            _helpTopics = new List<HelpTopic>();
            ProcessNoTitleAndDescription();
            TitleAndDescription reuseTitleAndDescription;

            // Check to see if the sample is re-using another sample's source 
            // and/or Title and Description
            _redirectSourcePath = GetElementValue(XmlSchema.Elements.RedirectToSample);

            if (!string.IsNullOrEmpty(_redirectSourcePath))
            {
                string[] paths = _redirectSourcePath.Split("/".ToCharArray());
                string newMetaFile = FileSystem.SampleMetadataPath(paths[1], paths[0]);
                string reuse = GetElementAttributeValue(XmlSchema.Elements.RedirectToSample, XmlSchema.Attributes.CopyTargetTitleAndDescription);

                bool parseSuccess = Enum.TryParse(reuse, out reuseTitleAndDescription) ? true : false;

                if (!parseSuccess)
                    throw new Exception(ExceptionText.TitleAndDescriptionExceptionString);

                switch (reuseTitleAndDescription)
                {
                    case TitleAndDescription.title: ProcessTempDescription(); break;
                    case TitleAndDescription.description: ProcessTempTitle(); break;
                    case TitleAndDescription.none: ProcessTempTitleAndDescription(); break;
                    default: ProcessNoTitleAndDescription(); break;
                }

                _helpTopics = ParseHelpTopics();
                _apiLinks = ParseApiLinks();

                XmlFile = newMetaFile;
            }

            return base.Validate();
        }

        public override void ProcessXml()
        {

        }


    }
}