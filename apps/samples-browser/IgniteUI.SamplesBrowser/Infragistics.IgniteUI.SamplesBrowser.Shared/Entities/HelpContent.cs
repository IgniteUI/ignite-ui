using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using System.Collections.Generic;
using System.Text;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Entities
{
    public class HelpContent : IHelpElement, IHasTitle, IHasHelpElements
    {
        private List<IHelpElement> _children;
        private List<Sample> _samples;
        private List<string> _headSourceCodes;
        private bool _isHeadSourceCombined = false;
        private string _lastCombinedHeadSource;

        public bool HasTitle { get { return !string.IsNullOrEmpty(Title); } }
        public string Title { get; set; }
        public IEnumerable<IHelpElement> ChildHelpElements { get { return _children; } }
        public IEnumerable<Sample> Samples { get { return _samples; } }
        public string CombinedRunningHeadSource {
            get
            {
                if (!this._isHeadSourceCombined)            
                    _lastCombinedHeadSource = CombineHeadSource();

                return _lastCombinedHeadSource;
            }
        }

        private string CombineHeadSource()
        {
            StringBuilder sb = new StringBuilder();
            foreach (var headSource in this._headSourceCodes)
            {
                sb.Append(headSource);
            }
            _isHeadSourceCombined = true;
            return sb.ToString();
        }

        public void AddChildHelpElement(IHelpElement helpElement) 
        { 
            _children.Add(helpElement); 
        }

        public HelpContent()
        {
            this._children = new List<IHelpElement>();
            this._samples = new List<Sample>();
            this._headSourceCodes = new List<string>();
        }

        public void AddHeadSourceCode(string headSourceCode)
        {
            this._headSourceCodes.Add(headSourceCode);
            this._isHeadSourceCombined = false;
        }

        public void AddSample(Sample sample)
        {
            this._samples.Add(sample);
        }
    }
}