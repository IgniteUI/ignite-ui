using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using Infragistics.IgniteUI.SamplesBrowser.Shared.ViewModels;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace IgniteUI.Help.Models.ViewModels
{
    public class IndexViewModel : ViewModelBase
    {
        public string Content { get; set; }

        public IndexViewModel(IAppUrlHelper appUrlHelper, MasterTableOfContents tableOfContents)
            : base(appUrlHelper, tableOfContents)
        {

        }
    }
}