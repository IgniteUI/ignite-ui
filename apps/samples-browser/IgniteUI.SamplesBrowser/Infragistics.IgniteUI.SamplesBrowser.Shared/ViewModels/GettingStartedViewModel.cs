using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.ViewModels
{
    public class GettingStartedViewModel : ViewModelBase
    {
        public HelpContent GettingStartedContent { get; private set; }
        public bool IsjQueryMobile = false;

        public GettingStartedViewModel(IAppUrlHelper appUrlHelper, MasterTableOfContents tableOfContents, HelpContent helpContent, bool mobile)
            : base(appUrlHelper, tableOfContents)
        {
            this.IsjQueryMobile = mobile;
            this.PageTitle = this.IsjQueryMobile ? appUrlHelper.Resources.GettingStartedMobilePageTitle : appUrlHelper.Resources.GettingStartedPageTitle;
            this.PageDescription = this.IsjQueryMobile ? appUrlHelper.Resources.GettingStartedMobilePageDescription : appUrlHelper.Resources.GettingStartedPageDescription;
            this.PageKeywords = appUrlHelper.Resources.MetaKeywords + ", " + Resources.IndexPageKeywords;
            this.GettingStartedContent = helpContent;
        }
    }

}