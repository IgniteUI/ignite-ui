using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Enums;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts
{
    public interface IAppUrlHelper
    {
        IConfig Config { get;}
        string ToAbsoluteUrl(string relativeUrl, bool includeHostname = true, UrlScheme scheme = UrlScheme.Default);
        IFileSystem FileSystem { get; }
        IResourceStrings Resources { get; }
        string ProductSourceUrl(string p);
        string HelpDocumentationImageUrl { get;}
        string ClientApiDocsImageUrl { get;}
        string ContactSupportImageUrl { get;}
        string SupportedEnvironmentsImageUrl { get;}
        string ReplaceRelativeUrls(string content, string root = null);
        string SamplesBrowserContent(string relativeUrl, UrlScheme scheme = UrlScheme.Default);
        string GetBaseUrl();
        string PublicSiteBaseUrl(string language);
        string ToCanonical(string lang = "");
    }
}
