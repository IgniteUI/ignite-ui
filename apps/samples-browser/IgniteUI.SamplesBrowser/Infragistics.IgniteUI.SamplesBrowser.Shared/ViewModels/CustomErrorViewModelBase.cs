using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.ViewModels
{
    public class CustomErrorViewModelBase : ICustomErrorViewModel
    {
        public string PageTitle { get; protected set; }
        public string Heading { get; protected set; }
        public string Message { get; protected set; }
        public string ImageUrl { get; protected set; }
		public bool IsLocalInstall { get; protected set; }

        public readonly IAppUrlHelper Url;

        protected CustomErrorViewModelBase(IAppUrlHelper appUrlHelper, IResourceStrings resources)            
        {
           Url = appUrlHelper;
        }
    }
}
