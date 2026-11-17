using Infragistics.IgniteUI.SamplesBrowser.Shared.Enums;
using Infragistics.IgniteUI.SamplesBrowser.Shared.ViewModels;
using Infragistics.ScriptCombiner.Content;
using Infragistics.ScriptCombiner.Models;
using System;
using System.Collections;
using System.Collections.Generic;
using System.Collections.ObjectModel;
using System.Globalization;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web;
using System.Web.Http;

namespace Infragistics.ScriptCombiner.Controllers
{
    public class LicensedVersionsController : ApiController
    {
        #region Pulic API
        [HttpPost]
        public LicensedVersionsResponse GetForUser(AuthenticationInputModel model)
        {
            try
            {
                var response = new LicensedVersionsResponse();
                response.AuthenticationSuccess = AuthenticateUser(model.Username, model.Password);
                if (response.AuthenticationSuccess)
                    GetVersions(model.Username, response);

                return response;
            }
            catch (Exception ex)
            {
                Elmah.ErrorSignal.FromCurrentContext().Raise(ex);
                return new LicensedVersionsResponse();
            }
        }
        #endregion

        #region AuthenticateUser
        /// <summary>
        /// Checks if username and password are valid.
        /// </summary>
        /// <param name="username">Username</param>
        /// <param name="password">Password</param>
        /// <returns>True if authentication successful; false if not.</returns>
        bool AuthenticateUser(string username, string password)
        {
            JsonAuthenticationResponse response = JsonAuthentication.AuthenticateUser(username, password);
            if (response.Status == JsonAuthenticationStatus.Exception)
                Elmah.ErrorLog.GetDefault(HttpContext.Current).Log(new Elmah.Error(new Exception("Authentication Request Failure", response.FailureException)));
            return response.Status == JsonAuthenticationStatus.Success;
        }
        #endregion

        #region GetVersions
        #region Mock Data
        ProductVersion[] _mockVersions = new ProductVersion[] 
            {
                new ProductVersion { VersionNumber = "12.1", Description = "2012 Volume 1" },
                new ProductVersion { VersionNumber = "12.2", Description = "2012 Volume 2" },
                new ProductVersion { VersionNumber = "13.1", Description = "2013 Volume 1" },
                new ProductVersion { VersionNumber = "13.2", Description = "2013 Volume 2" }
            };
        #endregion 
        /// <summary>
        /// Gets licensed versions for given user and adds them to the response.
        /// </summary>
        /// <param name="username">The user to retrieve versions for.</param>
        /// <param name="response">Response to append versions to.</param>
        void GetVersions(string username, LicensedVersionsResponse response)
        {
            try
            {
                var client = new CustomerService.CustomerServiceClient();
                Infragistics.ScriptCombiner.CustomerService.CustomerEligibleProductReleases info = client.GetEligibleProductReleasesForDownload(username, "40");
                response.CDNLinks = new Hashtable();
                var cdnCodeGen = new CdnCodeGenerator();
                ProductVersion version;
                string versionNum;
                foreach (var productReleaseFamily in info.LicensedProductReleases)
                {
                    version = ProductVersion.GetSupportedVersionFromISKey(productReleaseFamily.VersionCode, CultureInfo.CurrentCulture);
                    if (version != null && version.VersionNumber != null)
                    {
                        versionNum = version.VersionNumber;
                        response.AddVersion(version);

                        response.CDNLinks[versionNum + "desktop"] = cdnCodeGen.GetCDNCode(productReleaseFamily, ClientRuntime.jQueryUI);
                        response.CDNLinks[versionNum + "mobile"] = cdnCodeGen.GetCDNCode(productReleaseFamily, ClientRuntime.jQueryMobile);
                    }
                }
            }
            catch (Exception ex)
            {
                Elmah.ErrorLog.GetDefault(HttpContext.Current).Log(new Elmah.Error(new Exception("Licensed Version Request Failure", ex)));
            }
        }
        
        // Returns the version number of the last version in the list
        private string GetVersionNumber(IEnumerable<ProductVersion> versions)
        {
            if (versions != null)
            {
                var versionsCount = versions.Count();
                ProductVersion versionElem = versionsCount > 0 ? versions.ElementAt(versionsCount - 1) : null;
                return versionElem != null? versionElem.VersionNumber: null;
            }

            return null;
        }

        #endregion
    }

    /// <summary>
    /// Response sent to client after authentication
    /// </summary>
    public sealed class LicensedVersionsResponse
    {
        public bool AuthenticationSuccess { get; set; }
        Collection<ProductVersion> _versions = new Collection<ProductVersion>();
        public IEnumerable<ProductVersion> Versions { get { return _versions; } }
        public Hashtable CDNLinks { get; set; }

        public void AddVersion(ProductVersion productVersion)
        {
            if (productVersion == null)
                return;

            _versions.Add(productVersion);
        }
    }
}