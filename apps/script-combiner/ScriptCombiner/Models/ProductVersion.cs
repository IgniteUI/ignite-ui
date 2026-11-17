using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Web;

namespace Infragistics.ScriptCombiner.Models
{
    /// <summary>
    /// Model object representing a product version with helper methods for generating
    /// the correct product version.
    /// </summary>
    public sealed class ProductVersion
    {
        private static readonly Dictionary<string, string> _versionLookup = new Dictionary<string, string>(20), 
            _versionLookupJa = new Dictionary<string, string>(20);
        private static readonly Dictionary<string, Dictionary<string, string>> _versionLookupLocales = new Dictionary<string, Dictionary<string, string>>(2);

        /// <summary>
        /// Gets or sets the version number.
        /// </summary>
        public string VersionNumber { get; set; }
        /// <summary>
        /// Gets or sets the description.
        /// </summary>
        public string Description { get; set; }

        /// <summary>
        /// Gets the LicensedVersion object from the key of the Internal Systems database.
        /// </summary>
        /// <param name="versionKey">The key for the version in the IS database</param>
        /// <param name="culture">The culture for the product version as listed in the IS database</param>
        /// <returns>LicensedVersion model object representing a product version</returns>
        internal static ProductVersion GetSupportedVersionFromISKey(string versionKey, CultureInfo culture)
        {
            if (string.IsNullOrEmpty(versionKey))
                return null;
            Dictionary<string, string> lookup = _versionLookupLocales[culture.TwoLetterISOLanguageName];
            if (lookup == null)
                lookup = _versionLookup;

            if (lookup.ContainsKey(versionKey))
            {
                string val = lookup[versionKey];
                var pv = new ProductVersion();

                pv.VersionNumber = val;
                pv.Description = "20" + val;
                return pv;
            }


            //    }
            //}
            return null;
        }

        // This is just temporary until they can update the service to return the useful version number
        static ProductVersion() 
        {
            /* VS 11/13/2013 157448 skip versions prior to 13.2 */
            //_versionLookup.Add("14", "11.1");
            //_versionLookup.Add("15", "11.2");
            //_versionLookup.Add("16", "12.1");
            //_versionLookup.Add("17", "12.2");
            //_versionLookup.Add("18", "13.1");
			//M.K. 3/24/2015 Fix for bug 190985: Script combiner contains older version that needs to be removed.
            //_versionLookup.Add("19", "13.2");
            //_versionLookup.Add("20", "14.1");
           //_versionLookup.Add("21", "14.2");
            _versionLookup.Add("22", "15.1");
            _versionLookup.Add("23", "15.2");
            _versionLookup.Add("24", "16.1");
            _versionLookup.Add("25", "16.2");
            _versionLookup.Add("26", "17.1");
            _versionLookup.Add("27", "17.2");
            _versionLookup.Add("28", "18.1");
            _versionLookup.Add("29", "18.2");
            _versionLookup.Add("30", "19.1");
            _versionLookup.Add("31", "19.2");
            _versionLookup.Add("32", "20.1");
            _versionLookup.Add("33", "20.2");

            /* VS 11/13/2013 157448 skip versions prior to 13.2 */
            //_versionLookupJa.Add("11", "11.1");
            //_versionLookupJa.Add("12", "11.2");
            //_versionLookupJa.Add("13", "12.1");
            //_versionLookupJa.Add("14", "12.2");
            //_versionLookupJa.Add("15", "13.1");
            //M.K. 3/24/2015 Fix for bug 190985: Script combiner contains older version that needs to be removed.
            //_versionLookupJa.Add("16", "13.2");
            _versionLookupJa.Add("17", "14.1");
            _versionLookupJa.Add("18", "14.2");
            _versionLookupJa.Add("19", "15.1");
            _versionLookupJa.Add("20", "15.2");
            _versionLookupJa.Add("21", "16.1");
            _versionLookupJa.Add("22", "16.2");
            _versionLookupJa.Add("23", "17.1");
            _versionLookupJa.Add("24", "17.2");
            _versionLookupJa.Add("25", "18.1");
            _versionLookupJa.Add("26", "18.2");
            _versionLookupJa.Add("27", "19.1");
            _versionLookupJa.Add("28", "19.2");
            _versionLookupJa.Add("29", "20.1");
            _versionLookupJa.Add("30", "20.2");

            _versionLookupLocales.Add(System.Globalization.CultureInfo.GetCultureInfo("en").TwoLetterISOLanguageName, _versionLookup);
            _versionLookupLocales.Add(System.Globalization.CultureInfo.GetCultureInfo("ja").TwoLetterISOLanguageName, _versionLookupJa);
        }
    }
}