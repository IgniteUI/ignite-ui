using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories;
using System.Collections.Generic;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Enums;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Entities
{
    public class ControlGroup : ITableOfContentsParent
    {
        private List<string> _controlPathIDs;
        private List<Control> _controls;
        private string _linkUrl;

        public string Title { get; set; }
        public string CssClass { get; set; }
        public string LinkUrl { get { return this._linkUrl.StartsWith("~/") ? this._linkUrl : "~/" + this._linkUrl; } }
        public IEnumerable<string> ControlPathIDs { get { return _controlPathIDs; } }
        public IEnumerable<Control> Controls { get { return _controls; } }
        public bool IsControlsLoaded { get { return (_controlPathIDs.Count == _controls.Count); } }
        public HighlightStatusValue Status { get; set; }

        public ControlGroup(string title)
        {
            this.Title = title;
            this._controlPathIDs = new List<string>();
            this._controls = new List<Control>();
        }

        public ControlGroup(string title, string className, string linkUrl, HighlightStatusValue status)
        {
            this.CssClass = className;
            this.Title = title;
            this._linkUrl = linkUrl;
            this.Status = status;
            this._controlPathIDs = new List<string>();
            this._controls = new List<Control>();
        }

        public ControlGroup()
        {
            this._controlPathIDs = new List<string>();
            this._controls = new List<Control>();
        }

        public void AddControlPathID(string controlPathID)
        {
            this._controlPathIDs.Add(controlPathID);
        }
        
        public void LoadControls(ControlRepository repository)
        {
            _controls.Clear();
            Control control;
            foreach (string controlPathID in this._controlPathIDs)
            {
                control = repository.GetControl(controlPathID);
                if (control != null)
                    _controls.Add(control);
            }
        }

        public void LoadControlsAndSamples(ControlRepository controlRepository, SampleRepository sampleRepository, bool excludeAspNetMvc)
        {
            this.LoadControls(controlRepository);
            List<Control> controlsToDelete = new List<Control>();
            foreach (var control in this.Controls)
            {
                control.LoadSamples(sampleRepository, excludeAspNetMvc);
                if (!control.HasSamples)
                    controlsToDelete.Add(control);
            }
            foreach (Control control in controlsToDelete)
            {
                this._controlPathIDs.Remove(control.PathID);
                this._controls.Remove(control);
            }
        }

        public IEnumerable<ITableOfContentsEntity> TableOfContents
        {
            get { return _controls; }
        }


        public void RemoveControlFromToc(Control control)
        {
            this._controlPathIDs.Remove(control.PathID);
            this._controls.Remove(control);
        }
    }
}