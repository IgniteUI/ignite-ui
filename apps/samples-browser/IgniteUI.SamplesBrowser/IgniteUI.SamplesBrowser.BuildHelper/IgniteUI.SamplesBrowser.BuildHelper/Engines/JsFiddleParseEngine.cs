using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;
using System.Text.RegularExpressions;
using HtmlAgilityPack;

namespace IgniteUI.SamplesBrowser.BuildHelper.Engines
{    
    /* github url for the sample 
     * http://github.com/olgadev/fiddleSamples/tree/master/HtmlSamples/grid/all-features
     * fiddle url
     * http://jsfiddle.net/gh/get/jquery/1.9.1/olgadev/fiddleSamples/tree/master/HtmlSamples/grid/all-features/
     * 
     * to get the contents of a file
     * https://api.github.com/repos/olgadev/fiddlesamples/contents/shapes/indlanp020.shp
     */

    class JsFiddleParseEngine : DefaultEngine 
    {        
        private string SourceAppRootPath;
        private string DestinationRootPath;
        private string SourceMetadataPath { get { return this.SourceAppRootPath + BuildHelperConfig.MetaDataPath; } }
        private string SourceHtmlFilePath { get { return this.SourceAppRootPath + BuildHelperConfig.HtmlSamplePath; } }
        private string DestinationHtmlFilePath { get { return this.DestinationRootPath + BuildHelperConfig.HtmlSamplePath; } }
        private WebConfigHelper config;
        #region Overrides

        protected override bool ValidateArguments()
        {
            if (string.IsNullOrEmpty(this.Arguments[1])
                && string.IsNullOrEmpty(this.Arguments[2]))
                return false;

            this.SourceAppRootPath = EnsurePathStructure(this.Arguments[1]);
            this.DestinationRootPath = EnsurePathStructure(this.Arguments[2]);            

            if (this.Arguments.Count() > 3)
            {
                this.Culture = this.Arguments[3].ToUpper();
                if (this.Culture.ToCharArray().Count() > 2)
                {
                    this.ErrorMessage = "This utility expects a two character culture code. Please check your input parameters";
                    return false;
                }
            }                       
            this.DestinationRootPath += (this.Culture + "\\");
            return Directory.Exists(this.SourceAppRootPath);
        }

        protected override void Process()
        {
            config = new WebConfigHelper(this.SourceAppRootPath);
            Console.WriteLine("\n----------------------------------------------------------------------------\nParsing files for JsFiddle");
            
            var metadataFolders = Directory.EnumerateDirectories(this.SourceMetadataPath);
            var componentList = new Dictionary<string, string>();
            var sampleList = new Dictionary<string, string>();
            ComponentMetadata componentMetadata;
            IEnumerable<string> files;
            string componentXmlFile,
                componentDirName,
                componentSourceDirPath,
                componentDestDirPath,
                sampleFileName,
                sampleSource,
                sampleDest,
                serverRuntime,
                clientRuntime,
                sampleTitle = "";

            if (!Directory.Exists(this.DestinationRootPath))
                Directory.CreateDirectory(this.DestinationRootPath);
            else
                this.DeleteDirectoryContent(this.DestinationRootPath);
            int numberOfFilesCreated = 0;
            foreach (var folder in metadataFolders)
            {
                files = Directory.EnumerateFiles(folder);
                sampleList.Clear();

                componentDirName = folder.Replace(this.SourceMetadataPath, "");
                componentSourceDirPath = string.Format("{0}{1}\\", this.SourceHtmlFilePath, componentDirName);
                componentDestDirPath = string.Format("{0}{1}\\", this.DestinationHtmlFilePath, (componentDirName == "tree" ? "tree-control" : componentDirName));
                componentXmlFile = string.Format("{0}\\{1}", folder, BuildHelperConfig.ComponentXmlName);
                // M.P. If it is group overview page then the component.xml file will not exist
                if (!File.Exists(componentXmlFile))
                {
                    continue;
                }
                serverRuntime = null;
                clientRuntime = null;
                componentMetadata = ComponentMetadata.Create(componentXmlFile, this.Culture);
                clientRuntime = componentMetadata.ClientRuntime;
                foreach (var file in files)
                {
                    if (file.EndsWith(BuildHelperConfig.ComponentXmlName))
                        continue;

                    //var sampleMetadata = new SampleMetadata(file, componentMetadata, componentMetadata.FileSystem);
                    using (XmlParser parser = new XmlParser(file))
                    {
                        if (parser.IsValid)
                        {
                            serverRuntime = parser.GetNodeValueToUpper(BuildHelperConfig.ServerRuntime);                            
                            sampleTitle = parser.GetLocalizedNodeValue(BuildHelperConfig.XmlTitle, this.Culture);
                        }
                    }

                    if (string.IsNullOrEmpty(serverRuntime) || serverRuntime == XmlSchema.Values.ServerRuntime.ASPNETMVC) //serverRuntime == BuildHelperConfig.ASPNETRuntime)
                        continue;

                    string baseFileName=sampleFileName = file.Replace(string.Format("{0}{1}\\", this.SourceMetadataPath, componentDirName), "")
                        .Replace(".xml", "");

                    sampleSource = string.Format("{0}{1}.html", componentSourceDirPath, sampleFileName);
                    sampleFileName = string.Format("{0}.html", sampleFileName);

                    if (!File.Exists(sampleSource))
                    {
                        sampleSource = sampleSource.Replace(".html", ".htm");                        

                        if (!File.Exists(sampleSource))
                        {
                            WriteError(string.Format("{0}(l) does not exist!", sampleSource));
                            continue;
                        }
                    }

                    if (!Directory.Exists(componentDestDirPath + baseFileName))
                        Directory.CreateDirectory(componentDestDirPath + baseFileName);

                    sampleDest = sampleSource.Replace(componentSourceDirPath, componentDestDirPath);

                    string contents = File.ReadAllText(sampleSource);
                    JsFiddleSettings jsFiddleSettings = this.ParseDocForJSFiddle(contents, clientRuntime);

                   
                    if (serverRuntime == XmlSchema.Values.ServerRuntime.Hosted ||
                        serverRuntime == XmlSchema.Values.ServerRuntime.Remote ||
                        serverRuntime == XmlSchema.Values.ServerRuntime.HostedRemote)
                    {
                        string message = HtmlTemplates.ServerRuntimeMessage(serverRuntime, this.Culture);

                        if (!string.IsNullOrEmpty(message))                        

                            jsFiddleSettings.JsFiddleHtml = jsFiddleSettings.JsFiddleHtml.Replace("</body>", string.Format("{0}</body>", message));                                                   
                    }
                    string htmlFileName = componentDestDirPath + "\\" + baseFileName + "\\" + "demo" + ".html";
                    string jsFileName = componentDestDirPath + "\\" + baseFileName + "\\" + "demo" + ".js";
                    string cssFileName = componentDestDirPath + "\\" + baseFileName + "\\" + "demo" + ".css";

                    if (!string.IsNullOrEmpty(jsFiddleSettings.JsFiddleHtml))
                        File.WriteAllText(htmlFileName, jsFiddleSettings.JsFiddleHtml);

                    if (!string.IsNullOrEmpty(jsFiddleSettings.JsFiddleJavaScript))
                    {
                        string jsWithoutSpaces = new string(jsFiddleSettings.JsFiddleJavaScript.ToList().Where(c => !this.IsAnyWhiteSpace(c)).ToArray());
                        if (!jsWithoutSpaces.StartsWith("$(function(){"))
                            jsFiddleSettings.JsFiddleJavaScript = "$(function () {\r\n" + jsFiddleSettings.JsFiddleJavaScript + "\r\n});";
                        File.WriteAllText(jsFileName, jsFiddleSettings.JsFiddleJavaScript);
                    }
                    if (!string.IsNullOrEmpty(jsFiddleSettings.JsFiddleCss))
                        File.WriteAllText(cssFileName, jsFiddleSettings.JsFiddleCss);

                    numberOfFilesCreated++;
                    
                }               
            }
            WriteSuccess(string.Format("Created {0} files for JsFiddle and copied them to {1}!", numberOfFilesCreated, DestinationRootPath));
            
        }

        private bool IsAnyWhiteSpace(char c)
        {
            return (c == ' ' || c == '\t' || c == '\n' || c == '\r' || c == '\v');
        }

        private JsFiddleSettings ParseDocForJSFiddle(string htmlSource, string clientRuntime)
        {
            JsFiddleSettings jsFiddleSettings = new JsFiddleSettings();
            HtmlDocument doc = new HtmlDocument();

            /* I need to set this temporaraly as the HtmlDocument has a bug, where it removes the closing of an <option> tag */
            bool removedOptionFlag = false;
            if (HtmlNode.ElementsFlags.ContainsKey("option") && HtmlNode.ElementsFlags["option"] == HtmlElementFlag.Empty)
            {
                removedOptionFlag = true;
                HtmlNode.ElementsFlags.Remove("option");
            }
            bool removedInputFlag = false;
            if (HtmlNode.ElementsFlags.ContainsKey("input") && HtmlNode.ElementsFlags["input"] == HtmlElementFlag.Empty)
            {
                removedOptionFlag = true;
                HtmlNode.ElementsFlags.Remove("input");
            }
            bool removedLinkFlag = false;
            if (HtmlNode.ElementsFlags.ContainsKey("link") && HtmlNode.ElementsFlags["link"] == HtmlElementFlag.Empty)
            {
                removedLinkFlag = true;
                HtmlNode.ElementsFlags.Remove("link");
            }
            bool removedImgFlag = false;
            if (HtmlNode.ElementsFlags.ContainsKey("img") && HtmlNode.ElementsFlags["img"] == HtmlElementFlag.Empty)
            {
                removedImgFlag = true;
                HtmlNode.ElementsFlags.Remove("img");
            }

            doc.LoadHtml(htmlSource);
            this.DeleteCommentNodes(doc);

            string SamplesBrowserServerURL = config.SamplesBrowserServerURL;
            if (!SamplesBrowserServerURL.EndsWith("/"))
                SamplesBrowserServerURL += "/";

            List<HtmlNode> resourceTags = doc.DocumentNode.Descendants("script").ToList<HtmlNode>();
            List<HtmlNode> linkTags = doc.DocumentNode.Descendants("link").ToList<HtmlNode>();
            resourceTags.AddRange(linkTags);

            /****************************************************************************/
            /* Currently JsFiddle has a bug or a bad design decision and the resources do not get loaded in the order that they are passed,
             there for we will make HTML script tags for them and pass them that way for now. */
            string resourcesJsFiddleBug = "";
            /****************************************************************************/
            string resources = "";
            string javaScript = "";
            string scriptTextTemplates = "";

            foreach (HtmlNode s in resourceTags)
            {
                bool isScriptTag = (s.Name == "script");
                if ((isScriptTag && s.Attributes["src"] != null && s.Attributes["src"].Value != "") ||
                    (s.Attributes["href"] != null && s.Attributes["href"].Value != ""))
                {
                    if (resources.Length > 0)
                        resources += ",";

                    string resource = this.ConvertResourceToAbsolutePath(s, SamplesBrowserServerURL, isScriptTag, clientRuntime);

                    /****************************************************************************/
                    /*Currently JsFiddle has a bug or a bad design decision and the resources do not get loaded in the order that they are passed,
                    there for we will make HTML script tags for them and pass them that way for now.*/
                    if (resourcesJsFiddleBug.Length > 0)
                        resourcesJsFiddleBug += "\r\n";
                    resourcesJsFiddleBug += (isScriptTag ? string.Format("<script src=\"{0}\"></script>", resource) : s.OuterHtml.Replace(s.Attributes["href"].Value, resource));
                    /****************************************************************************/

                    resources += resource;
                }
                else if (isScriptTag)
                {
                    /* Excluding the script templates */
                    if (s.Attributes["type"] != null &&
						(s.Attributes["type"].Value == config.InfragisticsScriptTmplType || s.Attributes["type"].Value == config.JQueryScriptTmplType || s.Attributes["type"].Value == config.JsRenderScriptTmplType || (s.Attributes["type"].Value.StartsWith("text/") && s.Attributes["type"].Value != ("text/javascript"))))
                    {
                        if (scriptTextTemplates.Length > 0)
                            scriptTextTemplates += "\r\n";
                        /* OK 10/31/2013 156296 - Flag images in JS render sample are missing */
                        scriptTextTemplates += s.OuterHtml.Replace("../../", SamplesBrowserServerURL);
                    }
                    else
                    {
                        if (javaScript.Length > 0)
                            javaScript += " ";
                        javaScript += this.ConvertLoaderResources(s.InnerText);
                    }
                }
            }


            string style = ParseoutStylesForJsFiddle(doc);
            ParseoutHTMLForJsFiddle(doc, ref jsFiddleSettings);

            if (this.Culture == "JA")
            {
                resources += "," + config.InfragisticsCDNPath + config.InfragisticsLocalizationFile;
                resourcesJsFiddleBug += string.Format("\r\n<script src=\"{0}\"></script>", config.InfragisticsCDNPath + config.InfragisticsLocalizationFile);
            }
            scriptTextTemplates = scriptTextTemplates.Trim();
            if (scriptTextTemplates.Length > 0)
                scriptTextTemplates += "\r\n\r\n";

            javaScript = this.ReplaceDataFileResourcePaths(javaScript, SamplesBrowserServerURL);
            jsFiddleSettings.JsFiddleJavaScript = javaScript.Trim().Replace("../../", SamplesBrowserServerURL);
            jsFiddleSettings.JsFiddleHtml = scriptTextTemplates + jsFiddleSettings.JsFiddleHtml.Trim().Replace("../../", SamplesBrowserServerURL).Replace("<br>", "<br />");
            jsFiddleSettings.JsFiddleCss = style.Trim().Replace("../../", SamplesBrowserServerURL);

            /****************************************************************************/
            /*Currently JsFiddle has a bug or a bad design decision and the resources do not get loaded in the order that they are passed,
             there for we will make HTML script tags for them and pass them that way for now.*/
            jsFiddleSettings.JsFiddleHtml = resourcesJsFiddleBug + "\r\n\r\n" + jsFiddleSettings.JsFiddleHtml;
            /*It should just be this line*/
            //this.JsFiddleSettings.JsFiddleResources = resources.Trim();
            /****************************************************************************/


            /* Resetting the default settings of HtmlDocument */
            if (removedOptionFlag)
                HtmlNode.ElementsFlags.Add("option", HtmlElementFlag.Empty);
            if (removedInputFlag)
                HtmlNode.ElementsFlags.Add("input", HtmlElementFlag.Empty);
            if (removedLinkFlag)
                HtmlNode.ElementsFlags.Add("link", HtmlElementFlag.Empty);
            if (removedImgFlag)
                HtmlNode.ElementsFlags.Add("img", HtmlElementFlag.Empty);
            return jsFiddleSettings;
        }
        private void DeleteCommentNodes(HtmlDocument doc)
        {
            List<HtmlNode> comments = doc.DocumentNode.Descendants("#comment").ToList<HtmlNode>();
            foreach (HtmlNode comment in comments)
            {
                if (comment.InnerHtml.StartsWith("<!--"))
                    comment.Remove();
            }
        }
        private string ReplaceDataFileResourcePaths(string runtimeSource, string directoryRout)
        {
            string dataDirPath = string.Format("../../{0}/", "data-files");
            string regex = string.Format(@"\.\.\/\.\.\/{0}\/(?<file>[\w-]*)\.js", "data-files");

            //re-route requests for .js files to the controller so that image paths can be changed
            foreach (Match match in Regex.Matches(runtimeSource, regex, RegexOptions.IgnoreCase))
            {
                string fileName = match.Groups["file"].Value;

                runtimeSource = runtimeSource.Replace(match.ToString(), string.Format("{0}{1}/{2}",
                    directoryRout, "js-data", fileName));                    
            }

            return runtimeSource;
        }
        private string ConvertLoaderResources(string javaScriptText)
        {
            if (javaScriptText.Contains("ig.loader"))
            {
                string[] javaScriptTextParts = javaScriptText.Split(new string[] { "scriptPath" }, StringSplitOptions.None);
                if (javaScriptTextParts.Length == 2)
                    javaScriptTextParts[1] = this.ConvertLoaderResource(javaScriptTextParts[1]);
                javaScriptText = string.Join("scriptPath", javaScriptTextParts);

                javaScriptTextParts = javaScriptText.Split(new string[] { "cssPath" }, StringSplitOptions.None);
                if (javaScriptTextParts.Length == 2)
                    javaScriptTextParts[1] = this.ConvertLoaderResource(javaScriptTextParts[1]);
                javaScriptText = string.Join("cssPath", javaScriptTextParts);

            }
            return javaScriptText;
        }
        private string ConvertLoaderResource(string loaderResource)
        {
            int openQuote = loaderResource.IndexOf("\"");
            int closeQuote = loaderResource.IndexOf("\"", openQuote + 1);
            string resourceString = loaderResource.Substring(openQuote + 1, closeQuote - openQuote - 1);
            string convertedResource = this.ConvertSampleBrowserScriptDirToAbsolutePath(resourceString);
            return loaderResource.Replace(resourceString, convertedResource);
        }
        private void ParseoutHTMLForJsFiddle(HtmlDocument doc, ref JsFiddleSettings jsFiddleSettings)
        {
            HtmlNode body = doc.DocumentNode.Descendants("body").First();
            List<HtmlNode> htmlNodes = body.ChildNodes.Where(s => s.Name != "script" && s.Name != "style" && !(s.Name == "link" && s.Attributes["rel"] != null && s.Attributes["rel"].Value == "stylesheet")).ToList<HtmlNode>();
            foreach (HtmlNode n in htmlNodes)
            {
                HtmlNode cleanNode = CleanNodeFromUselessDescendants(n);
                jsFiddleSettings.JsFiddleHtml += cleanNode.OuterHtml;
            }
        }
        private string ParseoutStylesForJsFiddle(HtmlDocument doc)
        {
            List<HtmlNode> styleTags = doc.DocumentNode.Descendants("style").ToList<HtmlNode>();
            string style = "";
            foreach (HtmlNode s in styleTags)
            {
                if (style.Length > 0)
                    style += " ";
                style += s.InnerText;
            }
            return style;
        }
        private string ConvertSampleBrowserScriptDirToAbsolutePath(string resource)
        {

            string[] rs = resource.Split(new string[] { config.InfragisticsSampleBrowserScriptDirName }, StringSplitOptions.None);
            if (rs.Length == 2)
            {
                resource = config.InfragisticsCDNPath + rs[1];
            }
            else
            {
                // M. P. 201838: Special handling for "igniteui-angular.js"
                rs = resource.Split(new string[] { config.InfragisticsSampleBrowserScriptDirName + Path.AltDirectorySeparatorChar }, StringSplitOptions.None);
                if (rs.Length == 2)
                    resource = config.InfragisticsCDNPath + Path.AltDirectorySeparatorChar + rs[1];
            }
            return resource;
        }
        private string ConvertResourceToAbsolutePath(HtmlNode resourceNode, string SamplesBrowserServerURL, bool isScriptTag, string clientRuntime)
        {
            //convert to CDN version
            string resource = (isScriptTag ? resourceNode.Attributes["src"].Value : resourceNode.Attributes["href"].Value);
            resource = this.ReplaceDataFileResourcePaths(resource, SamplesBrowserServerURL);
            if (resource.Contains(config.InfragisticsSampleBrowserScriptDirName + "/"))
                resource = this.ConvertSampleBrowserScriptDirToAbsolutePath(resource);
            else if (resource.Contains("jquery"))
            {
                if (resource.Contains(config.JQueryMinFile))
                    resource = config.JQueryCDN + "jquery-" + (XmlSchema.Values.ClientRuntime.JQueryMobile == clientRuntime ? config.JQueryForMobileVersion : config.JQueryVersion) + ".min.js";

                else if (resource.Contains(config.JQueryUIMinFile))
                    resource =config.JQueryCDN + "ui/" + config.JQueryUIVersion + "/jquery-ui.min.js";
                else if (resource.Contains("mobile"))
                {
                    if (resource.EndsWith(".css"))
                    {
                        bool structure = resource.Contains("structure");
                        resource = config.JQueryCDN + "mobile/" + config.JQueryMobileVersion + "/jquery.mobile" + (structure ? ".structure-" : "-") + config.JQueryMobileVersion + ".min.css";
                    }
                    else
                        resource = config.JQueryCDN + "mobile/" + config.JQueryMobileVersion + "/jquery.mobile-" + config.JQueryMobileVersion + ".min.js";
                }
            }
            else
                resource = resource.Replace("../../", SamplesBrowserServerURL);
            return resource;
        }
        private HtmlNode CleanNodeFromUselessDescendants(HtmlNode node)
        {
            List<HtmlNode> childNodes = node.ChildNodes.Where(s => s.Name == "script" || s.Name == "style" || (s.Name == "link" && s.Attributes["rel"] != null && s.Attributes["rel"].Value == "stylesheet")).ToList<HtmlNode>();
            foreach (HtmlNode child in childNodes)
                child.Remove();

            for (int i = 0; node.ChildNodes != null && i < node.ChildNodes.Count; i++)
                node.ChildNodes[i] = CleanNodeFromUselessDescendants(node.ChildNodes[i]);
            return node;
        }
        #endregion

        private void DeleteDirectoryContent(string target_dir)
        {
            string[] dirs = Directory.GetDirectories(target_dir);
            foreach (string dir in dirs)
            {
                if (!dir.EndsWith(".git"))
                    DeleteDirectory(dir);
            }
        }
        private void DeleteDirectory(string target_dir)
        {
            string[] files = Directory.GetFiles(target_dir);
            string[] dirs = Directory.GetDirectories(target_dir);

            foreach (string file in files)
            {
                File.SetAttributes(file, FileAttributes.Normal);
                File.Delete(file);
            }

            foreach (string dir in dirs)
            {
                DeleteDirectory(dir);
            }

            Directory.Delete(target_dir, false);
        }
    }

    public class JsFiddleSettings
    {
        public JsFiddleSettings()
        {
        }
        public JsFiddleSettings(bool showJsFiddleButton)
        {
            this.ShowJsFiddleButton = showJsFiddleButton;
        }

        public string JsFiddleResources { get; set; }
        public string JsFiddleJavaScript { get; set; }
        public string JsFiddleHtml { get; set; }
        public string JsFiddleCss { get; set; }

        public string JsFiddleUrl { get; set; }
        public string JsFiddlePageTitle { get; set; }
        public bool ShowJsFiddleButton { get; set; }
    }
}
