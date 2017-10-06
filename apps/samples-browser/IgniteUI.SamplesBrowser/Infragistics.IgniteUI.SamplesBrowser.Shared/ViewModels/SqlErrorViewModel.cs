using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.ViewModels
{
    public class SqlErrorViewModel : CustomErrorViewModelBase
    {
        public SqlErrorViewModel(IAppUrlHelper appUrlHelper, IResourceStrings resources)
            : base(appUrlHelper, resources) 
        {
            this.Heading = resources.ErrorSqlHeading;
            this.Message = resources.ErrorSqlMessage;
            this.PageTitle = resources.ErrorSqlPageTitle;
            this.ImageUrl = "~/images/500.png";
        }
    }
}
