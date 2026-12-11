using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Entities
{
    public class ApplicationSample : ILink
    {
        private ControlGroup _controlGroup;
        
        public string ImageUrl;

        public string Description { get; set; }
        public string DownloadUrl { get; set; }
        public string GitUrl { get; set; }
        public string Name { get; set; }
        public string LinkText { get { return this.Name; } }
        public string Url { get; set; }
        public string ShortDescription { get; set; }
        public string ImageAltText { get { return this.Name; } }
        public ILink Link { get { return this; } }
        public IEnumerable<Control> Controls { get { return _controlGroup.Controls != null && _controlGroup.Controls.Count() > 0 ? _controlGroup.Controls : null; } }
                
        public void LoadControlsAndSamples(ControlRepository controlRepository, SampleRepository sampleRepository)
        {
            _controlGroup.LoadControls(controlRepository);

            foreach (var control in this._controlGroup.Controls)
            {
                control.LoadSamples(sampleRepository, false);
            }
        }

        public void SetControls(ControlGroup group)
        {
            this._controlGroup = group;
        }

        public ApplicationSample()
        {
            _controlGroup = new ControlGroup();
        }
    }
}
