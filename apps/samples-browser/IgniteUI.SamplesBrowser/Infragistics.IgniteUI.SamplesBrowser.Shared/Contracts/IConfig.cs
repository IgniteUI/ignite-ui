
using System.Collections.Generic;
using System.Web;
namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts
{
    public interface IConfig
    {
        string ModelsNamespace { get; }
        bool ReplaceLocalizedStringsAtRuntime { get; }
        string DataFileRoutePath { get; }
        IEnumerable<string> ScriptsReferencedOnMasterPage { get; }
        IEnumerable<string> StyleSheetsReferencedOnMasterPage { get; }
        string DefaultCulture { get; }
        string GetRequestQueryString(string p);
        bool DisableJsFiddle { get; }
        string JsFiddleGitHubUrl { get; }
        string JQueryForMobileVersion { get; }
        string JQueryVersion { get; }
        string JsFiddleGitHubUserName { get; }
        string JsFiddleGitHubRepository { get; }
        string ApplicationSampleUrlRoot { get; }
        string GADomain { get; }
        string GetMobileDeviceFromRequest();
        string Host { get; }
        bool UseVirtualProductSource { get; }
        string GetApplicationRootUrl();
        string MainApiUrl { get; }
        string MainApiUrlFormat { get; }
        string HelpDocUrl { get; }
        string HelpDocUrlFormat { get; }
        string ModernizrCdnUrl { get; }
        string jQueryCdnUrl { get; }
        string jQueryUiCdnUrl { get; }
        string jQueryMobileJsCdnUrl { get; }
        string jQueryMobileStructureCdnUrl { get; }
        string jQueryCdnUrlForMobile { get; }
        string IgCdnRoot { get; }
        string BingMapsKey { get; }
        string SamplesBrowserRoot { get; }
        string PrismJS { get; }
        bool IsLocalInstall { get; }
        bool IsHttps { get; }
        bool EnableLocalInstallGen { get; }
        HttpContextBase GetHttpContext();
        string CanonicalUrlEn { get; }
        string CanonicalUrlJa { get; }
    }
}
