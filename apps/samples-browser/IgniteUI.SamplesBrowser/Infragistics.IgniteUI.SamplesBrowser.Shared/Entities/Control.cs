using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Enums;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Entities
{
    public class Control : ITableOfContentsParent, IHasSamples
    {
        private const string _controlOverviewSubPath = "/overview";
        private List<string> _samplePathIDs;
        private List<SampleGroup> _sampleGroups;
        private List<Sample> _samples;
        private ApiLink _apiLink;
        private HelpTopic _helpTopic;
        private ForumLink _forumLink;
        private List<ILink> _applicationSampleLinks;

        public string Name { get; set; }
        public ClientRuntime ClientRuntime { get; set; }
        public string IconImage { get; set; }
        public string Description { get; set; }
        public string PageDescription { get; set; }
        public string PageKeywords { get; set; }
        public string ClientApiUrl { get; set; }
        public string HelpPageName { get; set; }
        public int? ForumNumber { get; set; }
        public IDictionary<string, string> LocalizedSampleStrings { get; set; }
        public IEnumerable<SampleGroup> SampleGroups { get { return _sampleGroups; } }
        public IEnumerable<Sample> Samples { get { return _samples; } }
        public string PathID { get; set; }
        public bool IsJQueryMobile { get { return ClientRuntime == ClientRuntime.jQueryMobile; } }
        public bool IsJQueryUI { get { return ClientRuntime == ClientRuntime.jQueryUI; } }
        public bool IsFeatureComponent { get; set; }
        public HighlightStatusValue Status { get; set; }
        public bool HasSamples { get { return _samplePathIDs.Count > 0 || _sampleGroups.Count > 0; } }
        public bool HasSampleGroups { get { return SampleGroups.Count() > 0; } }
        public string Culture { get; set; }
        public ForumLink ForumLink { get { return _forumLink; }  }
        public ApiLink ApiLink { get { return _apiLink; } }
        public HelpTopic HelpTopic { get { return _helpTopic; } }
        public string OverviewUrl { get { return "~/" + this.PathID + _controlOverviewSubPath; } }
        public bool HasApplicationSampleLinks { get { return this._applicationSampleLinks.Count > 0; } }
        public IEnumerable<ILink> ApplicationSampleLinks { get { return _applicationSampleLinks; } }

        public IEnumerable<string> SamplePathIDs
        {
            get { return _samplePathIDs; }
        }

        public bool IsSamplesLoaded
        {
            get 
            {
                bool loaded = true;

                if (this.HasSampleGroups)
                {
                    foreach (var group  in this.SampleGroups)
                    {
                        if (!group.IsSamplesLoaded)
                            loaded = false;
                    }
                }

                if (this.HasSamples)
                    loaded = (_samples.Count == _samplePathIDs.Count);


                return loaded;
            }
        }
        public Sample FirstSample
        {
            get
            {
                Sample sample = null;

                if (this.HasSampleGroups && this.IsSamplesLoaded && this.SampleGroups.First().IsSamplesLoaded)
                    sample = this.SampleGroups.First().Samples.First();
                if (!this.HasSampleGroups && this.HasSamples && this.IsSamplesLoaded)
                    sample =  this.Samples.First();

                return sample;
            }
        }

        public Control()
        {
            this.LocalizedSampleStrings = new Dictionary<string, string>();
            this._samples = new List<Sample>();
            this._samplePathIDs = new List<string>();
            this._sampleGroups = new List<SampleGroup>();
            this._applicationSampleLinks = new List<ILink>();
        }

        public IEnumerable<ITableOfContentsEntity> TableOfContents
        {
            get 
            {
                if (this.HasSampleGroups)
                    return this.SampleGroups;

                return this.Samples;
            }
        }

        public void AddSampleGroup(SampleGroup group)
        {
            _sampleGroups.Add(group);
        }

        public void AddSampleUrlPath(string sampleUrlPath)
        {
            this._samplePathIDs.Add(sampleUrlPath);
        }
        
        public void LoadSamples(SampleRepository repository, bool excludeAspNetMvc)
        {
            if (this.HasSampleGroups)
            {
                List<SampleGroup> sampGrpToDelete = new List<SampleGroup>();
                foreach (var group in this.SampleGroups)
                {
                    group.LoadSamples(repository, excludeAspNetMvc);
                    if (!group.HasSamples)
                        sampGrpToDelete.Add(group);
                }

                foreach (SampleGroup group in sampGrpToDelete)
                    this._sampleGroups.Remove(group);
            }

            _samples.Clear();
            Sample sample;
            List<string> samplePathIDToDelete = new List<string>();
            foreach (string samplePathID in this._samplePathIDs)
            {
                sample = repository.GetSample(samplePathID, this);
                if (sample != null)
                {
                    if (excludeAspNetMvc && sample.IsAspNetMvc)
                        samplePathIDToDelete.Add(samplePathID);
                    else
                        this._samples.Add(sample);
                }
            }
            foreach (string samplePathID in samplePathIDToDelete)
                this._samplePathIDs.Remove(samplePathID);
        }

        public void GenerateHelpLinks(IResourceStrings resources, IConfig config)
        {
            if (!string.IsNullOrEmpty(this.ClientApiUrl))
            {
                if (this.IsJQueryMobile && this.ClientApiUrl.Trim().StartsWith("http"))
                {
                    _apiLink = new ApiLink(this.ClientApiUrl, this.Name);
                }
                else
                {
                    _apiLink = new ApiLink(this.ClientApiUrl, this.ClientApiUrl);
                }
                _apiLink.GenerateUrl(config);
            }

            if (!string.IsNullOrEmpty(this.HelpPageName))
            {
                _helpTopic = new HelpTopic(string.Format(resources.ControlHelpOverviewFormat, this.Name), this.HelpPageName);
                _helpTopic.GenerateUrl(config);
            }

            if (this.ForumNumber.HasValue)
            {
                _forumLink = new ForumLink(this.ForumNumber.Value, string.Format(resources.ControlForumFormat, this.Name));
                _forumLink.GenerateUrl(resources);
            }
        }

        public Control Copy()
        {
            return this.MemberwiseClone() as Control;
        }

        public Sample FindSample(string samplePathID)
        {
            if (this._samplePathIDs != null && this._samplePathIDs.Count > 0)
            {
                Sample s = this.Samples.FirstOrDefault(c => c.PathID == samplePathID);
                if (samplePathID != null)
                    return s;
                
            }
            
            foreach (SampleGroup group in this.SampleGroups)
            {
                Sample s = group.FindSample(samplePathID);
                if (s != null)
                    return s;
            }
            return null;
        }

        public void LoadApplicationSampleLinks(IEnumerable<ApplicationSample> appSamples)
        {
            foreach (ApplicationSample appSample in appSamples)
            {
                var matches = from c in appSample.Controls
                              where c.PathID == this.PathID
                              select c;

                if (matches.Count() > 0 && matches.First() != null)
                {
                    this._applicationSampleLinks.Add(appSample.Link);
                }
            }
        }

        public bool HasOverviewSample()
        {
            //switch (this.PathID)
            //{
            //    // these chart controls already have overview page in metadata folder
            //    case "data-chart":
            //    case "category-chart":
            //    case "doughnut-chart":
            //    case "funnel-chart":
            //    case "pie-chart":
            //    case "financial-chart":
            //    case "shape-chart":
            //        return false;
            //}
            return true;
        }
    }
}
