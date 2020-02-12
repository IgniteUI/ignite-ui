using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;

namespace IgniteUI.SamplesBrowser.BuildHelper.Engines
{
    class DemoCopyingEngine : DefaultEngine
    {
        private string SourceAppRootPath;
        private string DestZipRootPath;
        private string SourceMetadataPath { get { return this.SourceAppRootPath + BuildHelperConfig.MetaDataPath; } }
        private string DestZipDemoPath { get { return this.DestZipRootPath + BuildHelperConfig.DemosPath; } }
        private string SourceHtmlFilePath { get { return this.SourceAppRootPath + BuildHelperConfig.HtmlSamplePath; } }
        private string SourceTemplatePath { get; set; }

        #region Overrides

        protected override bool ValidateArguments()
        {
            if (string.IsNullOrEmpty(this.Arguments[1])
                && string.IsNullOrEmpty(this.Arguments[2])
                && string.IsNullOrEmpty(this.Arguments[3]))
                return false;

            this.SourceAppRootPath = EnsurePathStructure(this.Arguments[1]);
            this.DestZipRootPath = EnsurePathStructure(this.Arguments[2]);
            this.SourceTemplatePath = EnsurePathStructure(this.Arguments[3]);

            if (this.Arguments.Count() > 4)
            {
                this.Culture = this.Arguments[4].ToUpper();
                if (this.Culture.ToCharArray().Count() > 2)
                {
                    this.ErrorMessage = "This utility expects a two character culture code. Please check your input parameters";
                    return false;
                }
            }

            return Directory.Exists(this.SourceAppRootPath)
                && Directory.Exists(this.SourceMetadataPath)
                && Directory.Exists(this.SourceTemplatePath);
        }

        protected override void Process()
        {
            Console.WriteLine("\n----------------------------------------------------------------------------\nCopying Demos");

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
                sampleTitle = "";

            if (!Directory.Exists(this.DestZipDemoPath))
                Directory.CreateDirectory(this.DestZipDemoPath);

            foreach (var folder in metadataFolders)
            {
                files = Directory.EnumerateFiles(folder);
                sampleList.Clear();

                componentDirName = folder.Replace(this.SourceMetadataPath, "");
                componentSourceDirPath = string.Format("{0}{1}\\", this.SourceHtmlFilePath, componentDirName);
                componentDestDirPath = string.Format("{0}{1}\\", this.DestZipDemoPath, componentDirName);
                componentXmlFile = string.Format("{0}\\{1}", folder, BuildHelperConfig.ComponentXmlName);
                serverRuntime = null;                
                componentMetadata = ComponentMetadata.Create(componentXmlFile, this.Culture);
                var componentKey = string.Format("{0}/{1}", componentDirName, BuildHelperConfig.IndexPage);
                    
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

                    sampleFileName = file.Replace(string.Format("{0}{1}\\", this.SourceMetadataPath, componentDirName), "")
                        .Replace(".xml", "");

                    sampleSource = string.Format("{0}{1}.html", componentSourceDirPath, sampleFileName);
                    sampleFileName = string.Format("{0}.html", sampleFileName);

                    if (!File.Exists(sampleSource))
                    {
                        sampleSource = sampleSource.Replace(".html", ".htm");
                        sampleFileName = sampleFileName.Replace(".html", ".htm");

                        if (!File.Exists(sampleSource))
                        {
                            WriteError(string.Format("{0}(l) does not exist!", sampleSource));
                            continue;
                        }
                    }

                    if (!Directory.Exists(componentDestDirPath))
                        Directory.CreateDirectory(componentDestDirPath);

                    sampleDest = sampleSource.Replace(componentSourceDirPath, componentDestDirPath);

                    if (serverRuntime == XmlSchema.Values.ServerRuntime.File)
                        File.Copy(sampleSource, sampleDest, true);

                    else if (serverRuntime == XmlSchema.Values.ServerRuntime.Hosted ||
                        serverRuntime == XmlSchema.Values.ServerRuntime.Remote ||
                        serverRuntime == XmlSchema.Values.ServerRuntime.HostedRemote)
                    {
                        string message = HtmlTemplates.ServerRuntimeMessage(serverRuntime, this.Culture);

                        if (!string.IsNullOrEmpty(message))
                        {
                            string contents = File.ReadAllText(sampleSource);

                            contents = contents.Replace("</body>", string.Format("{0}</body>", message));

                            File.WriteAllText(sampleDest, contents);
                        }
                    }
                    else
                        continue;

                    var sampleKey = string.Format("{0}", sampleFileName);
                    if (sampleList.ContainsKey(sampleKey))
                    {
                        Log.Error("Cannot add already existing sample with key: '" + sampleKey + "' for component: " + componentKey); 
                    } 

                    sampleList.Add(sampleKey, sampleTitle);

                    WriteSuccess(string.Format("{0} copied!", sampleDest));
                }

                if (sampleList.Count > 0)
                {
                    if (componentList.ContainsKey(componentKey))
                    {
                        Log.Error("Cannot add already existing component with key: '" + componentKey + "'"); 
                    } 

                    componentList.Add(componentKey, componentMetadata.ComponentName);
                    CreateComponentIndex(componentDestDirPath, sampleList, componentMetadata);
                }
            }

            CreateIndex(componentList);
        }

        #endregion

        #region Private Helpers

        

        private void CreateComponentIndex(string componentDestDirPath, Dictionary<string, string> sampleList, ComponentMetadata metadata)
        {
            string componentTemplateFile = string.Format("{0}\\{1}\\{2}", this.SourceTemplatePath, this.Culture, BuildHelperConfig.ComponentIndexPage);
            string destIndexFile = string.Format("{0}\\{1}", componentDestDirPath, BuildHelperConfig.IndexPage);
            string contents = File.ReadAllText(componentTemplateFile);
            string contentToReplace;
            string helpHtmlTemplate;
            string clientApiHtmlTemplate;
            string forumHtmlTemplate;

            contents = ReplaceContents(contents, BuildHelperConfig.ComponentNamePlaceholder, metadata.ComponentName);
            contents = ReplaceContents(contents, BuildHelperConfig.ComponentImageUrlPlaceholder, metadata.IconImage);
            contents = ReplaceContents(contents, BuildHelperConfig.ComponentDescriptionPlaceholder, metadata.Description);

            switch (this.Culture.ToUpper())
            {
                case "JA":
                    helpHtmlTemplate = HtmlTemplates.HelpUrlHtmlFormatJa;
                    clientApiHtmlTemplate = HtmlTemplates.ClientApiUrlHtmlFormatJa;
                    forumHtmlTemplate = HtmlTemplates.ForumUrlHtmlFormatJa;
                    break;
                default:
                    helpHtmlTemplate = HtmlTemplates.HelpUrlHtmlFormat;
                    clientApiHtmlTemplate = HtmlTemplates.ClientApiUrlHtmlFormat;
                    forumHtmlTemplate = HtmlTemplates.ForumUrlHtmlFormat;
                    break;
            }

            // Help Link HTML
            contentToReplace = "";
            if (!string.IsNullOrEmpty(metadata.HelpPageName))
            {
                contentToReplace = string.Format(helpHtmlTemplate, metadata.ComponentName, metadata.HelpPageName);

            }
            contents = ReplaceContents(contents, BuildHelperConfig.ComponentHelpPagePlaceholder, contentToReplace);

            // Forum Link HTML
            contentToReplace = "";
            if (!string.IsNullOrEmpty(metadata.ForumNumber))
            {
                contentToReplace = string.Format(forumHtmlTemplate, metadata.ComponentName, metadata.ForumNumber);
            }
            contents = ReplaceContents(contents, BuildHelperConfig.ComponentForumNumberlPlaceholder, contentToReplace);

            // Client API Link HTML
            contentToReplace = "";
            if (!string.IsNullOrEmpty(metadata.ClientApiUrl))
            {
                if (!metadata.ClientApiUrl.Contains("http://"))
                    contentToReplace = string.Format(BuildHelperConfig.ComponentApiDocUrlFormat, metadata.ClientApiUrl);
                else
                    contentToReplace = metadata.ClientApiUrl;

                contentToReplace = string.Format(clientApiHtmlTemplate,
                    metadata.ComponentName, contentToReplace);
            }
            contents = ReplaceContents(contents, BuildHelperConfig.ComponentApiDocUrlPlaceholder, contentToReplace);

            // Sample List
            int listSize = sampleList.Count;
            int currentListSize = 0;
            StringBuilder sampleHtml = new StringBuilder();

            if (listSize > 5)
            {
                if (listSize % 2 > 0)
                    listSize = listSize / 2 + 1;
                else
                    listSize = listSize / 2;
            }

            sampleHtml.AppendLine("<ul class='contents-list contents-list-half'>");
            foreach (var sample in sampleList)
            {
                sampleHtml.AppendLine(string.Format("<li class='contents-list-sample'><a href='{0}'>{1}</a></li>",
                    sample.Key, sample.Value));
                currentListSize++;

                if (currentListSize == listSize && currentListSize != sampleList.Count)
                {
                    sampleHtml.AppendLine("</ul><ul class='contents-list contents-list-half contents-list-middle'>");
                    currentListSize = 0;
                }
                if (listSize - currentListSize == 1 && sampleList.Last().Key == sample.Key)
                {
                    sampleHtml.AppendLine("<li class='contents-list-sample'>&nbsp;</li>");
                }
            }
            sampleHtml.Append("</ul>");

            contents = ReplaceContents(contents, BuildHelperConfig.ComponentSampleListPlaceholder, sampleHtml.ToString());

            File.WriteAllText(destIndexFile, contents);
        }

        private string ReplaceContents(string contents, string placeholder, string contentsToReplace)
        {
            if (contentsToReplace == null)
                contentsToReplace = "";

            return contents.Replace(placeholder, contentsToReplace);
        }

        private void CreateIndex(Dictionary<string, string> componentList)
        {
            string indexTemplateFile = string.Format("{0}\\{1}\\{2}", this.SourceTemplatePath, this.Culture, BuildHelperConfig.IndexPage);
            string destIndexFile = string.Format("{0}{1}", this.DestZipDemoPath, BuildHelperConfig.IndexPage);

            int listsize = componentList.Count / 4;

            if (componentList.Count % listsize > 0)
                listsize++;

            int currentlistsize = 0;
            int currentCount = 0;

            StringBuilder componentListHtmlBuilder = new StringBuilder();
            componentListHtmlBuilder.AppendLine("<ul class='contents-list contents-list-quarter'>");

            foreach (var component in componentList)
            {
                componentListHtmlBuilder.AppendLine(string.Format("<li class='contents-list-control'><a href='{0}'>{1}</a></li>", component.Key, component.Value));
                currentlistsize++;
                currentCount++;

                if (currentCount == listsize * 2)
                {
                    componentListHtmlBuilder.AppendLine("</ul><ul class='contents-list contents-list-quarter contents-list-middle'>");
                    currentlistsize = 0;
                }

                if (currentlistsize == listsize && currentCount != componentList.Count)
                {
                    componentListHtmlBuilder.AppendLine("</ul><ul class='contents-list contents-list-quarter'>");
                    currentlistsize = 0;
                }
            }
            componentListHtmlBuilder.AppendLine("</ul>");
            string contents = File.ReadAllText(indexTemplateFile);
            contents = contents.Replace(BuildHelperConfig.ComponentListPlaceholder, componentListHtmlBuilder.ToString());
            File.WriteAllText(destIndexFile, contents);
        }

        #endregion

    }
}
