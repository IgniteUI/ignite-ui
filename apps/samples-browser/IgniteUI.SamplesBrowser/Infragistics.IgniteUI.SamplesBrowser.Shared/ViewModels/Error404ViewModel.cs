using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.ViewModels
{
    public class Error404ViewModel : CustomErrorViewModelBase
    {
        public Error404ViewModel(IAppUrlHelper appUrlHelper, IResourceStrings resources)
            : base(appUrlHelper, resources)
        {
            this.Message = resources.Error404Message;
            this.Heading = resources.Error404Heading;
            this.PageTitle = resources.Error404PageTitle;
            this.ImageUrl = "~/images/404.png";
        }
    }
}
