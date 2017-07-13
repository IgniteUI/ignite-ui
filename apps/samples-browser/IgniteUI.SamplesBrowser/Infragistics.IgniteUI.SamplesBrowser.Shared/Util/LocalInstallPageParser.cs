using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;
using HtmlAgilityPack;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Util
{
    public class LocalInstallPageParser
    {
        private string _sbProductFolder = "";
        private string _installerProductFolder = "../";
        public LocalInstallPageParser(string sbProductFolder)
        {
            this._sbProductFolder = sbProductFolder +  (_sbProductFolder.EndsWith("/") ? "" : "/");
        }
        public string AddFileExtentionToIFrames(string htmlPage, List<string> iframeSrcPaths, List<string> iframeReplacementSrcPaths = null)
        {
            HtmlDocument doc = new HtmlDocument();
            Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories.SampleSourceCodeRepository.FixHtmlDocument();
            doc.LoadHtml(htmlPage);
            for(int i =0; i < iframeSrcPaths.Count; i++)
            {
                string iframeSrcPath = iframeSrcPaths[i];
                HtmlNode iframe = doc.DocumentNode.Descendants("iframe").FirstOrDefault(f => f.Attributes["src"] != null && f.Attributes["src"].Value.Contains(iframeSrcPath));
                if (iframe != null)
                {
                    string src = iframe.Attributes["src"].Value;
                    if (!src.Contains(iframeSrcPath + ".html"))
                    {
                        string replacement = (iframeReplacementSrcPaths == null ? iframeSrcPath : iframeReplacementSrcPaths[i])  + ".html";
                        iframe.Attributes["src"].Value = iframe.Attributes["src"].Value.Replace(iframeSrcPath, replacement);
                    }                    
                }
            }
            StringWriter txt = new StringWriter();

            doc.Save(txt);
            return txt.ToString();
        }
        public void ChangeNavLinks(string htmlSource, string filename, bool removeMobilPopoutDiv = false)
        {
            int iDivToRemove = htmlSource.IndexOf("<div class=\"downloadButton\">");
            if (iDivToRemove > 0)
               htmlSource = htmlSource.Remove(iDivToRemove, htmlSource.IndexOf("</div>", iDivToRemove) + 6 - iDivToRemove);
            
            htmlSource = this.ConvertLoaderResources(htmlSource);

            HtmlDocument doc = new HtmlDocument();
            Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories.SampleSourceCodeRepository.FixHtmlDocument();
            doc.OptionAutoCloseOnEnd = false ;
            doc.LoadHtml(htmlSource);
            List<HtmlNode> resourceTags = doc.DocumentNode.Descendants("a").ToList<HtmlNode>();
            foreach (HtmlNode s in resourceTags)
            {
                if (s.Attributes["href"] != null && s.Attributes["href"].Value != "" && !s.Attributes["href"].Value.StartsWith("http") && !s.Attributes["href"].Value.Contains("wwww"))
                {
                    string[] href = s.Attributes["href"].Value.Split(new char[] { '/' });
                    if (href.Length > 1 && !href[href.Length - 1].Contains('.'))
                        s.Attributes["href"].Value = s.Attributes["href"].Value + ".html";
                    if (s.Attributes["data-ov-ctrl-p"] != null && !string.IsNullOrEmpty(s.Attributes["data-ov-ctrl-p"].Value))
                    {
                        List<string> urlParts = s.Attributes["href"].Value.Split(new char[] { '/' }).ToList<string>();
                        urlParts.Insert(urlParts.Count - 1, s.Attributes["data-ov-ctrl-p"].Value);                        
                        s.Attributes["href"].Value = string.Join("/", urlParts);                       
                    }
                }
            }
            IEnumerable<HtmlNode> scriptTags = doc.DocumentNode.Descendants("script").Where(s => s.Attributes["type"] == null && s.Attributes["src"] != null
                && s.Attributes["src"].Value.Trim().EndsWith(".js"));
            if (scriptTags != null && scriptTags.Count() > 0)
            {
                foreach(HtmlNode s in scriptTags)                
                    s.SetAttributeValue("type", "text/javascript");                
            }

            if (removeMobilPopoutDiv)
            {
                IEnumerable<HtmlNode> divs = doc.DocumentNode.Descendants("div");
                if (divs != null && divs.Count() > 0)
                {
                    HtmlNode popoutDiv = divs.FirstOrDefault(d => d.Attributes["class"] != null && d.Attributes["class"].Value == "popout-container");
                    if (popoutDiv != null)
                        popoutDiv.Remove();
                    HtmlNode themeChooserDiv = divs.FirstOrDefault(d => d.Attributes["id"] != null && d.Attributes["id"].Value == "igsb-mobileThemes");
                    if (themeChooserDiv != null)
                        themeChooserDiv.Remove();
                }

                /* OK 11/1/2013 156621 - Changing the Getting Started from JQueryUI to JQueryMobile jumps to the middle of the page in Zip files*/
                HtmlNode head = doc.DocumentNode.Descendants("head").FirstOrDefault();
                if (head != null)
                {
                    // MP 9/4/2014 157335 - The modernizr.min.js and infragistics.ui.sbscroll.js JS files are included twice in the mobile HTML demos and their secondary references are incorrect
                    string directory = "..";
                    if (Path.GetDirectoryName(filename).EndsWith("iframe"))
                    {
                        directory = "../..";
                    }
                    head.InnerHtml += "\r\n<script  type=\"text/javascript\" >\r\n$(document).on(\"pageinit\", \"div:jqmData(role='page')\", function (e) {\r\n $(e.target).on(\"focus\", function (e) {\r\n e.preventDefault(); \r\n}); \r\n});\r\n</script>" +
                        // AM 11/8/2013 157261 - zip install has disabled "touch" support for mobile
                        "\r\n<script type=\"text/javascript\" src=\"" + directory + "/js/modernizr.min.js\" ></script>" +
                        "\r\n<script type=\"text/javascript\" src=\"" + directory + "/js/infragistics.ui.sbscroll.js\" ></script>";
                }

            }
            IEnumerable<HtmlNode> linkTags = doc.DocumentNode.Descendants("link").Where(l => l.Attributes["href"] != null);
            if (linkTags != null && linkTags.Count() > 0)
            {
                foreach (HtmlNode l in linkTags)
                    l.Attributes["href"].Value = l.Attributes["href"].Value.Replace(this._sbProductFolder, this._installerProductFolder);
            }

            IEnumerable<HtmlNode> allScriptTags = doc.DocumentNode.Descendants("script").Where(s => s.Attributes["src"] != null);
            if (allScriptTags != null && allScriptTags.Count() > 0)
            {
                foreach (HtmlNode l in allScriptTags)
                    l.Attributes["src"].Value = l.Attributes["src"].Value.Replace(this._sbProductFolder, this._installerProductFolder);
            }

            IEnumerable<HtmlNode> styleTags = doc.DocumentNode.Descendants("style");
            if (styleTags != null && styleTags.Count() > 0)
            {
                foreach (HtmlNode l in styleTags)
                {
                                        
                    if (!string.IsNullOrWhiteSpace(l.InnerHtml))                                            
                        l.InnerHtml = l.InnerHtml.Replace(this._sbProductFolder, this._installerProductFolder);                    
                }
            } 
            doc.Save(filename, Encoding.UTF8);
            //Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories.SampleSourceCodeRepository.RestoreHtmlDocument();
        }

        private string ConvertLoaderResources(string javaScriptText)
        {
            if (javaScriptText.Contains("ig.loader"))
            {
                string[] javaScriptTextParts = javaScriptText.Split(new string[] { "scriptPath" }, StringSplitOptions.None);
                if (javaScriptTextParts.Length >= 2)
                {
                    for (int i=1; i < javaScriptTextParts.Length; i++)
                        javaScriptTextParts[i] = this.ConvertLoaderResource(javaScriptTextParts[i]);
                }
                javaScriptText = string.Join("scriptPath", javaScriptTextParts);

                javaScriptTextParts = javaScriptText.Split(new string[] { "cssPath" }, StringSplitOptions.None);
                if (javaScriptTextParts.Length >= 2)
                {
                    for (int i = 1; i < javaScriptTextParts.Length; i++)
                        javaScriptTextParts[i] = this.ConvertLoaderResource(javaScriptTextParts[i]);
                }
                javaScriptText = string.Join("cssPath", javaScriptTextParts);

            }
            return javaScriptText;
        }
        private string ConvertLoaderResource(string loaderResource)
        {
            int openQuote = loaderResource.IndexOf("\"");
            int closeQuote = loaderResource.IndexOf("\"", openQuote + 1);
            string resourceString = loaderResource.Substring(openQuote + 1, closeQuote - openQuote - 1);
            string convertedResource = resourceString.Replace(this._sbProductFolder, this._installerProductFolder);
            return loaderResource.Replace(resourceString, convertedResource);
        }
    }      
    
}
