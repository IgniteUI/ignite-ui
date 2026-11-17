using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Enums;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts
{
    public interface IAppUrlHelper
    {
        string GenerateRelativeUrl(Sample sample);
        string GenerateRelativeUrl(Control control);
        IConfig Config { get;}
        string ToAbsoluteUrl(string relativeUrl, bool includeHostname = true, UrlScheme scheme = UrlScheme.Default);
        string ProductMobileSourceUrl(string p);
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
        string ToCanonical(string lang = "");
    }
}
