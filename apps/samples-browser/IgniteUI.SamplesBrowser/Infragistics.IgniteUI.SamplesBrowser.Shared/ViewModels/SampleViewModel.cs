using System.Web.Routing;
using System.Web;
using System.Collections.Generic;
using System.Linq;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Util;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Enums;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;


namespace Infragistics.IgniteUI.SamplesBrowser.Shared.ViewModels
{
    public class SampleViewModel : ViewModelBase
    {
        #region Private Members

        private const string _phonePortraitCssClass = "sb-min-phone-portrait";
        private const string _phoneLandscapeCssClass = "sb-min-phone-landscape";
        private const string _tabletPortraitCssClass = "sb-min-tablet-portrait";
        private const string _tabletLandscapeCssClass = "sb-min-tablet-landscape";
        private const string _desktopCssClass = "sb-min-desktop";
        private const string _fallbackImageUrlFormatString = "~/images/fallbacks/{0}/{1}.png";
        private const string _fullHtmlSampleUrlFormatString = "~/htmlsamples/{0}/{1}.html";
        private const string _fullAspNetSampleUrlFormatString = "~/aspnet/{0}/{1}";

        private string _minSampleSizeCssClass;
        private List<HelpTopic> _helpTopics;
        private List<ApiLink> _apiLinks;
        private ForumLink _forumLink;

        private string DetermineMinSampleCssClass()
        {
            string cssClass;

            switch (this.Sample.MinSampleSize)
            {
                case SampleSize.PhoneLandscape:
                    cssClass = _phoneLandscapeCssClass;
                    break;
                case SampleSize.TabletPortrait:
                    cssClass = _tabletPortraitCssClass;
                    break;
                case SampleSize.TabletLandscape:
                    cssClass = _tabletLandscapeCssClass;
                    break;
                case SampleSize.Desktop:
                    cssClass = _desktopCssClass;
                    break;
                default:
                    cssClass = _phonePortraitCssClass;
                    break;
            }

            return cssClass;
        }

        #endregion //Private Members

        #region Internal Members


        private string _mobileTheme;


        #endregion //Internal Members

        #region Public Members
        /* This will be used for the zip file localinstall to display a sample is not 
         fully functioning message. */
        public string RuntimeEnvLimitationMsg { get; set; }
        public string RuntimeEnvLimitationWrkUrl { get; set; }
        public bool ShowMobileSampleUI = true;
        public bool HasApiLinks { get { return this.ApiLinks.Count() > 0; ; } }
        public bool HasHelpTopics { get { return this.HelpTopics.Count() > 0; } }
        public bool HasForumLinks { get { return this.ForumLink != null; } }
        public Sample Sample { get; private set; }
        public string MobileSampleUrl { get; private set; }
        public bool IsMobileSampleRunningOnDesktop { get; set; }        
        public IEnumerable<HelpTopic> HelpTopics
        {
            get
            {
                if (_helpTopics == null)
                {

                    if (this.Sample != null)
                        _helpTopics = this.Sample.HelpTopics.ToList();
                    else
                        _helpTopics = new List<HelpTopic>();

                    HelpTopic topic = this.Sample.Control.HelpTopic;
                    if (topic != null)
                    {
                        _helpTopics.Insert(0, topic);
                    }
                }

                return _helpTopics;
            }
        }
        public IEnumerable<ApiLink> ApiLinks
        {
            get
            {
                if (_apiLinks == null)
                {
                    if (this.Sample != null)
                    {
                        _apiLinks = this.Sample.ApiLinks.ToList();
                    }
                    else
                    {
                        _apiLinks = new List<ApiLink>();
                    }

                    ApiLink apiLink = this.Sample.Control.ApiLink;
                    if (apiLink != null)
                    {
                        _apiLinks.Insert(0, apiLink);
                    }
                }

                return _apiLinks;
            }
        }
        public ForumLink ForumLink {
            get
            {
                if (_forumLink == null)
                {
                    if (this.Sample != null && this.Sample.Control != null)
                    {
                        this._forumLink = this.Sample.Control.ForumLink;
                    }
                }

                return _forumLink;
            }
        }
        public string AbsoluteSampleUrl { get { return Url.ToAbsoluteUrl(this.SampleUrl); } }
        public string SampleUrl { get { return string.Format("~/{0}/{1}", this.Sample.Control.PathID.ToLower(), this.Sample.PathID.ToLower()); } }
        public string EmailSampleUrl
        {
            get
            {
                return string.Format("mailto:?subject={0}&body={1}", this.PageTitle, this.AbsoluteSampleUrl);
            }
        }
        public string MinSampleSizeCssClass
        {
            get
            {
                if (string.IsNullOrEmpty(_minSampleSizeCssClass))
                    _minSampleSizeCssClass = DetermineMinSampleCssClass();

                return _minSampleSizeCssClass;
            }
        }
        public string NativeSampleRelativeUrl
        {
            get
            {
                string url;

                if (this.Sample.Code.HasView)
                    url = string.Format(_fullAspNetSampleUrlFormatString, this.Sample.Control.PathID.Replace("-",""), this.Sample.PathID);
                else
                    url = string.Format(_fullHtmlSampleUrlFormatString, this.Sample.Control.PathID, this.Sample.PathID);

                return url;
            }
        }

        /// <summary>
        /// Get currently selected mobile phone theme.
        /// </summary>
        public string MobilePhoneTheme
        {
            get
            {
                if (this.Sample.Control.IsJQueryMobile)
                {
                    if (string.IsNullOrEmpty(_mobileTheme))
                        _mobileTheme = GetMobileTheme();
                    // phoneTheme parameter is set by igCombo-theme-selector in _RunningSample.cshtml
                    //string theme = Url.Config.GetHttpContext().Request.QueryString["phoneTheme"];
                    //string theme = Url.Config.GetRequestQueryString("phoneTheme");
                    //return !string.IsNullOrEmpty(theme) ? theme : !string.IsNullOrEmpty(mobileModel) ? mobileModel : "ios";
                }

                return _mobileTheme;
            }
        }

        private string GetMobileTheme()
        {
            string mobileDevice = Url.Config.GetMobileDeviceFromRequest();
            string theme = Url.Config.GetRequestQueryString("phoneTheme");
            return !string.IsNullOrEmpty(theme) ? theme : !string.IsNullOrEmpty(mobileDevice) ? GetThemeFromDevice(mobileDevice) : "ios";
        }

        private string GetThemeFromDevice(string mobileDevice)
        {
            if (!string.IsNullOrEmpty(mobileDevice))
            {
                switch (mobileDevice)
                {
                    case "windowsphone": mobileDevice += "/dark"; break;
                    case "android": mobileDevice += "/holodark"; break;
                }
            }

            return mobileDevice;
        }

        public void LoadSample(Sample sample, IConfig config, SourceCodeParsingOptions options = null)
        {
            this.Sample = sample;
            this.Sample.Control.GenerateHelpLinks(this.Resources, config);
            this.Sample.LoadHelpTopics(config);
            this.Sample.LoadApiLinks(config);
			this.Sample.Description = ((options == null || !options.IsLocalInstall) ? this.Url.ReplaceRelativeUrls(sample.Description) : sample.Description);
			// TODO
			if (this.Sample.ShortDescription != null)
			{
				this.Sample.ShortDescription = ((options == null || !options.IsLocalInstall) ? this.Url.ReplaceRelativeUrls(sample.ShortDescription) : sample.ShortDescription);
			}

            string val = sample.IsOverview ? sample.Control.Description : sample.Description;
			if (!sample.IsOverview && sample.ShortDescription != null)
			{
				val = sample.ShortDescription + val;
			}
            if (!string.IsNullOrEmpty(val))
                val = val.Replace("\n", "").Replace("\r", "").Trim();
            this.PageDescription = val;
			val = (sample.IsOverview ? "" : sample.Title + ", ") + this.Sample.Control.Name;
            string str = this.Sample.PageKeywords;
            if (!string.IsNullOrEmpty(str))
                val += ", " + str.Replace("\n", "").Replace("\r", "").Trim();
            str = Resources.MetaKeywords;
            if (!string.IsNullOrEmpty(str))
                val += ", " + str.Replace("\n", "").Replace("\r", "").Trim();
            this.PageKeywords = val;
            if (sample.IsOverview)
                this.PageTitle = string.Format(Resources.ComponentTitleFormat, Resources.ProductTitle, this.Sample.Control.Name);
            else
                this.PageTitle = string.Format(Resources.SampleTitleFormat, Resources.ProductTitle, this.Sample.Title, this.Sample.Control.Name);

            if (sample.IsAspNetMvc)
            {
                this.Sample.Code.JsFiddleSettings = new JsFiddleSettings(false);
            }
            else
            {
                if (Url.Config.DisableJsFiddle)
                    this.Sample.Code.JsFiddleSettings = new JsFiddleSettings(false);
                else
                {
                    string culture = Resources.Culture;
                    JsFiddleSettings fiddleSettings = new JsFiddleSettings(true && !sample.IsExcludedFromJsFiddle);
                    fiddleSettings.JsFiddleGitHubUrl = Url.Config.JsFiddleGitHubUrl;
                    if (!fiddleSettings.JsFiddleGitHubUrl.EndsWith("/"))
                        fiddleSettings.JsFiddleGitHubUrl += "/";
                    fiddleSettings.JsFiddleGitHubUrl = string.Format("{0}jquery/{1}/{2}/{3}/tree/master/{4}/HtmlSamples/{5}/{6}/", fiddleSettings.JsFiddleGitHubUrl,
                        (sample.Control.IsJQueryMobile ? Url.Config.JQueryForMobileVersion : Url.Config.JQueryVersion),
                        Url.Config.JsFiddleGitHubUserName,
                        Url.Config.JsFiddleGitHubRepository,
                        culture,
                        (sample.ControlPathResolved == "tree" ? "tree-control" : sample.ControlPathResolved.ToLower()),
                        sample.SamplePathResolved.ToLower());
                    this.Sample.Code.JsFiddleSettings = fiddleSettings;
                }
            }

            if (sample.Control.IsJQueryMobile)
            {
                this.MobileSampleUrl = string.Format("{0}?mobileview=desktop", this.SampleUrl);

                string mobileView = Url.Config.GetRequestQueryString("mobileview");
                this.IsMobileSampleRunningOnDesktop = (mobileView == "desktop") ? true : false;
            }
            else
            {
                if (!string.IsNullOrEmpty(this.Sample.Code.ThemeDirectory))
                    this.ThemeDirectory = this.Sample.Code.ThemeDirectory;
            }
        }

        public SampleViewModel(IAppUrlHelper urlHelper, MasterTableOfContents tableOfContents)
            : base(urlHelper, tableOfContents) { }

        #endregion //Public Members
    }
}
