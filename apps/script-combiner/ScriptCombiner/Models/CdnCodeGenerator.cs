using Infragistics.IgniteUI.SamplesBrowser.Shared.Enums;
using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Web;

namespace Infragistics.ScriptCombiner.Models
{
    /// <summary>
    /// Responsible for generating Trial and Full licensed CDN code snippets
    /// </summary>
    public class CdnCodeGenerator
    {
        /// <summary>
        /// !!!! WARNING !!!! This method does not validate against username and password. 
        /// This should only be called for fully licensed code when the code path originates
        /// with an authenticated request. Constructs CDN code.
        /// </summary>
        /// <param name="versionNumber">The short version number, e.g. 14.1</param>
        /// <param name="clientRuntime">The client runtime for the generated code</param>
        /// <param name="licenseType">The license type of the code</param>
        /// <returns>CDN code</returns>
        private string GetCDNCode(string versionNumber, ClientRuntime clientRuntime, LicenseType licenseType)
        {
            string productVersions = System.Configuration.ConfigurationManager.AppSettings["ProductVersion"];
            string releaseVersions = System.Configuration.ConfigurationManager.AppSettings["ReleaseVersion"];
            string cdnCode;

            versionNumber = versionNumber.Replace(".", "");

            string cdnFormat;
            string currProductVersion = Utils.ParseAppKey(productVersions, versionNumber);
            string currReleaseVersion = licenseType == LicenseType.Full ? Utils.ParseAppKey(releaseVersions, versionNumber): "latest";

            if (String.IsNullOrEmpty(currProductVersion) || String.IsNullOrEmpty(currReleaseVersion)) return "";

            int versionInt = int.Parse(versionNumber);
            bool isNewCdnFormat = versionInt >= 141;

            if (isNewCdnFormat)
            {
                if (clientRuntime == ClientRuntime.jQueryMobile)
                {
                    cdnFormat = Content.Strings.ReleaseCDNMobileNew;
                }
                else
                {
                    cdnFormat = Content.Strings.ReleaseCDNNew;
                }
            }
            else
            {
                if (clientRuntime == ClientRuntime.jQueryMobile)
                {
                    cdnFormat = Content.Strings.ReleaseCDNMobile;
                }
                else
                {
                    cdnFormat = Content.Strings.ReleaseCDN;
                }
            }

            cdnCode = string.Format(cdnFormat, currProductVersion, currReleaseVersion);

            return cdnCode;
        }

        /// <summary>
        /// Generates CDN code.
        /// </summary>
        /// <param name="productReleaseFamily">!!! Warning !!! Must originate from an authenticated request. 
        /// Represents the product release from the IS version service</param>
        /// <param name="clientRuntime">The requested CDN runtime, e.g. jQuery Mobile</param>
        /// <returns>CDN code</returns>
        internal string GetCDNCode(CustomerService.ProductReleaseFamily productReleaseFamily, ClientRuntime clientRuntime)
        {
            if (productReleaseFamily == null)
                return null;
            string version = ProductVersion.GetSupportedVersionFromISKey(productReleaseFamily.VersionCode,
                CultureInfo.CurrentCulture).VersionNumber;
                        
            return GetCDNCode(version, clientRuntime, LicenseType.Full);
        }

        /// <summary>
        /// Generates CDN code based off of a ScriptCombinerModel. If the model's IsTrial property is true, it generates the
        /// trial CDN code. If the model IsTrial is false, the CDN code is pulled from the model object itself. Returns null if fully
        /// licensed code does not exist in the model.
        /// </summary>
        /// <param name="model">The model</param>
        /// <returns>CDN code. Returns null if fully licensed code does not exist in the model.</returns>
        internal string GetCDNCode(ScriptCombinerModel model)
        {
            ClientRuntime runtime = model.IsMobile ? ClientRuntime.jQueryMobile : ClientRuntime.jQueryUI;

            if (model.IsTrial)
            {
                return this.GetCDNCode(model.UserVersion, runtime, LicenseType.Trial);
            }
            else
            {
                var code = from c in model.AuthDeserializedCdnCode
                       where (c.Version == model.UserVersion &&
                       c.ClientRuntime == runtime)
                       select c;

                if (code.Count() < 1)
                    return null;

                return code.First().Code;
            }
        }
    }
}