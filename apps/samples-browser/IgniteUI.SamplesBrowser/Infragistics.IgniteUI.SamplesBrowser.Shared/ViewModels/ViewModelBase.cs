using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using System;
using System.ComponentModel;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.ViewModels
{
    public abstract class ViewModelBase
    {
        private Nullable<bool> _showDownloadButton = null;
        private string _themeDirectory = "infragistics";

        protected string ProcessHighlightedText(string originalText, string commaDelimittedHighlightStrings, string highlightStringFormat)
        {
            string[] highlightStrings = commaDelimittedHighlightStrings.Split(",".ToCharArray());

            foreach (string highlightString in highlightStrings)
            {
                originalText = originalText.Replace(highlightString, string.Format(highlightStringFormat, highlightString));
            }

            return originalText;
        }

        protected ViewModelBase(IAppUrlHelper appUrlHelper, MasterTableOfContents tableOfContents)
        {
            if (appUrlHelper == null)
                throw new ArgumentNullException("appUrlHelper");
            if (tableOfContents == null)
                throw new ArgumentException("tableOfContents");

            Resources = appUrlHelper.Resources;
            Url = appUrlHelper;
            this.MasterTableOfContents = tableOfContents;
            this.ShowGettingStartedSection = false;
        }

        public string ThemeDirectory { get { return this._themeDirectory; } set { this._themeDirectory = value; } }
        public string ThemeCssUrl { get { return string.Format("~/igniteui/css/themes/{0}/infragistics.theme.css", this.ThemeDirectory); } }
        public string MainApiLink { get { return this.Url.Config.MainApiUrl; } }        
        public string PageTitle { get; set; }
        public string PageDescription { get; set; }
        public string PageKeywords { get; protected set; }
        public bool ShowGettingStartedSection { get; protected set; }
		public bool IsLocalInstall { get; set; }
        public bool ShowDownloadButton 
        {
            get
            {
                return (this._showDownloadButton == null) ? !this.Url.Config.IsLocalInstall : _showDownloadButton.Value;
            }
            set
            {
                _showDownloadButton = value;
            }
        }
        public readonly IResourceStrings Resources;
        public readonly IAppUrlHelper Url;
        public readonly MasterTableOfContents MasterTableOfContents;

        public string GetGettingStartedDescription(string url)
        {
            return string.Format(this.Resources.GettingStartedDescriptionFormat, url);
        }
    }
}