using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Text;
using System.Web;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Util
{
    public class ConfigBase: IConfig
    {
        private string[] _mobileDevices = { "android", "windows phone", "iphone", "ipod", "blackberry", "opera mini", "webos", "zunewp7", "iemobile" };

        protected virtual bool GetBoolAppSetting(string key, bool checkNull = true)
        {
            key = GetAppSetting(key, checkNull);
            return string.IsNullOrEmpty(key) ? false : bool.Parse(key);
        }

        protected virtual string GetAppSetting(string key, bool checkNull = true)
        {
            string value = ConfigurationManager.AppSettings[key];

            if (value == null && checkNull)
                throw new Exception(string.Format(ExceptionText.ConfigSettingExceptionFormatString, key));

            return value;
        }

        public string DataFileRoutePath { get; private set; }
        public string ControllersNamespace;
        public string ModelsNamespace { get; private set; }
        public string DefaultCulture { get; private set; }
        public string ApplicationSampleUrlRoot { get { return GetAppSetting("AppSampleUrlRoot"); } }
        public string MainApiUrl { get { return GetAppSetting("MainApiUrl"); } }
        public string MainApiUrlFormat { get { return GetAppSetting("MainApiUrlFormat"); } }
        public string HelpDocUrl { get { return GetAppSetting("HelpDocUrl"); } }
        public string HelpDocUrlFormat { get { return GetAppSetting("HelpDocUrlFormat"); } }        

        public string ZipInstallSampleBrowserUrl { get { return GetAppSetting("ZipInstallSampleBrowserUrl"); } }
        
        /*** JsFiddle GitHub Implementation ***/
        public string JQueryVersion { get { return GetAppSetting("JQueryVersion"); } }
        public string JQueryForMobileVersion { get { return GetAppSetting("JQueryForMobileVersion"); } }
        public bool DisableJsFiddle { get { return GetBoolAppSetting("DisableJsFiddle"); } }

        public string JsFiddleGitHubUrl { get { return GetAppSetting("JsFiddleGitHubUrl"); } }
        public string JsFiddleGitHubRepository { get { return GetAppSetting("JsFiddleGitHubRepository"); } }
        public string JsFiddleGitHubUserName { get { return GetAppSetting("JsFiddleGitHubUserName"); } }
        /*** JsFiddle GitHub Implementation ***/

        public bool UseVirtualProductSource { get { return GetBoolAppSetting("UseVirtualProductSource"); } }
        public bool ReplaceLocalizedStringsAtRuntime { get { return GetBoolAppSetting("ReplaceLocalizedStringsAtRuntime"); } }
        public bool IsLocalInstall { get { return GetBoolAppSetting("IsLocalInstall", false); } }
        public bool EnableLocalInstallGen { get { return GetBoolAppSetting("EnableLocalInstallGen"); } }

        public string ModernizrCdnUrl { get { return GetAppSetting("ModernizrCDNUrl"); } }
        public string jQueryCdnUrl { get { return GetAppSetting("jQueryCDNUrl"); } }
        public string jQueryUiCdnUrl { get { return GetAppSetting("jQueryUICDNUrl"); } }
        public string jQueryMobileJsCdnUrl { get { return GetAppSetting("jQueryMobileCDNJsUrl"); } }
        public string jQueryMobileStructureCdnUrl { get { return GetAppSetting("jQueryMobileCDNStructureUrl"); } }
        public string jQueryCdnUrlForMobile { get { return GetAppSetting("jQueryCDNUrlForMobile"); } }
        public string IgCdnRoot { get { return GetAppSetting("IGCdnRoot"); } }
        public string BingMapsKey { get { return GetAppSetting("bingMapsKey"); } }
        public string PrismJS { get { return GetAppSetting("PrismJS"); } }
        public string Host { get { return GetAppSetting("Host"); } }
        public string SamplesBrowserRoot { get { return GetAppSetting("SamplesBrowserRoot", false); } }

        public string CanonicalUrlEn { get { return GetAppSetting("CanonicalUrlEn", false); } }
        public string CanonicalUrlJa { get { return GetAppSetting("CanonicalUrlJa", false); } }

        public string GADomain 
        { 
            get 
            {
                string domain = this.GetHttpContext().Request.Url.DnsSafeHost;
                
                // remove www. for consistency
                domain = domain.TrimStart("www.".ToCharArray());

                // make sure it is a known server else null
                domain = domain.Contains("igniteui.local") || domain.Contains("igniteui.com") ? domain : null;

                return domain;
            } 
        }

        public IEnumerable<string> ScriptsReferencedOnMasterPage {
            get
            {
                return new List<string>
                {
                    "/js/jquery.min.js",
                    "/js/jquery-ui.min.js",
                    "/js/modernizr.min.js",
                    //"/js/apiviewer.js", - no longer on all pages.
                    //"/js/map-helper.js", These are no longer on all pages
                    //"/igniteui/js/infragistics.core.js",
                    //"/igniteui/js/infragistics.lob.js"
                };
            }
        }

        public IEnumerable<string> StyleSheetsReferencedOnMasterPage 
        {
            get
            {
                return new List<string>
                {
                    "/css/apiviewer.css",
                    // Excludes the directory so that it gets processed no matter which theme is used
                    "infragistics.theme.css",
                    "/css/structure/infragistics.css"
                };
            }
        }

        public bool IsHttps 
        {
            get
            {
                return this.GetHttpContext().Request.ServerVariables["HTTPS"] == "on";
            }
        }

        protected ConfigBase()
        {
            DataFileRoutePath = "js-data";
            ControllersNamespace = "IgniteUI.SamplesBrowser.Controllers";
            ModelsNamespace = "IgniteUI.SamplesBrowser.Models";            
            DefaultCulture = "EN";
        }

        public virtual HttpContextBase GetHttpContext()
        {
            return new HttpContextWrapper(HttpContext.Current);
        }


        public string GetRequestQueryString(string queryString)
        {
            return this.GetHttpContext().Request.QueryString[queryString];
        }

        public string GetMobileDeviceFromRequest()
        {
            string mobileDevice = "";
            int supportedThemes = 2;
            var request = this.GetHttpContext().Request;
            string userAgent = request.UserAgent.ToLower();

            if (request != null && ((request.Browser != null && request.Browser.IsMobileDevice) ||
                request.UserAgent != null) && (userAgent.Contains("ipad") ||
                (userAgent.Contains("android") && !userAgent.Contains("mobile"))))
            {                
                var index = System.Array.FindIndex(_mobileDevices, row => userAgent.Contains(row));
                if (index >= 0 && index < _mobileDevices.Length)
                {
                    mobileDevice = _mobileDevices[index] != null && index < supportedThemes ? _mobileDevices[index].Trim().Replace(" ", "") : "ios";                    
                }
            }

            return mobileDevice;
        }

        public string GetApplicationRootUrl()
        {
            var request = this.GetHttpContext().Request;
            int port = request.Url.Port;
            string scheme = request.Url.Scheme;
            string host = request.Url.DnsSafeHost;
            string appPath = request.ApplicationPath;

            var sb = new StringBuilder();

            sb.AppendFormat("{0}://{1}", scheme, host);

            if (port != 80 && port != 443)
                sb.Append(string.Format(":{0}", port));

            if (appPath != "/")
                sb.Append(appPath);
            return sb.ToString();
        }
    }
}
