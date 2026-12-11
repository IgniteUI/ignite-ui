using HtmlAgilityPack;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Util;
using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Text;
using System.Text.RegularExpressions;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories
{
	public class SampleSourceCodeRepository
    {
        #region Private Members

        private const string _themeFileName = "infragistics.theme.css";
        private List<string> _sampleBrowserScripts;
        private List<string> _sampleBrowserLinks;
        private HtmlDocument _htmlDocument;
        private string _rawSource;
        private Dictionary<string, string> _localizedStrings;
        private string _localizedStringsKey;

        #endregion

        #region Private Methods

        private string GetCss(HtmlDocument doc)
        {
            List<HtmlNode> styleTags = doc.DocumentNode.Descendants("style").ToList<HtmlNode>();
            string style = "";
            foreach (HtmlNode s in styleTags)
            {
                if (style.Length > 0)
                    style += " ";
                style += s.InnerText;
            }
            return CleanCode(style);
        }

        private string GetHtml(HtmlDocument doc)
        {
            string html = "";
            HtmlNode body = doc.DocumentNode.Descendants("body").First();
            List<HtmlNode> htmlNodes = body.ChildNodes.Where(s => s.Name != "script" && s.Name != "style" && !(s.Name == "link" && s.Attributes["rel"] != null && s.Attributes["rel"].Value == "stylesheet")).ToList<HtmlNode>();
            foreach (HtmlNode n in htmlNodes)
            {
                HtmlNode cleanNode = CleanNodeFromUselessDescendants(n);
                html += cleanNode.OuterHtml;
            }

            html = CodeFormatter.ReplaceDependenciessWithCdn(html, this.PathHelper.GetBaseUrl());

            return CleanCode(html);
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

        private string ExtractThemeDir()
        {
            string regex = string.Format("[./~]*{0}/css/themes/([\\w]*(/[\\w]*)?)/{1}", FileSystem.ProductSourcePath, _themeFileName); 

            string themeDir = null;
            string themeUrl = null;
            var nodes = _htmlDocument.DocumentNode.Descendants("link").Where(e => e.Attributes["href"] != null ? e.Attributes["href"].Value.Contains(_themeFileName): false);
            
            if (nodes.Count() > 0)
            {
                themeUrl = nodes.First().Attributes["href"].Value;
                Match match = Regex.Match(themeUrl, regex);
                themeDir = match.Groups[1].Value;
            }

            return themeDir;
        }

        private void RemoveDuplicateResources(string tag, string attributeName, List<string> files)
        {
            var nodes = _htmlDocument.DocumentNode.Descendants(tag);
            HtmlAttribute attr;
            string attrVal;

            HtmlNode node;
            for (int i = nodes.Count() -1; i >= 0; i--)
            {
                node = nodes.ElementAt(i);

                attr = node.Attributes[attributeName];

                if (attr == null)
                    continue;

                attrVal = attr.Value;

                string file; 
                for (int j = files.Count() - 1; j >= 0; j--)
                {
                    file = files.ElementAt(j);
                    if (attrVal.Contains(file))
                    {
                        node.Remove();
                        files.Remove(file);
                    }
                }
            }
        }

        private bool RemoveDuplicateResources()
        {
            /* Lists are passed by reference in C# we can't just pass a list and then remove files from it
             they will be premantly removed from a master list. */
            string[] tmpSampleBrowserScripts = new string[_sampleBrowserScripts.Count];
            _sampleBrowserScripts.CopyTo(tmpSampleBrowserScripts);
            RemoveDuplicateResources("script", "src", tmpSampleBrowserScripts.ToList<string>());

            string[] tmpSampleBrowserLinks = new string[_sampleBrowserLinks.Count];
            _sampleBrowserLinks.CopyTo(tmpSampleBrowserLinks);
            RemoveDuplicateResources("link", "href", tmpSampleBrowserLinks.ToList<string>());

            return true;
        }

        private void RemoveChildTags(HtmlNode node, string tagName)
        {
            var childNodes = node.Descendants(tagName);

            HtmlNode childNode;
            for (int i = childNodes.Count() -1; i >= 0; i--)
	        {
                childNode = childNodes.ElementAt(i);
		        childNode.Remove();
	        }
        }

        public virtual string ProcessRawSource()
        {
            string source = "";

            if (Sample.IsAspNetMvc)
            {
                source = ProcessAspNetMvcRawSource();
            }
            else
            {
                string sourcePath = FileSystem.HtmlSourcePath(Sample.SamplePathResolved, Sample.ControlPathResolved);

                source = GetFileContents(sourcePath);
            }

            return source;
        }

        public string GetFileContents(string sourcePath)
        {
            if (!File.Exists(sourcePath))
                return null;

            var sb = new StringBuilder();
      
            using (StreamReader reader = new StreamReader(sourcePath))
            {
                string line="";
               sb = new StringBuilder(sb.ToString().Replace("     ",""));
             
                while ((line = reader.ReadLine()) != null)
                {
                    sb.AppendLine(line);
                    line.Trim();
                }

            }

            return sb.ToString();
        }

        private string ExtractNodeContents(string tag)
        {
            var contents = (from d in _htmlDocument.DocumentNode.Descendants(tag)
                            select d).First();

            return contents.InnerHtml;
        }

        private HtmlDocument GetHtmlDocument(string source)
        {
            var doc = new HtmlDocument();
            FixHtmlDocument();
            doc.LoadHtml(source);
            return doc;
        }

        private string ProcessRuntimeBodySource()
        {
            string runtimeBodySource = ExtractNodeContents("body");

            runtimeBodySource = ReplaceFileResourcePaths(runtimeBodySource);
            runtimeBodySource = ReplaceProductSourceUrls(runtimeBodySource);

            if (Sample.IsAspNetMvc)
                runtimeBodySource = RemoveAspNetFormUrls(runtimeBodySource);

            if ((this.Sample.ControlPathResolved == "map" || this.Sample.ControlPathResolved == "popover") && !string.IsNullOrEmpty(this.Config.BingMapsKey))
                runtimeBodySource = ReplaceMapHelperUrl(runtimeBodySource);

            return runtimeBodySource;
        }

        private string ReplaceMapHelperUrl(string runtimeBodySource)
        {
            return runtimeBodySource.Replace("map-helper.js", "map-helper");
        }

        private string ProcessRuntimeHeadSource()
        {
            var head = _htmlDocument.DocumentNode.Descendants("head").First();

            var desc = head.Descendants();

            RemoveChildTags(head, "meta");
            RemoveChildTags(head, "title");
            RemoveChildTags(head, "#comment");

            string headSource = head.InnerHtml;

            headSource = ReplaceFileResourcePaths(headSource);
            headSource = ReplaceFileResourcePaths(headSource);

            return headSource;
        }

        private string ReplaceDataFileResourcePaths(string runtimeSource)
        {
            string dataDirPath = string.Format("../../{0}/", FileSystem.DataFileDirectoryName);
            string regex = string.Format(@"\.\.\/\.\.\/{0}\/(?<file>[\w-]*)\.js", FileSystem.DataFileDirectoryName);

            //re-route requests for .js files to the controller so that image paths can be changed
            foreach (Match match in Regex.Matches(runtimeSource, regex, RegexOptions.IgnoreCase))
            {
                string fileName = match.Groups["file"].Value;
                string dataFilePath = string.Format("{0}{1}/{2}", PathHelper.GetBaseUrl(), Config.DataFileRoutePath, fileName);
                runtimeSource = runtimeSource.Replace(match.ToString(), dataFilePath);
            }

            return runtimeSource;
        }
        //This method replaces the file-based URL paths and directs them through the DataFile route
        private string ReplaceFileResourcePaths(string runtimeSource)
        {
            runtimeSource = this.ReplaceDataFileResourcePaths(runtimeSource);
            runtimeSource = runtimeSource.Replace("../../", PathHelper.GetBaseUrl());
            return runtimeSource;
        }

        private string ReplaceProductSourceUrls(string runtimeSource)
        {
            return runtimeSource.Replace("http://localhost/ig_ui/", PathHelper.ProductSourceUrl(""));
        }

        private string RemoveAspNetFormUrls(string runtimeSource)
        {            

            MatchCollection matches = Regex.Matches(runtimeSource, "<form.*action=[\"']([\\w/_-]*)[\"']");
            
            string existingUrl = "";
            string newFormUrl = "";
            Match match;

            for (int i = 0; i < matches.Count; i++)
            {
                match = matches[i];

                if (match.Groups.Count > 1)
                {
                    existingUrl = match.Groups[1].Value;
                    newFormUrl = existingUrl.Replace("/aspnet/", "/");
                    newFormUrl = newFormUrl.Replace(Sample.ControlAspNetPathResolved, Sample.ControlPathResolved);

                    runtimeSource = runtimeSource.Replace(existingUrl, newFormUrl);
                }
            }

            return runtimeSource;
        }

        private string ProcessHtmlCodeSource()
        {
            string codeViewSource = "";

            if (Sample.ServerRuntime != XmlSchema.Values.ServerRuntime.ASPNETMVC)
                codeViewSource = _rawSource;
            var baseUrl = PathHelper.GetBaseUrl();
            codeViewSource = CodeFormatter.ReplaceDependenciessWithCdn(codeViewSource, baseUrl);

            return codeViewSource;
        }

        private string ProcessDataCodeSource()
        {
            if (Sample.ServerRuntime == XmlSchema.Values.ServerRuntime.ASPNETMVC)
                return null;
            
            /* 
             * The following code assumes that you only have 1 data file on the page. 
             * If the datafile is expected and not found we'll just return the _rawSource as we do for not ASPNETMVC applications
             * */
            HtmlDocument doc = new HtmlDocument();
            Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories.SampleSourceCodeRepository.FixHtmlDocument();
            doc.LoadHtml(_rawSource);
            List<HtmlNode> resourceTags = doc.DocumentNode.Descendants("script").ToList<HtmlNode>();
            string dataFilePath = null;
            if (resourceTags != null && resourceTags.Count() > 0)
            {
                string dataFilesDir = "/" + FileSystem.DataFileDirectoryName + "/";
                foreach (HtmlNode s in resourceTags)
                {
                    HtmlAttribute src = s.Attributes["src"];
                    if (src != null && src.Value != "" && src.Value.Contains(dataFilesDir))
                    {
                        int startIndex = src.Value.IndexOf(dataFilesDir) + dataFilesDir.Length;

                        if (startIndex < src.Value.Length)
                        {
                            dataFilePath = src.Value.Substring(startIndex);
                            break;
                        }
                    }
                }
                if (dataFilePath != null && dataFilePath.Length > 0)                
                    return GetFileContents(Path.Combine(FileSystem.DataDirectory, dataFilePath));                
            }
            return null;           
        }

        private string ProcessModelCodeSource(string viewCodeSource)
        {
            string modelFilePath = !string.IsNullOrEmpty(viewCodeSource) ? GetModelFilePathFromView(viewCodeSource) : null;
            return !string.IsNullOrEmpty(modelFilePath) && File.Exists(modelFilePath) ? GetFileContents(modelFilePath) : null;
        }

        private string ProcessControllerCodeSource()
        {
            string controllerPath = Sample.SampleControllerPathResolved;
            return GetFileContents(controllerPath);
        }

        protected virtual string ProcessViewCodeSource()
        {
            string viewPath = Sample.SampleViewPathResolved;
            viewPath = GetFileContents(viewPath);
            return this.CodeFormatter.ReplaceMvcDependenciessWithCdn(viewPath);
        }

        private string GetModelFilePathFromView(string viewCodeSource)
        {
            if (!viewCodeSource.Contains("@model") || !viewCodeSource.Contains("IgniteUI.SamplesBrowser.Models."))
                return string.Empty;

            string namespaceRegex = string.Format("{0}.", Config.ModelsNamespace).Replace(".", @"\.");
            string regex = string.Format(@"@model.*{0}(?<dir>.*)\.(?<file>[\w]*).*\r\n", namespaceRegex);

            Match match = Regex.Match(viewCodeSource, regex);

            if (match == null)
                return string.Empty;

            return string.Format("{0}/{1}/{2}.cs", FileSystem.ModelsDirectory, match.Groups[1], match.Groups[2]);
        }

        protected virtual string ProcessAspNetMvcRawSource()
        {
            string source = "";
            string postData = "";

            var request = Config.GetHttpContext() != null ? Config.GetHttpContext().Request: null;
            // The form is only read when the request has one; the controller reads it asynchronously first
            // (ReadFormAsync), so this does not block on the request body.
            var requestForm = request != null && request.HasFormContentType ? request.Form : null;
            var requestMethod = request != null ? request.Method : null;

            string url = PathHelper.ToAbsoluteUrl(string.Format("~/aspnet/{0}/{1}",
                Sample.ControlAspNetPathResolved, Sample.SamplePathResolved));

            if (requestMethod == "POST" && requestForm != null)
            {
                // NameValueCollection.ToString() of System.Web's form: the URL-encoded body.
                postData = string.Join("&", requestForm.SelectMany(field => field.Value.Select(value =>
                    Uri.EscapeDataString(field.Key) + "=" + Uri.EscapeDataString(value ?? ""))));
            }

            source = DownloadString(url, postData);

            return source;
        }

        /// <summary>
        /// Requests the ASP.NET samples from this same site. No cookies, as with the HttpWebRequest it replaces.
        /// </summary>
        private static readonly HttpClient LoopbackClient = new HttpClient(new SocketsHttpHandler { UseCookies = false })
        {
            Timeout = TimeSpan.FromSeconds(30)
        };

        /// <summary>
        /// Creates a request to get the rendered ASP.NET sample. It handles forms and also file downloads
        /// </summary>
        /// <param name="url">The URL for the ASP.NET Sample</param>
        /// <param name="postData">Optional. If provided, performs a POST with the provided data.</param>
        /// <returns></returns>
        private string DownloadString(string url, string postData = "")
        {
            byte[] buffer = new byte[] { };

			int portStartIndex = url.IndexOf(":", url.IndexOf("https://") + 8);
			if (url.StartsWith("https://") && portStartIndex == -1)
			{
				url = url.Replace("https://", "http://");
			}
            var request = new HttpRequestMessage(string.IsNullOrEmpty(postData) ? HttpMethod.Get : HttpMethod.Post, url);

            request.Headers.TryAddWithoutValidation("Accept-Language", Sample.Control.Culture.ToLower());
            if (!string.IsNullOrEmpty(postData))
            {
                request.Content = new StringContent(postData, Encoding.UTF8, "application/x-www-form-urlencoded");
            }

            try
            {
                // Synchronous like the rest of the source code processing (HttpClient.Send, .NET 5+).
                using (HttpResponseMessage response = LoopbackClient.Send(request))
                {
                    response.EnsureSuccessStatusCode();

                    using (Stream stream = response.Content.ReadAsStream())
                    using (MemoryStream ms = new MemoryStream())
                    {
                        stream.CopyTo(ms);
                        buffer = ms.ToArray();
                    }

                    if (response.Content.Headers.ContentType?.MediaType == "application/octet-stream")
                    {
                        string contentDisp = "content-disposition";
                        this._isFile = true;
                        this._file = buffer;
                        this._fileResponseHeaders = new NameValueCollection();
                        this._fileResponseHeaders.Add(contentDisp, response.Content.Headers.ContentDisposition?.ToString());
                    }
                }
            }
            catch (Exception e)
            {
                throw new Exception("Unable to open ASP.NET Sample. See exception details here: " + url, e);
            }

            return !this._isFile ? GetStringFromBuffer(buffer, Encoding.UTF8) : null;
        }

        private string GetStringFromBuffer(byte[] buffer, Encoding encoding)
        {
            byte[] bom = encoding.GetPreamble();

            if ((0 == bom.Length) || (buffer.Length < bom.Length))
            {
                return encoding.GetString(buffer);
            }

            for (int i = 0; i < bom.Length; i++)
            {
                if (buffer[i] != bom[i])
                {
                    return encoding.GetString(buffer);
                }
            }

            return encoding.GetString(buffer, bom.Length, buffer.Length - bom.Length);
        }

        private string GetJavaScript()
        {
            var bodyQuery = from b in _htmlDocument.DocumentNode.Descendants("body")
                            select b;
            var body = bodyQuery.Count() > 0 ? bodyQuery.First() : null;

            var scriptQuery = from e in body.Descendants("script")
                              where (e.GetAttributeValue("src", false) == false)
                              select e;

            var script = scriptQuery != null && scriptQuery.Count()> 0 ? scriptQuery.First() : null;
            string js = script != null ? script.InnerHtml : null;

            js = RemoveDocumentReady(js);

            return CleanCode(js);
        }

        private string CleanCode(string code)
        {
            return code.CleanLeadingCarriageReturns().CleanLeadingSpaces().CleanTrailingCarriageReturnsAndSpaces();
        }

        private string RemoveDocumentReady(string code)
        {
            string openingRegex = " *\\$ *\\( *function *\\( *\\) *{ *\r\n";
            string closingRegex = " *} *\\) *;";

            return RemoveOpeningAndClosingCodeByRegex(code, openingRegex, closingRegex);
        }

        private string RemoveOpeningAndClosingCodeByRegex(string code, string openingRegex, string closingRegex)
        {
            if (string.IsNullOrEmpty(code))
                return code;

            MatchCollection openingMatches = Regex.Matches(code, openingRegex);
            MatchCollection closeMatches = Regex.Matches(code, closingRegex );

            if (openingMatches.Count < 1 || closeMatches.Count < 1)
                return code;

            int lastStartIndex = 0;
            int tempIndex = 0;
            string tempMatch = "";
            string lastMatch = "";


            Match docReadyMatch = openingMatches[0];
            if (docReadyMatch != null)
            {
                code = code.Replace(docReadyMatch.Value, "");
            }

            foreach (Match match in closeMatches)
            {
                tempMatch = match.Value;
                if (!string.IsNullOrEmpty(tempMatch))
                {
                    tempIndex = code.LastIndexOf(tempMatch);
                    if (tempIndex > lastStartIndex)
                    {
                        lastStartIndex = tempIndex;
                        lastMatch = tempMatch;
                    }
                }
            }

            if (lastStartIndex > 0 && !string.IsNullOrEmpty(lastMatch))
            {
                code = code.Remove(lastStartIndex, lastMatch.ToCharArray().Count());
            }

            return code;
        }

        #endregion // Private Methods

        #region Protected Methods

        /// <summary>
        /// Replaces the $$(key) strings with those of models.xml and of the control whose files the sample shows
        /// (another control's for a sample that redirects to one, such as templating-engine/grid-column-template), as
        /// the MVC 5 build wrote them into the source files. The running sample and every tab of the code viewer get them.
        /// </summary>
        protected virtual string ReplaceLocalizedStrings(string source)
        {
            string culture = Sample.Control.Culture;
            string controlPath = Sample.ControlPathResolved;
            string key = culture + "/" + controlPath;
            if (_localizedStrings == null || _localizedStringsKey != key)
            {
                Control control = controlPath == Sample.Control.PathID
                    ? Sample.Control
                    : new ControlRepository(culture, FileSystem).GetControl(controlPath) ?? Sample.Control;
                _localizedStrings = SampleStrings.ForControl(control, culture, FileSystem);
                _localizedStringsKey = key;
            }

            return SampleStrings.Replace(source, _localizedStrings);
        }

        #endregion // Protected Methods

        #region Public Members

        public Sample Sample { get; private set; }
        public readonly IConfig Config;
        public readonly IFileSystem FileSystem;
        public readonly IAppUrlHelper PathHelper;
        public readonly CodeFormatter CodeFormatter;
        
        #endregion //Public Members

        #region Public Constructors

        public SampleSourceCodeRepository(IAppUrlHelper urlHelper)
        {
            if (urlHelper == null)
                throw new ArgumentNullException();

            PathHelper = urlHelper;
            Config = urlHelper.Config;
            FileSystem = urlHelper.FileSystem;
            CodeFormatter = new CodeFormatter(urlHelper.Config);
            _sampleBrowserScripts = Config.ScriptsReferencedOnMasterPage.ToList();
            _sampleBrowserLinks = Config.StyleSheetsReferencedOnMasterPage.ToList();
        }

        #endregion

        #region Public Properties
        
        #endregion

        #region Public Methods
        public SampleCode GetSampleCode(Sample sample, SourceCodeParsingOptions options)
        {
            this.Sample = sample;
            SampleCode code = new SampleCode();
            code.SamplePathID = sample.PathID;
            code.ControlPathID = sample.Control.PathID;

            _rawSource = ProcessRawSource();

            if (_rawSource == null && _isFile)
            {
                code.IsFile = this._isFile;
                code.File = this._file;
                code.FileResponseHeaders = this._fileResponseHeaders;
                return code;
            }

            // Everything below (the running sample and the HTML, JavaScript and CSS tabs) comes from the raw source.
            _rawSource = ReplaceLocalizedStrings(_rawSource);
            _htmlDocument = GetHtmlDocument(_rawSource);

            code.ThemeDirectory = ExtractThemeDir();

            RemoveDuplicateResources();

            if (options.ParseRunningSample)
            {
                code.RunningSampleHead = ProcessRuntimeHeadSource();
                code.RunningSampleBody = ProcessRuntimeBodySource();
            }

            code.FullHtml = ProcessHtmlCodeSource();
            code.Data = ReplaceLocalizedStrings(ProcessDataCodeSource());

            code.TypeScript = GetTypeScript(FileSystem.TypeScriptSourcePath(Sample.SamplePathResolved, Sample.ControlPathResolved), this.Sample, options);
            code.Angular = GetTypeScript(FileSystem.AngularSourcePath(Sample.SamplePathResolved, Sample.ControlPathResolved), this.Sample, options);
            code.AngularModule = GetTypeScript(FileSystem.AngularModuleSourcePath(Sample.SamplePathResolved, Sample.ControlPathResolved), this.Sample, options);
            code.React = GetTypeScript(FileSystem.ReactSourcePath(Sample.SamplePathResolved, Sample.ControlPathResolved), this.Sample, options);

            if (!sample.IsAspNetMvc && options.ParseSeparatedCode)
            {
                code.JavaScript = GetJavaScript();
                code.Html = GetHtml(this._htmlDocument);
                code.Css = GetCss(this._htmlDocument);
            }

            code.CanOpenInJsFiddle = CanOpenInJsFiddle(sample);

            if (sample.IsAspNetMvc)
            {
                code.Controller = ReplaceLocalizedStrings(ProcessControllerCodeSource());
                string view = ProcessViewCodeSource();
                code.View = ReplaceLocalizedStrings(view);
                code.Model = ReplaceLocalizedStrings(ProcessModelCodeSource(view));
            }

            return code;
        }

        public string GetTypeScript(string sourcePath, Sample sample, SourceCodeParsingOptions options)
        {
            if (this.Sample == null)
            {
                this.Sample = sample;
            }
            string fileContents = GetFileContents(sourcePath);
            if (fileContents != null)
            {
                fileContents = ReplaceFileResourcePaths(fileContents);
                return ReplaceLocalizedStrings(fileContents);
            }
            return null;
        }

        /// <summary>
        /// True for a sample that can run in jsFiddle: an HTML sample (not an ASP.NET one, which needs the server) that
        /// its metadata does not exclude with &lt;JsFiddle Exclude="true" Reason="…" /&gt;.
        /// </summary>
        public bool CanOpenInJsFiddle(Sample sample)
        {
            return sample != null && !sample.IsAspNetMvc && !sample.IsExcludedFromJsFiddle
                && File.Exists(FileSystem.HtmlSourcePath(sample.SamplePathResolved, sample.ControlPathResolved));
        }

        /// <summary>
        /// The sample as jsFiddle's fields, from its HTML file in the page's language, or null when it cannot run there
        /// (<see cref="CanOpenInJsFiddle"/>). Laid out as the MVC 5 site's jsFiddle export did:
        /// - HTML: the head's style sheets, style blocks and scripts as tags, in their order (jsFiddle does not load its
        ///   external resources in order), then the body's markup, with templates (scripts of other types) and style
        ///   blocks where they are. The style blocks stay after the theme's style sheets, so that they override them as on
        ///   the site; jsFiddle's CSS panel goes before the HTML panel, so it is left empty.
        /// - JavaScript: the inline scripts, unchanged and in order, at the bottom of the body (wrap "b"), so they run as
        ///   they do in the sample, with the functions they declare still global.
        /// A TypeScript sample's compiled script goes into the JavaScript panel in place of its script tag.
        /// URLs are absolute: data files through the js-data route, with the paths in them absolute too, and the site's
        /// own files from the public site of the page's language (<see cref="IAppUrlHelper.PublicSiteBaseUrl"/>); jQuery
        /// and the product from the CDN, as in the code viewer's full page, except the files the CDN does not have. The
        /// CDN has the English build only, so a Japanese sample also loads the CDN's Japanese resources and switches the
        /// widgets to Japanese.
        /// </summary>
        public JsFiddleCode GetJsFiddleCode(Sample sample)
        {
            if (!CanOpenInJsFiddle(sample))
                return null;
            this.Sample = sample;
            string source = ProcessRawSource();
            if (source == null)
                return null;
            source = ReplaceLocalizedStrings(source);
            HtmlDocument doc = GetHtmlDocument(source);
            HtmlNode head = doc.DocumentNode.Descendants("head").FirstOrDefault();
            HtmlNode body = doc.DocumentNode.Descendants("body").FirstOrDefault();
            if (body == null)
                return null;

            var resources = new List<string>();
            var templates = new List<string>();
            var scripts = new List<string>();

            if (head != null)
            {
                foreach (HtmlNode node in head.Descendants().ToList())
                {
                    if (node.Name == "link" && IsStyleSheet(node))
                        resources.Add(node.OuterHtml);
                    else if (node.Name == "style")
                        resources.Add("<style>\r\n" + CleanCode(node.InnerHtml) + "\r\n</style>");
                    else if (node.Name == "script")
                    {
                        string compiled = CompiledTypeScript(node);
                        if (compiled != null)
                            scripts.Add(compiled);
                        else if (node.Attributes["src"] != null)
                            resources.Add(node.OuterHtml);
                        else if (IsJavaScript(node))
                            scripts.Add(node.InnerHtml);
                        else
                            templates.Add(node.OuterHtml);
                    }
                }
            }

            // The body's style blocks stay in the markup.
            foreach (HtmlNode node in body.Descendants().Where(n => n.Name == "script").ToList())
            {
                string compiled = CompiledTypeScript(node);
                if (compiled != null)
                {
                    scripts.Add(compiled);
                    node.Remove();
                }
                else if (node.Attributes["src"] == null && IsJavaScript(node))
                {
                    scripts.Add(node.InnerHtml);
                    node.Remove();
                }
            }

            if (string.Equals(sample.Control.Culture, "ja", StringComparison.OrdinalIgnoreCase))
            {
                // The CDN has the English build: its Japanese resources and regional settings, and the switch to them.
                resources.Add(string.Format("<script src=\"{0}js/i18n/infragistics-ja.js\"></script>", Config.IgCdnRoot));
                resources.Add(string.Format("<script src=\"{0}js/modules/i18n/regional/infragistics.ui.regional-ja.js\"></script>", Config.IgCdnRoot));
                // A sample that loads the product with infragistics.loader.js has no $.ig.util yet when the switch runs:
                // its loader loads the Japanese resources and regional settings, and switches once they are loaded, before
                // the sample creates its widgets (preinit comes before ready).
                for (int i = 0; i < scripts.Count; i++)
                    scripts[i] = Regex.Replace(scripts[i], @"\$\.ig\.loader\(\{(?<space>\s*)", match =>
                    {
                        string space = match.Groups["space"].Value.Length > 0 ? match.Groups["space"].Value : " ";
                        return "$.ig.loader({" + space + "locale: \"ja\"," + space + "regional: \"ja\","
                            + space + "preinit: function () { $.ig.util.changeGlobalLanguage(\"ja\"); }," + space;
                    });
                scripts.Insert(0, "// Ignite UI in Japanese: the CDN's build is English, with its Japanese resources loaded above.\r\n"
                    + "if ($.ig && $.ig.util && $.ig.util.changeGlobalLanguage) { $.ig.util.changeGlobalLanguage(\"ja\"); }");
            }

            var html = new StringBuilder();
            html.Append(string.Join("\r\n", resources));
            if (templates.Count > 0)
                html.Append("\r\n\r\n").Append(string.Join("\r\n", templates));
            // jsFiddle has its own body element: the sample's body style as a rule (the dock manager's height).
            string bodyStyle = body.GetAttributeValue("style", "").Trim();
            if (bodyStyle.Length > 0)
                html.Append("\r\n\r\n<style>\r\nbody { ").Append(bodyStyle).Append(" }\r\n</style>");
            html.Append("\r\n\r\n").Append(CleanCode(body.InnerHtml));

            return new JsFiddleCode
            {
                // An overview's Title is "Overview" once its page has been shown (ViewModelFactory.CreateSampleViewModel).
                Title = sample.IsOverview ? sample.Control.Name : sample.Title,
                // jsFiddle's description is plain text; a sample's description can have markup.
                Description = sample.Description != null ? HtmlEntity.DeEntitize(Regex.Replace(sample.Description, "<[^>]+>", "")).Trim() : null,
                Html = WithoutVoidEndTags(ToJsFiddleUrls(html.ToString().Trim())),
                Css = "",
                JavaScript = ToJsFiddleUrls(string.Join("\r\n\r\n", scripts.Select(s => CleanCode(s)).Where(s => s.Length > 0))),
            };
        }

        private static bool IsStyleSheet(HtmlNode link)
        {
            return link.Attributes["rel"] != null && string.Equals(link.Attributes["rel"].Value, "stylesheet", StringComparison.OrdinalIgnoreCase);
        }

        // A script element of JavaScript; other types are templates (text/x-jquery-tmpl, text/template, …).
        private static bool IsJavaScript(HtmlNode script)
        {
            string type = script.Attributes["type"] != null ? script.Attributes["type"].Value.Trim().ToLowerInvariant() : "";
            return type == "" || type == "text/javascript" || type == "application/javascript";
        }

        // The compiled script of a TypeScript sample (src="../../TypeScriptSamples/{control}/typescript.js"), or null.
        private string CompiledTypeScript(HtmlNode script)
        {
            string src = script.Attributes["src"] != null ? script.Attributes["src"].Value : null;
            Match match = src != null ? Regex.Match(src, @"TypeScriptSamples/(?<name>[\w-]+)/typescript\.js$") : Match.Empty;
            if (!match.Success)
                return null;
            string compiled = GetFileContents(string.Format("{0}/{1}/typescript.js", FileSystem.JsDirectory, match.Groups["name"].Value));
            return compiled != null ? ReplaceLocalizedStrings(compiled) : null;
        }

        // Absolute URLs for a fiddle: data files through the js-data route, the site's files from the public site of the
        // page's language, jQuery and the product from the CDN, except the product files the CDN does not have. A fiddle
        // is a public page, so it uses the public URLs whichever instance made it: a local or staging site is not
        // reachable from jsFiddle, and the request's URL could have the wrong scheme behind a proxy. The data files'
        // own paths (images) come as absolute URLs too (urls=absolute), as the fiddle runs on jsFiddle's host.
        private string ToJsFiddleUrls(string code)
        {
            if (string.IsNullOrEmpty(code))
                return code;
            string baseUrl = PathHelper.PublicSiteBaseUrl(Sample.Control.Culture);
            code = Regex.Replace(code, string.Format(@"\.\./\.\./{0}/(?<file>[\w.-]+)\.js", Regex.Escape(FileSystem.DataFileDirectoryName)),
                match => string.Format("{0}{1}/{2}?urls=absolute", baseUrl, Config.DataFileRoutePath, match.Groups["file"].Value), RegexOptions.IgnoreCase);
            code = code.Replace("../../igniteui/js/extensions/", baseUrl + "igniteui/js/extensions/")
                .Replace("../../igniteui/dockmanager/", baseUrl + "igniteui/dockmanager/");
            if ((this.Sample.ControlPathResolved == "map" || this.Sample.ControlPathResolved == "popover") && !string.IsNullOrEmpty(this.Config.BingMapsKey))
                code = ReplaceMapHelperUrl(code);
            code = CodeFormatter.ReplaceDependenciessWithCdn(code, baseUrl);
            // A sample runs at /{control}/{sample}, so "../images/…" is the site's /images/… too.
            return Regex.Replace(code, @"(?<=[""'(])\.\./(?=\w)", baseUrl);
        }

        // HtmlAgilityPack writes elements that have no content, such as links, with an end tag (see FixHtmlDocument).
        private static string WithoutVoidEndTags(string html)
        {
            return Regex.Replace(html, @"></(link|input|img|br|hr|meta|source|col|area|param|wbr)>", " />", RegexOptions.IgnoreCase);
        }

		#endregion

		#region FixHtmlDocument, RestoreHtmlDocument
		/* VS: move fix of HtmlNode flags in shared function */
		private static bool _nodeFlagsChecked = false;
		private static bool _nodeHasOption = false;
		private static bool _nodeHasInput = false;
		private static bool _nodeHasLink = false;
		private static bool _nodeHasImg = false;
		private static bool _nodeLastOption = false;
		private static bool _nodeLastInput = false;
		private static bool _nodeLastLink = false;
		private static bool _nodeLastImg = false;
        private bool _isFile = false;
        private byte[] _file = null;
        private NameValueCollection _fileResponseHeaders;
		internal static void FixHtmlDocument()
		{
			// check default values of flag-nodes only once
			if (!_nodeFlagsChecked)
			{
				_nodeFlagsChecked = true;
				_nodeHasOption = HtmlNode.ElementsFlags.ContainsKey("option") && HtmlNode.ElementsFlags["option"] == HtmlElementFlag.Empty;
				_nodeHasInput = HtmlNode.ElementsFlags.ContainsKey("input") && HtmlNode.ElementsFlags["input"] == HtmlElementFlag.Empty;
				_nodeHasLink = HtmlNode.ElementsFlags.ContainsKey("link") && HtmlNode.ElementsFlags["link"] == HtmlElementFlag.Empty;
				_nodeHasImg = HtmlNode.ElementsFlags.ContainsKey("img") && HtmlNode.ElementsFlags["img"] == HtmlElementFlag.Empty;
			}
			if (_nodeHasOption && !_nodeLastOption)
			{
				HtmlNode.ElementsFlags.Remove("option");
				_nodeLastOption = true;
			}
			if (_nodeHasInput && !_nodeLastInput)
			{
				HtmlNode.ElementsFlags.Remove("input");
				_nodeLastInput = true;
			}
			if (_nodeHasLink && !_nodeLastLink)
			{
				HtmlNode.ElementsFlags.Remove("link");
				_nodeLastLink = true;
			}
			if (_nodeHasImg && !_nodeLastImg)
			{
				HtmlNode.ElementsFlags.Remove("img");
				_nodeLastImg = true;
			}
		}
		internal static void RestoreHtmlDocument()
		{
			if (_nodeLastOption)
				HtmlNode.ElementsFlags.Add("option", HtmlElementFlag.Empty);
			if (_nodeLastInput)
				HtmlNode.ElementsFlags.Add("input", HtmlElementFlag.Empty);
			if (_nodeLastLink)
				HtmlNode.ElementsFlags.Add("link", HtmlElementFlag.Empty);
			if (_nodeLastImg)
				HtmlNode.ElementsFlags.Add("img", HtmlElementFlag.Empty);
			_nodeLastOption = _nodeLastInput = _nodeLastLink = _nodeLastImg = false;

		}
		#endregion
    }
}