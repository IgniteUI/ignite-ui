using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Util
{
    public class CodeFormatter
    {
        private IConfig _config;
        private const string _modernizrLocal = "../../js/modernizr.min.js";
        private const string _jqueryLocal = "../../js/jquery.min.js";
        private const string _jqueryForMobileLocal = "../../js/jqm/jquery.min.js";
        private const string _jqueryUILocal = "../../js/jquery-ui.min.js";
        private const string _jqueryMobileJsLocal = "../../js/jqm/jquery.mobile.min.js";
        private const string _jqueryMobileStructureLocal = "../../css/jqm/jquery.mobile.structure.min.css";
        private const string _igniteLocal = "../../igniteui/";
        private const string _sbRef = "../../";
        private const string _prismJS = "../js/external/prism.js";

        public string ReplaceDependenciessWithCdn(string code, bool localinstall = false, string baseUrl = "")
        {
            if (baseUrl == "") {
                baseUrl = _config.GetApplicationRootUrl() + "/";
            }
             code = code.Replace(_modernizrLocal, _config.ModernizrCdnUrl)
                .Replace(_jqueryLocal, _config.jQueryCdnUrl)
                .Replace(_jqueryForMobileLocal, _config.jQueryCdnUrlForMobile)
                .Replace(_jqueryUILocal, _config.jQueryUiCdnUrl)
                .Replace(_jqueryMobileJsLocal, _config.jQueryMobileJsCdnUrl)
                .Replace(_jqueryMobileStructureLocal, _config.jQueryMobileStructureCdnUrl)
                .Replace(_igniteLocal, _config.IgCdnRoot)
                .Replace(_prismJS, _config.PrismJS);
            if (!localinstall)
                code = code.Replace(_sbRef, baseUrl);
             return code;
        }

        public CodeFormatter(IConfig config)
        {
            this._config = config;
        }

		public string ReplaceMvcDependenciessWithCdn(string code)
		{
			string prefix = "\"@Url.Content(\"~/";
			int prefixLength = prefix.Length - 1;
			while (true)
			{
				int iStart = code.IndexOf(prefix);
				if (iStart < 0)
					break;
				int iEnd = code.IndexOf("\")\"", iStart + 5);
				if (iEnd < 0)
					break;
				code = code.Remove(iEnd, 2);
				code = code.Substring(0, iStart) + "\"../.." + code.Substring(iStart + prefixLength);
			}
			return this.ReplaceDependenciessWithCdn(code);
		}
    }
}
