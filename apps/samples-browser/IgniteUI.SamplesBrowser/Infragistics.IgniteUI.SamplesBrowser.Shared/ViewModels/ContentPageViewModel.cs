using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.ViewModels
{
    public class ContentPageViewModel : ViewModelBase
    {
        public HelpHtmlContent Content { get; private set; }

        public ContentPageViewModel(IAppUrlHelper appUrlHelper, MasterTableOfContents tableOfContents, HelpHtmlContent helpContent, string pageTitle)
            : base(appUrlHelper, tableOfContents)
        {
            this.PageTitle = pageTitle;
            this.PageDescription = "overview page";
            this.PageKeywords = appUrlHelper.Resources.MetaKeywords + ", " + Resources.IndexPageKeywords;
            helpContent.Content = helpContent.Content.Replace("~/", appUrlHelper.ToAbsoluteUrl("~/"));
            this.Content = helpContent;
            this.ShowDownloadButton = false;
        }
    }

}