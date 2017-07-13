using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Enums;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Util;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Entities
{
    public class Sample : IHasCode, ITableOfContentsEntity
    {
        private const string _nativeMobileSampleUrlFomrat = "{0}?mobileview=native&phoneTheme=ios";

        public string PathID;
        public Control Control;
        public string Title { get; set; }
		public string Description { get; set; }
		public string ShortDescription { get; set; }
        public string PageDescription { get; set; }
        public string PageKeywords { get; set; }
        public string ServerRuntime { get; set; }
        public string RedirectSourcePath { get; set; }
        public HighlightStatusValue Status { get; set; }
        public bool IsResponsive { get; set; }
        public bool IsOverview { get { return this.PathID == "overview"; } }
        public bool IsFullPostBack { get; set; }
        public bool IsOSS { get; set; }
        public string OSSSampleUrl { get; set; }
        public IEnumerable<HelpTopic> HelpTopics { get; set; }
        public IEnumerable<ApiLink> ApiLinks { get; set; }
        public SampleSize MinSampleSize { get; set; }
        public bool IsExcludedFromJsFiddle {get; set;}
        public bool ExcludeFromZip { get; set; }
        public bool HasHighlightStatus
        {
            get
            { return this.Status != HighlightStatus.None; }
        }
        public string Url
        {
            get
            {
                return string.Format("~/{0}/{1}", this.Control.PathID, this.PathID);
            }
        }

        public bool IsAspNetMvc
        {
            get
            {
                return this.ServerRuntime == XmlSchema.Values.ServerRuntime.ASPNETMVC;
            }
        }

        public string SamplePathResolved
        {
            get
            {
                return string.IsNullOrEmpty(RedirectSourcePath) ?
                    PathID : RedirectSourcePath.Split("/".ToCharArray())[1];
            }
        }

        public string ControlPathResolved
        {
            get
            {
                return string.IsNullOrEmpty(RedirectSourcePath) ?
                    Control.PathID : RedirectSourcePath.Split("/".ToCharArray())[0];
            }
        }

        public string ControlAspNetPathResolved
        {
            get
            {
                if (!this.IsAspNetMvc)
                    return null;

                return this.ControlPathResolved.Replace("-", "");                
            }
        }

        public string NativeMobileUrl
        {
            get
            {
                string url = null;
                if (this.Control.IsJQueryMobile)
                    url = string.Format(_nativeMobileSampleUrlFomrat, this.Url);
                return url;
            }
        }

        public string SampleViewPathResolved { get; set; }
        public string SampleControllerPathResolved { get; set; }
        public SampleCode Code { get; private set; }

        public void LoadSampleCode(SampleSourceCodeRepository builder)
        {
            this.Code = builder.GetSampleCode(this, new SourceCodeParsingOptions());
        }

        public void LoadHelpTopics(IConfig config)
        {
            foreach (var helpTopic in this.HelpTopics)
            {
                helpTopic.GenerateUrl(config);
            }
        }

        public void LoadApiLinks(IConfig config)
        {
            foreach (var apiLink in this.ApiLinks)
            {
                apiLink.GenerateUrl(config);
            }
        }

        internal void LoadSampleCode(SampleSourceCodeRepository builder, SourceCodeParsingOptions options)
        {
            this.Code = builder.GetSampleCode(this, options);
        }
    }
}
