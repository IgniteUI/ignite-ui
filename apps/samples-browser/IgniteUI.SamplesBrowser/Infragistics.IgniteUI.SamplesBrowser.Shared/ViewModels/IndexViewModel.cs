using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Enums;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories;
using System;
using System.Collections;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Web;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.ViewModels
{
    public class IndexViewModel : ViewModelBase
    {
        const string TITLE_HIGHLIGHT_TEXT_HTML_FORMAT = "<span>{0}</span>";
        /* This will be used for the zip file localinstall to display a sample is not 
         fully functioning message. */
        public bool LocalZipInstall { get; set; }
        public string ControlListTitleHtml { get { return ProcessHighlightedText(
            Resources.HomePageTitle, Resources.HomePageTitleHighlightedWords, TITLE_HIGHLIGHT_TEXT_HTML_FORMAT); } }
        public IEnumerable<ApplicationSample> ApplicationSamples {get; private set;}
        public IEnumerable<ControlGroup> IndexControlList
        {
            get
            {
                IEnumerable<ControlGroup> controlGroups = null;
                TableOfContentsGroup mainTocGroup = this.MasterTableOfContents.TableOfContents.OfType<TableOfContentsGroup>().First();
                if (mainTocGroup != null)
                    controlGroups = mainTocGroup.TableOfContents.OfType<ControlGroup>();
                return controlGroups;
            }
        }

        public string PageContentBlock {
            get
            {
                TableOfContentsPageContentBlock pageBlock = this.MasterTableOfContents.TableOfContents.OfType<TableOfContentsPageContentBlock>().First();
                if (pageBlock != null)
                    return pageBlock.Content.Replace("~/", this.Url.ToAbsoluteUrl("~/"));
                return string.Empty;
            }
        }

        public IndexViewModel(IAppUrlHelper appUrlHelper, MasterTableOfContents tableOfContents, IEnumerable<ApplicationSample> appSamples)
            : base(appUrlHelper, tableOfContents) 
        {
            this.PageTitle = appUrlHelper.Resources.IndexPageTitle;
            this.PageDescription = appUrlHelper.Resources.MetaDescription;
            this.PageKeywords = appUrlHelper.Resources.MetaKeywords + ", " + Resources.IndexPageKeywords;
            this.ApplicationSamples = appSamples;
            this.ShowGettingStartedSection = true;
            this.ShowDownloadButton = false;
        }
    }
    
}