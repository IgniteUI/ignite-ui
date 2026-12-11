using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Entities
{
    public class MasterTableOfContents : ITableOfContentsParent
    {
        private List<ITableOfContentsEntity> _tableOfContents;
        public ControlRepository ControlRepository { get; private set; }
        public SampleRepository SampleRepository { get; private set; }       

        public void Generate(ControlRepository controlRepository, SampleRepository sampleRepository)
        {
            LoadSamplesAndControls(this, controlRepository, sampleRepository);
        }
        public Sample FindSample(string samplePathID, string controlPathID)
        {
            return this.FindSample(this, samplePathID, controlPathID);
        }
        private Sample FindSample(ITableOfContentsParent tocParent, string samplePathID, string controlPathID)
        {
            ControlGroup controlGroup;
            Control control = null;
            ITableOfContentsParent newTocParent;
            List<ControlGroup> cntlGrpToDelete = new List<ControlGroup>();
            List<Control> cntlToDelete = new List<Control>();
            Sample s = null;
            foreach (ITableOfContentsEntity tocItem in tocParent.TableOfContents)
            {
                Type tocItemType = tocItem.GetType();

                if (tocItemType == typeof(ControlGroup))
                {
                    controlGroup = tocItem as ControlGroup;
                    if (controlGroup != null && controlGroup.ControlPathIDs.Contains(controlPathID))
                    {                        
                        control = controlGroup.Controls.FirstOrDefault(c => c.PathID == controlPathID);
                        if (control != null)
                            s = control.FindSample(samplePathID);
                    }
                }

                if (tocItemType == typeof(Control))
                {
                    control = tocItem as Control;
                    if (control != null && control.PathID == controlPathID)
                        s = control.FindSample(samplePathID);                    
                }

                if (s != null)
                    return s;

                newTocParent = tocItem as ITableOfContentsParent;

                if (newTocParent != null)
                    s = this.FindSample(newTocParent, samplePathID, controlPathID);
                if (s != null)
                    return s;
            }
            return null;
           
        }
        private void LoadSamplesAndControls(ITableOfContentsParent tocParent, ControlRepository controlRepository, SampleRepository sampleRepository)
        {
            ControlGroup controlGroup;
            Control control;
            ITableOfContentsParent newTocParent;
            List<ControlGroup> cntlGrpToDelete = new List<ControlGroup>();
            List<Control> cntlToDelete = new List<Control>();
            foreach (ITableOfContentsEntity tocItem in tocParent.TableOfContents)
            {
                Type tocItemType = tocItem.GetType();

                if (tocItemType == typeof(ControlGroup))
                {
                    controlGroup = tocItem as ControlGroup;
                    controlGroup.LoadControls(controlRepository);
                    LoadSamplesAndControls(controlGroup, controlRepository, sampleRepository);
                    if (controlGroup.ControlPathIDs.Count() < 1)
                        cntlGrpToDelete.Add(controlGroup);
                }

                if (tocItemType == typeof(Control))
                {
                    control = tocItem as Control;
                    control.LoadSamples(sampleRepository, this._excludeAspNetMvc);
                    LoadSamplesAndControls(control, controlRepository, sampleRepository);
                    if (this._excludeAspNetMvc && !control.HasSamples && !control.HasSampleGroups)
                        cntlToDelete.Add(control);                        
                }

                newTocParent = tocItem as ITableOfContentsParent;

                if (newTocParent != null)
                    LoadSamplesAndControls(newTocParent, controlRepository, sampleRepository);
            }
            if (cntlToDelete.Count > 0)
            {
                ControlGroup group = ((ControlGroup)tocParent);
                foreach (Control cnt in cntlToDelete)
                    group.RemoveControlFromToc(cnt);
                if (group.ControlPathIDs.Count() < 1)
                    cntlGrpToDelete.Add(group);        
                    
            }
            foreach (ControlGroup group in cntlGrpToDelete)
                _tableOfContents.Remove(group);
        }
        
        public IResourceStrings Resources { get; private set; }

        public IEnumerable<ITableOfContentsEntity> TableOfContents
        {
            get { return _tableOfContents; }
        }

        public MasterTableOfContents(IEnumerable<ITableOfContentsEntity> tableOfContents, IResourceStrings resources) 
        {
            _tableOfContents = tableOfContents.ToList();
            this.Resources = resources;
        }
        bool _excludeAspNetMvc = false;
        public MasterTableOfContents(IEnumerable<ITableOfContentsEntity> tableOfContents, IResourceStrings resources, bool excludeAspNetMvc)
        {
            _tableOfContents = tableOfContents.ToList();
            this._excludeAspNetMvc = excludeAspNetMvc;
            this.Resources = resources;
        }


    }
}
