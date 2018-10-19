using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;
using System.Text.RegularExpressions;
using System.Xml;
using System.Xml.Linq;

namespace IgniteUI.SamplesBrowser.BuildHelper.Engines
{
    class LocalizationEngine : DefaultEngine
    {
        private string _sourceAppRootPath;
        private string SourceAppRootPath
        {
            get
            {
                return _sourceAppRootPath;
            }

            set
            {
                this._sourceAppRootPath = value.EndsWith(@"\") ?
                    value : string.Format(@"{0}\", value);
            }
        }
        private string SourceMetadataPath { get { return this.SourceAppRootPath + BuildHelperConfig.MetaDataPath; } }
        private string SourceHtmlFilePath { get { return this.SourceAppRootPath + BuildHelperConfig.HtmlSamplePath; } }
        private string SourceControllersPath { get { return this.SourceAppRootPath + BuildHelperConfig.ControllersPath; } }
        private string SourceViewsPath { get { return this.SourceAppRootPath + BuildHelperConfig.ViewsPath; } }
        private string SourceJsPath { get { return this.SourceAppRootPath + BuildHelperConfig.JsPath; } }
        private string SourceModelsPath { get { return this.SourceAppRootPath + BuildHelperConfig.ModelsPath; } }
        private string JsMetaDataFile { get { return this.SourceAppRootPath + BuildHelperConfig.JsMetadataFile; } }
        private string ModelsMetaDataFile { get { return this.SourceAppRootPath + BuildHelperConfig.ModelsMetadataFile; } }
        private string DestinationDataFilesPath { get { return Path.Combine(this.SourceAppRootPath, BuildHelperConfig.DataFilesPath); } }
        private WebConfigHelper config;

        #region Overrides

        protected override bool ValidateArguments()
        {
            if (this.Arguments.Count() < 2)
            {
                return false;
            };

            if (this.Arguments.Count() > 2)
            {
                this.Culture = this.Arguments[2].ToUpper();
                if (this.Culture.ToCharArray().Count() > 2)
                {
                    this.ErrorMessage = "This utility expects a two character culture code. Please check your input parameters";
                    return false;
                }
            }

            this.SourceAppRootPath = this.Arguments[1];

            if (!Directory.Exists(this.SourceAppRootPath))
            {
                this.ErrorMessage = "The provided source directory does not exist. Please check your input parameters";
                return false;
            }
            else
            {
                if (!Directory.Exists(this.SourceHtmlFilePath) || !Directory.Exists(this.SourceMetadataPath)
                    || !Directory.Exists(this.SourceControllersPath) || !Directory.Exists(this.SourceViewsPath))
                {
                    this.ErrorMessage = "The provided source directory exists. However, there is a problem with the sub-directories as configured in the Config.cs file";
                    return false;
                }
            }

            return true;
        }

        protected override void Process()
        {
            config = new WebConfigHelper(this.SourceAppRootPath);
            Console.WriteLine("Localizing...");

            var metadataFolders = Directory.EnumerateDirectories(this.SourceMetadataPath);
            Dictionary<string, string> localizedStrings;
            string filePath;
            int count;
            string componentPath;
            string[] pathArray;

            foreach (var folder in metadataFolders)
            {
                Console.WriteLine("\n----------------------------------------------------------------------------");
                Console.WriteLine("\nLocalizing folder: {0}", folder);

                pathArray = folder.Split("\\".ToCharArray());

                componentPath = pathArray[pathArray.Length - 1];

                filePath = string.Format("{0}\\{1}", folder, BuildHelperConfig.ComponentXmlName);

                localizedStrings = GetLocalizedStringsFromXml(filePath);

                count = localizedStrings.Count();

                if (count == 0)
                {
                    WriteWarning("No strings to localize");
                    continue;
                }

                Console.WriteLine("Strings to localize: {0}", count);

                LocalizeHtmlFiles(componentPath, localizedStrings);
                LocalizeControllerFile(componentPath, localizedStrings);
                LocalizeViewFiles(componentPath, localizedStrings);
                
            }

            LocalizeSharedFiles(this.SourceJsPath, this.JsMetaDataFile, "JavaScript Files");
            LocalizeSharedFiles(this.SourceModelsPath, this.ModelsMetaDataFile, "Model Files");
            if (this.Culture == "JA")
            {
                config.SetGlobalizationCultures(this.Culture);
                LocalizeDataFiles();
            }
        }

        protected override void PostProcess()
        {
            WriteSuccess("Localization Complete!");
        }

        #endregion

        #region Private Helpers

        private Dictionary<string, string> GetLocalizedStringsFromXml(string filePath)
        {
            Console.WriteLine("\nLocalizing file: {0}", filePath);
            using (XmlParser parser = new XmlParser(filePath))
            {
                if (parser.IsValid)
                {
                    return parser.ParseLocalizedSampleStrings(this.Culture);
                }
            }

            return new Dictionary<string, string>();
        }

        private void LocalizeSharedFiles(string directory, string metadataFile, string message)
        {
            Console.WriteLine("\n----- "+ message +" -----");
            Dictionary<string, string> localizedStrings = GetLocalizedStringsFromXml(metadataFile);
            LocalizeDirectory(directory, localizedStrings);
        }

        private void LocalizeViewFiles(string componentPath, Dictionary<string, string> localizedStrings)
        {
            Console.WriteLine("\n----- View Files -----");
            string viewDir = this.SourceViewsPath + componentPath.Replace("-", "");

            LocalizeDirectory(viewDir, localizedStrings);
            return;
        }

        private void LocalizeControllerFile(string componentPath, Dictionary<string, string> localizedStrings)
        {
            Console.WriteLine("\n------ Controller File -----");
            string controllerFile = string.Format("{0}{1}controller.cs",
                this.SourceControllersPath, componentPath.Replace("-", ""));

            LocalizeFile(controllerFile, localizedStrings);
        }

        private void LocalizeHtmlFiles(string componentPath, Dictionary<string, string> localizedStrings)
        {
            Console.WriteLine("\n----- HTML Files -----");
            string htmlDirPath = this.SourceHtmlFilePath + componentPath;

            LocalizeDirectory(htmlDirPath, localizedStrings);
        }

        private void LocalizeDirectory(string directory, Dictionary<string, string> localizedStrings)
        {
            //see if the directory exists
            if (!Directory.Exists(directory))
            {
                WriteWarning("No directory found: " + directory);
                return;
            }

            //loop through all of the files in the directory
            foreach (var file in Directory.EnumerateFiles(directory))
            {
                LocalizeFile(file, localizedStrings);
            }

            //recursively loop through all of the directories of the parent directory
            foreach (var dir in Directory.EnumerateDirectories(directory))
            {
                LocalizeDirectory(dir, localizedStrings);
            }
        }

        private void LocalizeFile(string file, Dictionary<string, string> localizedStrings)
        {
            if (!File.Exists(file))
            {
                WriteError(string.Format("No file found: {0}!", file));
                return;
            }

            string contents = File.ReadAllText(file);

            int amtFileTokens = 0;
            string token;
            string regexToken;

            foreach (var localizedString in localizedStrings)
            {
                //see if the file contains any tokens
                token = string.Format("$$({0})", localizedString.Key);
                regexToken = string.Format("\\$\\$\\({0}\\)", localizedString.Key);
                amtFileTokens = amtFileTokens + Regex.Matches(contents, regexToken).Count;

                //replace those tokens and save the file
                contents = contents.Replace(token, localizedString.Value);
            }

            Console.WriteLine("{0}, tokens found: {1}", file, amtFileTokens);

            //Save file
            if (amtFileTokens > 0)
            {
                /* OK 10/23/2013 155314 - Grid header text in Japanese is corrupted in MVC helper sample */
                File.WriteAllText(file, contents, Encoding.UTF8);
            }
        }

        /// <summary>
        /// Copies the data files from the source culture folder to the default data files folder.
        /// Does a shallow copy.
        /// </summary>
        private void LocalizeDataFiles()
        {
            string sourceDataFilesPath = DestinationDataFilesPath + "-" + this.Culture.ToLower();
            string fileName = "";
            string destFile = "";

            if (Directory.Exists(sourceDataFilesPath))
            {
                var sourceFiles = Directory.EnumerateFiles(sourceDataFilesPath);

                // Copy the files and overwrite destination files if they already exist. 
                foreach (string file in sourceFiles)
                {
                    // Use static Path methods to extract only the file name from the path.
                    fileName = Path.GetFileName(file);
                    destFile = Path.Combine(this.DestinationDataFilesPath, fileName);
                    System.IO.File.Copy(file, destFile, true);
                }

                Console.WriteLine("Successfully overwrote the data files from [{0}] to [{1}].", sourceDataFilesPath, this.DestinationDataFilesPath);
            }
            else {
                WriteWarning("No source data-files folder found: " + sourceDataFilesPath + "for culture " + this.Culture);
                return;
            }

            return;
        }

        #endregion
    }
}
