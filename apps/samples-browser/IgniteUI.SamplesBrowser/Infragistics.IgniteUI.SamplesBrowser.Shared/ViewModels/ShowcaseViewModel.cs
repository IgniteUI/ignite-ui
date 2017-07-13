using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.ViewModels
{
    public class ShowcaseViewModel: ViewModelBase
    {
        /* This will be used for the zip file localinstall to display a sample is not 
         fully functioning message. */
        public bool LocalZipInstall { get; set; }
        public IEnumerable<ApplicationSample> ApplicationSamples { get; private set; } 

        public ShowcaseViewModel(IAppUrlHelper appUrlHelper, MasterTableOfContents tableOfContents, IEnumerable<ApplicationSample> appSamples)
            : base(appUrlHelper, tableOfContents) 
        {
            this.PageTitle = appUrlHelper.Resources.ShowcasePageTitle;
            this.PageDescription = appUrlHelper.Resources.ShowcasePageDescription;
            this.PageKeywords = appUrlHelper.Resources.MetaKeywords + ", " + Resources.IndexPageKeywords;
            this.ApplicationSamples = appSamples;
        }
    }
}
