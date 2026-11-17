using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Util;
using System.Configuration;
using System.Globalization;
using System.Threading;

namespace Infragistics.IgniteUI.SamplesBrowser.Indexer.Helpers
{
    public class ResourceStringsHelper : ResourceStringsBase
    {
        string _culture
        {
            get
            {
                return Thread.CurrentThread.CurrentCulture.TwoLetterISOLanguageName.ToUpperInvariant();
            }
        }
        public string AppSampleUrlRoot { get { return Main("AppSampleUrlRoot"); } }
        public string SolrCategory { get { return Main("SolrCategory"); } }
        public string SolrAppCategory { get { return Main("SolrAppCategory"); } }
        public string SolrSource { get { return ConfigurationManager.AppSettings["SolrSource"]; } }
        public string Product { get { return ConfigurationManager.AppSettings["Product"]; } }
        public string Platform { get { return ConfigurationManager.AppSettings["Platform"]; } }
        public string SamplesBrowserPath { get { return ConfigurationManager.AppSettings["SamplesBrowserPath"]; } }
        public string OutputPath { get { return ConfigurationManager.AppSettings["OutputPath"]; } }

        public ResourceStringsHelper(IConfig config, string culture) : base(config)
        {
            CultureInfo cultureInfo = new CultureInfo(culture);
            Thread.CurrentThread.CurrentCulture = cultureInfo;
            Thread.CurrentThread.CurrentUICulture = cultureInfo;
        }

        protected override string Main(string key)
        {
            switch (key)
            {
                case "Request_Culture":
                    return _culture;
                default:
                    break;
            }
            return ConfigurationManager.AppSettings[key + "-" + this._culture];
        }
    }
}
