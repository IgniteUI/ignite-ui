using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories;
using System.Collections.Generic;
using System.Linq;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Entities
{
    public class SampleGroup : ITableOfContentsParent, IHasSamples
    {
        private List<string> _samplePathIDs;
        private List<Sample> _samples;

        public string Title { get; set; }
        public string CssClass { get; set; }
        public IEnumerable<string> SamplePathIDs { get { return _samplePathIDs; } }
        public IEnumerable<Sample> Samples { get { return _samples; } }
        public bool IsSamplesLoaded { get { return (_samplePathIDs.Count == _samples.Count); } }
        public bool IsNamelessGroup { get { return string.IsNullOrEmpty(Title); } }
        public Control Control { get; private set; }

        public SampleGroup(string title, Control control)
        {
            this.Title = title;
            this._samplePathIDs = new List<string>();
            this.Control = control;
            this._samples = new List<Sample>();
        }

        public SampleGroup(string title, string className, Control control)
        {
            this.Title = title;
            this.CssClass = className;
            this._samplePathIDs = new List<string>();
            this._samples = new List<Sample>();
            this.Control = control;
        }

        public void AddSampleUrlPath(string sampleUrlPath)
        {
            this._samplePathIDs.Add(sampleUrlPath);
        }

        public void LoadSamples(SampleRepository repository, bool excludeAspNetMvc)
        {
            _samples.Clear();
            Sample sample;
            List<string> samplePathIDToDelete = new List<string>();
            foreach (string samplePathID in this._samplePathIDs)
            {
                sample = repository.GetSample(samplePathID, this.Control);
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

        public IEnumerable<ITableOfContentsEntity> TableOfContents
        {
            get { return this.Samples; }
        }

        public bool HasSamples
        {
            get { return this._samplePathIDs.Count > 0; }
        }

        public Sample FindSample(string samplePathID)
        {
            if (this._samplePathIDs != null && this._samplePathIDs.Count > 0)
            {                
                Sample s = this.Samples.FirstOrDefault(c => c.PathID == samplePathID);
                return s;                            
            }
            return null;
        }
    }
}