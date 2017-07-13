using System;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts
{
    public interface IResourceStrings
    {
        string SampleStatusNewImageUrl { get; }
        string SampleStatusUpdatedImageUrl { get; }
        string SampleStatusCtpImageUrl { get; }
        string StatusNew { get; }
        string StatusUpdated { get; }
        string StatusCtp { get; }
        string ForumUrlFormat { get;}
        string ControlHelpOverviewFormat { get;}
        string ControlForumFormat { get;}
        string IndexPageTitle { get;}
        string MetaDescription { get;}
        string MetaKeywords { get;}
        string IndexPageKeywords { get;}
        string HelpDocumentation { get; }
        string ClientApiDocs { get; }
        string Forums { get;}
        string ForumsUrl { get;}
        string ContactSupport { get;}
        string ContactSupportUrl { get;}
        string SupportedEnvironments { get;}
        string SupportedEnvironmentsUrl { get;}
        string SampleTitleFormat { get;}
        string ComponentTitleFormat { get;}
        string ProductTitle { get;}
        string Culture { get;}
        string ApiReference { get;}
        string HelpTopics { get;}
        string Community { get;}
        string HomePageTitle { get; }
        string HomePageTitleHighlightedWords { get; }
        string GettingStartedDescriptionFormat { get; }
        string GetControlOverviewTitle(string controlName);
        string Overview { get; }
        string GettingStartedPageTitle { get;}
        string GettingStartedPageDescription { get;}
        string GettingStartedMobilePageTitle { get;}
        string GettingStartedMobilePageDescription { get;}
        string ShowcasePageTitle { get;}
        string ShowcasePageDescription { get;}
        IConfig Config { get; }
        string Error500Message { get; }
        string Error500Heading { get; }
        string Error500PageTitle { get; }
        string Error404Message { get; }
        string Error404Heading { get; }
        string Error404PageTitle { get; }
        string ErrorSqlMessage { get;}
        string ErrorSqlHeading {get;}
        string ErrorSqlPageTitle { get; }
    }
}
