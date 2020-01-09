using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading;
using System.Xml;
using System.Xml.Linq;

namespace IgniteUI.SamplesBrowser.BuildHelper
{
    class WebConfigHelper
    {
        private string _configFile;
        private XDocument _config;
        public bool IsValid { get; private set; }
        public WebConfigHelper(string path)
        {
            if (!path.EndsWith("web.config", true, Thread.CurrentThread.CurrentCulture))
            {
                if (!path.EndsWith("\\"))
                    path += "\\";
                path += "Web.config";
            }
            XmlReader rdr;

            try
            {
                rdr = XmlReader.Create(path);
            }
            catch (Exception)
            {
                rdr = null;
                _config = null;
                this.IsValid = false;
            }

            if (rdr != null)
            {
                using (rdr)
                {
                    _config = XDocument.Load(rdr);
                    this.IsValid = true;
                    _configFile = path;
                }
            }
           
            if (!this.IsValid)
                throw new Exception("Could not find the web.config file at '" + path + "'");

            string tmp = this.InfragisticsCDNPath;
        }

        private string GetAppSetting(string key)
        {
            if (_config != null)
            {
                IEnumerable<XElement> appSettings = from t in _config.Descendants("add") where t.Attribute("key") != null && t.Attribute("key").Value == key select t;                  
                return (appSettings != null && appSettings.Count() > 0 ? appSettings.First().Attribute("value").Value : "");
            }
            return "";
        }

        /// <summary>
        /// Sets both that 'culture' and 'uiCulture' attributes
        /// </summary>
        /// <param name="culture"></param>
        public void SetGlobalizationCultures(string culture)
        {
            if(_config != null)
            {
                var globalizationElement = (from e in _config.Descendants("globalization") select e).First();
                globalizationElement.SetAttributeValue("culture", culture);
                globalizationElement.SetAttributeValue("uiCulture", culture);
                _config.Save(_configFile);
            }
        }



        string _infragisticsCDNPath = null;
        public string InfragisticsCDNPath
        {
            get
            {
                if (this._infragisticsCDNPath == null)
                    this._infragisticsCDNPath = this.GetAppSetting("InfragisticsCDNPath");
                return this._infragisticsCDNPath;
            }
        }

        string _jQueryVersion = null;
        public string JQueryVersion
        {
            get
            {
                if (this._jQueryVersion == null)
                    this._jQueryVersion = this.GetAppSetting("JQueryVersion");
                return this._jQueryVersion;
            }
        }

        string _jQueryUIVersion = null;
        public string JQueryUIVersion
        {
            get
            {
                if (this._jQueryUIVersion == null)
                    this._jQueryUIVersion = this.GetAppSetting("JQueryUIVersion");
                return this._jQueryUIVersion;
            }
        }

        string _jQueryMobileVersion = null;
        public string JQueryMobileVersion
        {
            get
            {
                if (this._jQueryMobileVersion == null)
                    this._jQueryMobileVersion = this.GetAppSetting("JQueryMobileVersion");
                return this._jQueryMobileVersion;
            }
        }

        string _jQueryForMobileVersion = null;
        public string JQueryForMobileVersion
        {
            get
            {
                if (this._jQueryForMobileVersion == null)
                    this._jQueryForMobileVersion = this.GetAppSetting("JQueryForMobileVersion");
                return this._jQueryForMobileVersion;
            }
        }

        string _jQueryCDN = null;
        public string JQueryCDN
        {
            get
            {
                if (this._jQueryCDN == null)
                    this._jQueryCDN = this.GetAppSetting("JQueryCDN");
                return this._jQueryCDN;
            }
        }

        string _jQueryMinFile = null;
        public string JQueryMinFile
        {
            get
            {
                if (this._jQueryMinFile == null)
                    this._jQueryMinFile = this.GetAppSetting("JQueryMinFile");
                return this._jQueryMinFile;
            }
        }

        string _jQueryUIMinFile = null;
        public string JQueryUIMinFile
        {
            get
            {
                if (this._jQueryUIMinFile == null)
                    this._jQueryUIMinFile = this.GetAppSetting("JQueryUIMinFile");
                return this._jQueryUIMinFile;
            }
        }

        string _infragisticsLocalizationFile = null;
        public string InfragisticsLocalizationFile
        {
            get
            {
                if (this._infragisticsLocalizationFile == null)
                    this._infragisticsLocalizationFile = this.GetAppSetting("InfragisticsLocalizationFile");
                return this._infragisticsLocalizationFile;
            }
        }

        string _infragisticsScriptTmplType = null;
        public string InfragisticsScriptTmplType
        {
            get
            {
                if (this._infragisticsScriptTmplType == null)
                    this._infragisticsScriptTmplType = this.GetAppSetting("InfragisticsScriptTmplType");
                return this._infragisticsScriptTmplType;
            }
        }

        string _jQueryScriptTmplType = null;
        public string JQueryScriptTmplType
        {
            get
            {
                if (this._jQueryScriptTmplType == null)
                    this._jQueryScriptTmplType = this.GetAppSetting("JQueryScriptTmplType");
                return this._jQueryScriptTmplType;
            }
        }
        string _JsRenderScriptTmplType = null;
        public string JsRenderScriptTmplType
        {
            get
            {
                if (this._JsRenderScriptTmplType == null)
                    this._JsRenderScriptTmplType = this.GetAppSetting("JsRenderScriptTmplType");
                return this._JsRenderScriptTmplType;
            }
        }
        string _infragisticsSampleBrowserScriptDirName = null;
        public string InfragisticsSampleBrowserScriptDirName
        {
            get
            {
                if (this._infragisticsSampleBrowserScriptDirName == null)
                    this._infragisticsSampleBrowserScriptDirName = this.GetAppSetting("InfragisticsSampleBrowserScriptDirName");
                return this._infragisticsSampleBrowserScriptDirName;
            }
        }

        string _samplesBrowserServerURL = null;
        public string SamplesBrowserServerURL
        {
            get
            {
                if (this._samplesBrowserServerURL == null)
                {
                    string samplesBrowserWebSite = this.GetAppSetting("SamplesBrowserWebSite");
                    UriBuilder _samplesBrowserServerURLBuilder = new UriBuilder(samplesBrowserWebSite);
                    _samplesBrowserServerURLBuilder.Port = -1;
                    _samplesBrowserServerURLBuilder.Scheme = "https";

                    this._samplesBrowserServerURL = _samplesBrowserServerURLBuilder.ToString();
                }
                return this._samplesBrowserServerURL;
            }
        }
       
    }
}
