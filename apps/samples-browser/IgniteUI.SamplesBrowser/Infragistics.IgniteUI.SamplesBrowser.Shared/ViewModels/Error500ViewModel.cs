using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.ViewModels
{
    public class Error500ViewModel : CustomErrorViewModelBase
    {
        public Error500ViewModel(IAppUrlHelper appUrlHelper, IResourceStrings resources)
            : base(appUrlHelper, resources)
        {
            this.Message = resources.Error500Message;
            this.Heading = resources.Error500Heading;
            this.PageTitle = resources.Error500PageTitle;
            this.ImageUrl = "~/images/500.png";
        }
    }
}
