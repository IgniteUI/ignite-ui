using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Enums;
using System;
using System.Collections;
using System.Text;
using System.Text.RegularExpressions;
using Microsoft.AspNetCore.Http.Extensions;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Util
{
	public class AppUrlHelperBase : IAppUrlHelper
    {
        private const string ComponentImageUrlFormatString = "~/images/marketing/components/{0}";
        private const string _relativeUrlRegex = "href *= *[\"']~/";

        private string CreateAbsoluteUrl(string[] p)
        {
            StringBuilder sb = new StringBuilder();
            string part;

            for (int i = 0; i < p.Length; i++)
            {
                part = p[i];

                if (part.StartsWith("/"))
                    part = part.TrimStart("/".ToCharArray());
                if (part.EndsWith("/"))
                    part = part.TrimEnd("/".ToCharArray());

                if (i == p.Length - 1)
                    sb.Append(part);
                else
                    sb.AppendFormat("{0}/", part);
            }

            return sb.ToString();
        }

        private string ApplyUrlScheme(string url, UrlScheme scheme)
        {
            string http = "http:";
            string https = "https:";
            string schemelessUrl = "";
            string outputUrl;

            if (url.StartsWith(https, StringComparison.CurrentCultureIgnoreCase))
            {
                schemelessUrl = url.TrimStart(https.ToCharArray());
            }

            if (url.StartsWith(http, StringComparison.CurrentCultureIgnoreCase))
            {
                schemelessUrl = url.TrimStart(http.ToCharArray());
            }

            if (url.StartsWith("/", StringComparison.CurrentCultureIgnoreCase))
            {
                if (url.StartsWith("//", StringComparison.CurrentCultureIgnoreCase))
                {
                    schemelessUrl = url;
                }

                else
                {
                    schemelessUrl = "/" + url;
                }
            }

            switch (scheme)
            {
                case UrlScheme.Http:

                    outputUrl = !string.IsNullOrEmpty(schemelessUrl) ? http + schemelessUrl : url;

                    break;
                case UrlScheme.Https:

                    outputUrl = !string.IsNullOrEmpty(schemelessUrl) ? https + schemelessUrl : url;

                    break;
                case UrlScheme.Schemeless:

                    outputUrl = !string.IsNullOrEmpty(schemelessUrl) ? schemelessUrl : url;

                    break;
                default:
                    outputUrl = url;
                    break;
            }

            return outputUrl;
        }

        public IConfig Config { get; protected set; }
        public IFileSystem FileSystem { get; protected set; }
        public IResourceStrings Resources { get; protected set; }


        public readonly string ForumsImageUrl = "~/images/helpnav/forums.png";
        public readonly string RelativeSampleImagePath = "~/images/samples";
        public readonly string VirtualProductSourcePath = "http://localhost/ig_ui";
        public readonly string VirtualProductMobileSourcePath = "http://localhost/ig_mobileui";
        public readonly string VideoUrlRoot = "http://www.infragistics.com/products/jquery/grid/videos/";

        public string HelpDocumentationImageUrl { get { return "~/images/helpnav/help.png"; } }
        public string ClientApiDocsImageUrl { get { return "~/images/helpnav/api.png"; } }
        public string ContactSupportImageUrl { get { return "~/images/helpnav/support.png"; } }
        public string SupportedEnvironmentsImageUrl { get { return "~/images/helpnav/environments.png"; } }
        public string RelativeNwCategoryImagePath { get { return string.Format("{0}/nw/categories", RelativeSampleImagePath); } }
        public string RelativeNwEmployeeImagePath { get { return string.Format("{0}/nw/employees", RelativeSampleImagePath); } }

        protected AppUrlHelperBase(IFileSystem fileSystem, IResourceStrings resources)
        {
            Config = fileSystem.Config;
            FileSystem = fileSystem;
            Resources = resources;
        }

        #region Public Methods

        public string ComponentImageUrl(string imageFileName)
        {
            return string.Format(ComponentImageUrlFormatString, imageFileName);
        }

        public string GenerateRelativeUrl(Sample sample)
        {
            string urlFormatString = "~/{0}/{1}";
            return string.Format(urlFormatString, sample.Control.PathID, sample.PathID);
        }

        public string GenerateRelativeUrl(Control metadata)
        {
            return string.Format("~/{0}", metadata.PathID);
        }

        public string ProductSourceUrl(string resourceUrl)
        {
            string url = "";

            if (Config.UseVirtualProductSource)
                url = string.Format("{0}/{1}", VirtualProductSourcePath, resourceUrl);
            else
                url = ToAbsoluteUrl(string.Format("~/{0}/{1}", FileSystem.ProductSourcePath, resourceUrl));

            return url;
        }

        public string ProductMobileSourceUrl(string resourceUrl)
        {
            string url = "";

            if (Config.UseVirtualProductSource)
                url = string.Format("{0}/{1}", VirtualProductMobileSourcePath, resourceUrl);
            else
                url = ToAbsoluteUrl(string.Format("~/{0}/{1}", FileSystem.ProductMobileSourcePath, resourceUrl));
            return url;
        }

        public string FullEmployeeImagePath(int id)
        {
            return ToAbsoluteUrl(string.Format("{0}/{1}.png", RelativeNwEmployeeImagePath, id));
        }

        public string FullCategoryImagePath(int id)
        {
            return ToAbsoluteUrl(string.Format("{0}/{1}.png", RelativeNwCategoryImagePath, id));
        }

        public virtual string ToAbsoluteUrl(string relativeUrl, bool includeHostname = true, UrlScheme scheme = UrlScheme.Default)
        {
            if (scheme != UrlScheme.Default && !Config.IsHttps)
                includeHostname = true;

            relativeUrl = relativeUrl == null ? "" : relativeUrl.Trim();

            if (relativeUrl.StartsWith("http://") || relativeUrl.StartsWith("https://"))
            {
                if (scheme != UrlScheme.Default)
                    relativeUrl = ApplyUrlScheme(relativeUrl, scheme);
                return relativeUrl;
            }

            relativeUrl = relativeUrl.TrimStart("~".ToCharArray());
            string appRoot = Config.GetApplicationRootUrl();
            string appMainRoot = "";
            string url;

            if (includeHostname)
            {
                var sb = new StringBuilder(appRoot);
                sb.Append(relativeUrl);
                url = sb.ToString();

                if (scheme != UrlScheme.Default)
                    url = ApplyUrlScheme(url, scheme);
            }
            else
            {
                var startIndex = appRoot.IndexOf("://");
                if (startIndex >= 0)
                {
                    appMainRoot = appRoot.Substring(0, startIndex + 3);
                    appRoot = appRoot.Substring(startIndex + 3);
                }

                string[] urlParts = appRoot.Split("/".ToCharArray());
                ArrayList subDirParts = new ArrayList();
                string urlPart;
                string subDir = "";

                for (int i = urlParts.Length - 1; i >= 0; i--)
                {
                    urlPart = urlParts[i];

                    if (urlPart.Contains(".com") || urlPart.Contains(".local") || urlPart.Contains("localhost"))
                    {
                        appMainRoot = "";
                        break;
                    }

                    if (!string.IsNullOrEmpty(urlPart))
                    {
                        subDirParts.Add(urlPart);
                    }
                }
                subDirParts.Reverse();
                subDir = string.Join("/", subDirParts.ToArray());
                subDir = !string.IsNullOrEmpty(subDir) ? "/" + subDir : "";
                url = (appMainRoot + subDir + relativeUrl).Replace(":///", "://");

                if (scheme != UrlScheme.Default)
                    url = "/" + url;
            }

            return url;
        }

        public string ReplaceRelativeUrls(string content, string root = null)
        {
            MatchCollection matches = Regex.Matches(content, _relativeUrlRegex);
            string appRoot = root == null ? this.Config.GetApplicationRootUrl() : root;
            string matchVal;
            foreach (Match match in matches)
            {
                matchVal = match.Value;
                if (!string.IsNullOrEmpty(match.Value))
                {
                    content = content.Replace("~", appRoot);
                }
            }
            return content;
        }

        public string SamplesBrowserContent(string relativeUrl, UrlScheme scheme = UrlScheme.Default)
        {
            string url;
            string sbRoot = this.Config.SamplesBrowserRoot;

            if (string.IsNullOrEmpty(sbRoot))
            {
                if (scheme == UrlScheme.Https && !this.Config.IsHttps)
                {
                    url = this.ToAbsoluteUrl(relativeUrl, true, scheme);
                }
                else
                {
                    url = this.ToAbsoluteUrl(relativeUrl, false);
                }
            }
            else
            {
                if (!sbRoot.EndsWith("/"))
                {
                    sbRoot = sbRoot + "/";
                }

                relativeUrl = relativeUrl == null ? "" : relativeUrl.Trim();
                if (relativeUrl.StartsWith("http://") || relativeUrl.StartsWith("https://"))
                    sbRoot = "";

                relativeUrl = relativeUrl.TrimStart("~".ToCharArray()).TrimStart("/".ToCharArray());
                url = sbRoot + relativeUrl;

                if (scheme != UrlScheme.Default)
                    url = ApplyUrlScheme(url, scheme);
            }

            return url;
        }

        public string GetBaseUrl()
        {
            // UrlHelper.Content("~"): the application path with a trailing slash.
            var context = Config.GetHttpContext();
            string pathBase = context != null ? context.Request.PathBase.Value : null;
            return string.IsNullOrEmpty(pathBase) ? "/" : pathBase.TrimEnd('/') + "/";
        }

        public string ToCanonical(string lang = "")
        {
            var request = Config.GetHttpContext().Request;
            string appPath = request.PathBase.Add(request.Path).Value;

            switch (lang)
            {
                case "en": return Config.CanonicalUrlEn + appPath;
                case "ja": return Config.CanonicalUrlJa + appPath;
                default: return request.GetDisplayUrl();
            }
        }

        #endregion //Public Methods
    }
}
