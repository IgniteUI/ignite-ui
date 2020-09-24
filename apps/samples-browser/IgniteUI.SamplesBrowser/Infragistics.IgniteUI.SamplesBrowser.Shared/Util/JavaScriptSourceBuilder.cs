using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using System.Collections.Generic;
using System.IO;
using System.Text;
using System.Web.Mvc;
using System.Linq;

namespace IgniteUI.SamplesBrowser.Application.Model
{
    public class JavaScriptSourceBuilder
    {
        public IConfig Config { get; private set; }
        public IAppUrlHelper PathHelper { get; private set; }

        public string ReplaceResourceUrls(string jsFileName)
        {
            string source = GetSource(jsFileName);
            //string samplesBrowserServerURL = this.Config.GetApplicationRootUrl();
            //if (!samplesBrowserServerURL.EndsWith("/"))
            //    samplesBrowserServerURL += "/";
            //source = source.Replace("../../", samplesBrowserServerURL);
            return source.Replace("../../", this.PathHelper.GetBaseUrl());
        }

        public string ProcessJavaScriptFile(string jsFile, IDictionary<string, string> localizedSampleStrings)
        {
            string contents = GetSource(jsFile);
            string key = this.Config.BingMapsKey;

            if (localizedSampleStrings != null && localizedSampleStrings.Count() > 0)
            {
                foreach (var item in localizedSampleStrings)
                {
                    contents = contents.Replace(string.Format("$$({0})", item.Key), item.Value);
                }
            }

            if (jsFile.Contains("map-helper") && !string.IsNullOrEmpty(key))
                contents = contents.Replace("bingData = ''", "bingData = '" + key + "'");

            return contents;
        }

        private string GetSource(string jsFile)
        {
            var sb = new StringBuilder();

            using (StreamReader reader = new StreamReader(jsFile))
            {
                string line;
                while ((line = reader.ReadLine()) != null)
                {
                    sb.AppendLine(line);
                }
            }

            return sb.ToString();
        }

        public JavaScriptSourceBuilder(IConfig config, IAppUrlHelper pathHelper)
        {
            this.Config = config;
            this.PathHelper = pathHelper;
        }
    }
}