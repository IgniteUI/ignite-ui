using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Resources;
using System.Text;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Util
{
    public class ResourceStringsBase: IResourceStrings
    {
        private readonly ResourceManager _resourceManager;
        private IConfig _config;

        public string MainResourceFile = "Main";
        public string Culture { get { return Main("Request_Culture"); } }
        public string ProductTitle { get { return Main("Product_Title"); } }
        public string GettingStarted { get { return Main("Getting_Started"); } }
        public string IndexPageTitle { get { return Main("IndexPage_Title"); } }
        public string IndexPageKeywords { get { return Main("IndexPage_Keywords"); } }
        public string MetaDescription { get { return Main("Meta_Description"); } }
        public string MetaKeywords { get { return Main("Meta_Keywords"); } }
        public string HelpDocumentation { get { return Main("Help_Documentation"); } }
        public string ClientApiDocs { get { return Main("Client_API_Docs"); } }
        public string Forum { get { return Main("Forum"); } }
        public string Forums { get { return Main("Forums"); } }
        public string ForumsUrl { get { return Main("Forums_Url"); } }
        public string ContactSupport { get { return Main("Contact_Support"); } }
        public string ContactSupportUrl { get { return Main("Contact_Support_Url"); } }
        public string SupportedEnvironments { get { return Main("Supported_Environments"); } }
        public string SupportedEnvironmentsUrl { get { return Main("Supported_Environments_Url"); } }
        public string ShowInJsFiddle { get { return Main("Show_In_JsFiddle"); } }
        public string AllComponents { get { return Main("All_Components"); } }
        public string AllControls { get { return Main("All_Controls"); } }
        public string FeaturedControls { get { return Main("Featured_Controls"); } }
        public string Features { get { return Main("Features"); } }
        public string jQueryForDesktop { get { return Main("jQuery_For_Desktop"); } }
        public string jQueryMobile { get { return Main("jQuery_Mobile"); } }
        public string ResponsiveWebDesign { get { return Main("Responsive_Web_Design"); } }
        public string Desktop { get { return Main("Desktop"); } }
        public string Mobile { get { return Main("Mobile"); } }
        public string ShowcaseGallery { get { return Main("Showcase_Gallery"); } }
        public string ForumUrlFormat { get { return Main("Forum_Url_Format"); } }
        public string StatusNew { get { return Main("Status_New"); } }
        public string StatusCtp { get { return Main("Status_CTP"); } }
        public string StatusUpdated { get { return Main("Status_Updated"); } }
        public string SampleStatusNewImageUrl { get { return Main("Sample_Status_New"); } }
        public string SampleStatusUpdatedImageUrl { get { return Main("Sample_Status_Updated"); } }
        public string SampleStatusCtpImageUrl { get { return Main("Sample_Status_Ctp"); } }
        public string ControlHelpOverviewFormat { get { return Main("Control_Help_Overview_Format"); } }
        public string ControlForumFormat { get { return Main("Control_Forum_Format"); } }
        public string ApiReference { get { return Main("Api_Reference"); } }
        public string HelpTopics { get { return Main("Help_Topics"); } }
        public string Community { get { return Main("Community"); } }
        public string HomePageTitle { get { return Main("HomePageTitle"); } }
        public string HomePageTitleHighlightedWords { get { return Main("HomePageTitleHighlightedWords"); } }
        public string GettingStartedDescriptionFormat { get { return Main("Getting_Started_Description_Format"); } }
        public string ServerRuntimeMessageRemote { get { return Main("Server_Runtime_Message_Remote"); } }
        public string ServerRuntimeMessageHosted { get { return Main("Server_Runtime_Message_Hosted"); } }
        public string ServerRuntimeMessageHostedRemote { get { return Main("Server_Runtime_Message_Remote_Hosted"); } }
        public string Overview { get { return Main("Overview"); } }
        public string GettingStartedPageTitle { get { return Main("GettingStarted_PageTitle"); } }
        public string GettingStartedPageDescription { get { return Main("GettingStarted_PageDescription"); } }
        public string GettingStartedMobilePageTitle { get { return Main("GettingStarted_Mobile_PageTitle"); } }
        public string GettingStartedMobilePageDescription { get { return Main("GettingStarted_Mobile_PageDescription"); } }
        public string ShowcasePageTitle { get { return Main("Showcase_PageTitle"); } }
        public string ShowcasePageDescription { get { return Main("Showcase_PageDescription"); } }
        public string Error500Message { get { return Main("Error_500_Message"); } }
        public string Error500Heading { get { return Main("Error_500_Heading"); } }
        public string Error500PageTitle { get { return Main("Error_500_Page_Title"); } }
        public string Error404Message { get { return Main("Error_404_Message"); } }
        public string Error404Heading { get { return Main("Error_404_Heading"); } }
        public string Error404PageTitle { get { return Main("Error_404_Page_Title"); } }
        public string ErrorSqlMessage { get { return Main("Error_Sql_Message"); } }
        public string ErrorSqlHeading { get { return Main("Error_Sql_Heading"); } }
        public string ErrorSqlPageTitle { get { return Main("Error_Sql_Page_Title"); } }

        // Not cached in the instance: one instance serves every request, in English and Japanese.
        public string ComponentTitleFormat
        {
            get
            {
                string controlTitleFormat = Main("ComponentTitle_Format");

                if (string.IsNullOrEmpty(controlTitleFormat) || controlTitleFormat.IndexOf("{0") < 0 || controlTitleFormat.IndexOf("{1") < 0)
                    controlTitleFormat = "{1} Control - jQuery {1} Component - {0}";

                return controlTitleFormat;
            }
        }

        public string SampleTitleFormat
        {
            get
            {
                string sampleTitleFormat = Main("SampleTitle_Format");

                if (string.IsNullOrEmpty(sampleTitleFormat) || sampleTitleFormat.IndexOf("{0") < 0 || sampleTitleFormat.IndexOf("{2") < 0)
                    sampleTitleFormat = "{1} Sample - {1} with {2} Control - {0}";

                return sampleTitleFormat;
            }
        }

        public string GetControlOverviewTitle(string controlName)
        {
            return Main("Control_Overview_Title_Format");
        }

        public IConfig Config { get { return this._config; } }

        protected virtual string Main(string key)
        {
            // Was HttpContext.GetGlobalResourceObject("Main", key), i.e. App_GlobalResources/Main.resx in the
            // culture of the current request. The web project now passes in that resource's ResourceManager.
            string value = _resourceManager.GetString(key, CultureInfo.CurrentUICulture);
            if (value == null)
                throw new KeyNotFoundException(string.Format("The resource string '{0}' is missing from {1}.", key, MainResourceFile));
            return value;
        }

        protected ResourceStringsBase(IConfig config, ResourceManager resourceManager)
        {
            this._config = config;
            this._resourceManager = resourceManager ?? throw new ArgumentNullException(nameof(resourceManager));
        }
    }
}
