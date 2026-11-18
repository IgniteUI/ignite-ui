using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Util
{
    public class FileSystemBase: IFileSystem
    {
        public readonly string ComponentFileName = "component.xml";
        public string ProductSourcePath { get { return "igniteui"; } }
        public IConfig Config { get; private set; }
        public string DataFileDirectoryName { get { return "data-files"; } }
        public virtual string AppDataDirectory { get { return MapPath("~/App_Data/"); } }
        public string IndexMetadataFile { get { return MetadataDirectory + "index.xml"; } }
        public string AppSamplesMetadataFile { get { return MetadataDirectory + "application-samples.xml"; } }
		public string MovedLinksMetadataFile { get { return MetadataDirectory + "moved-links.xml"; } }
        public string JsMetadataFile { get { return MetadataDirectory + "js.xml"; } }
        public string ModelsMetadataFile { get { return MetadataDirectory + "models.xml"; } }
        public string MetadataDirectory { get { return AppDataDirectory + "metadata/"; } }
        public string HTMLSourceDirectory { get { return MapPath("~/HtmlSamples"); } }
        public string TypeScriptDirectory { get { return MapPath("~/TypeScriptSamples"); } }
        public string AngularDirectory { get { return MapPath("~/AngularSamples"); } }
        public string ReactDirectory { get { return MapPath("~/ReactSamples"); } }
        public string ViewsDirectory { get { return MapPath("~/Views"); } }
        public string ControllersDirectory { get { return MapPath("~/Controllers"); } }
        public string ModelsDirectory { get { return MapPath("~/Models"); } }
        public string JsDirectory { get { return MapPath("~/js"); } }
		public string ResourcesDir { get { return MapPath("~/common"); } }
        public string CssDirectory { get { return MapPath("~/css"); } }
        public string ImagesDirectory { get { return MapPath("~/images"); } }
        public string IgniteUIDirectory { get { return MapPath("~/igniteui"); } }
        public string DataDirectory { get { return MapPath(string.Format("~/{0}", DataFileDirectoryName)); } }
        public string ProductMobileSourcePath { get { return string.Format("{0}/mobile", ProductSourcePath); } }

        public virtual string SampleMetadataPath(string samplePath, string componentPath)
        {
            return MetadataDirectory + componentPath + "/" + samplePath + ".xml";
        }

        public virtual string ComponentMetadataPath(string componentPath)
        {
            return MetadataDirectory + componentPath + "/" + ComponentFileName;
        }

        public virtual string HtmlSourcePath(string samplePath, string componentPath)
        {
            return string.Format("{0}/{1}/{2}.html", HTMLSourceDirectory, componentPath, samplePath);
        }

        public virtual string TypeScriptSourcePath(string samplePath, string componentPath)
        {
            return string.Format("{0}/{1}/{2}.ts", TypeScriptDirectory, componentPath, samplePath);
        }

        public virtual string AngularSourcePath(string samplePath, string componentPath)
        {
            return string.Format("{0}/{1}/{2}.html", AngularDirectory, componentPath, samplePath);
        }

        public virtual string AngularModuleSourcePath(string samplePath, string componentPath)
        {
            return string.Format("{0}/{1}/{2}.ts.html", AngularDirectory, componentPath, samplePath);
        }

        public virtual string ReactSourcePath(string samplePath, string componentPath)
        {
            return string.Format("{0}/{1}/{2}.html", ReactDirectory, componentPath, samplePath);
        }

        public string GetGettingStartedHelpXml(string filePath)
        {
            return MapPath("~/App_Data/metadata/" + filePath + ".xml");
        }

        public string DataFileSourcePath(string fileName, string culture)
        {
            string dataFileDir = DataFileDirectoryName;
            string defaultCulDataFileDir = dataFileDir;
            //replace remaining data file references with culture-specific file
            if (culture != Config.DefaultCulture)
            {
                dataFileDir = string.Format("{0}-{1}", dataFileDir, culture);
            }
            /* OK 10/22/2013 155324 - if we can't find the data file for the culture we should default to the default culture datafile */
            string filePath = MapPath(string.Format("~/{0}/{1}", dataFileDir, fileName));
            if (System.IO.File.Exists(filePath))
                return filePath;
            else
                return MapPath(string.Format("~/{0}/{1}", defaultCulDataFileDir, fileName));
        }

        public string[] CombinedJsFiles
        {
            get 
            {
                string dir = this.JsDirectory;
                string[] scripts = {
                    Path.Combine(dir, "modernizr.min.js"),
                    Path.Combine(dir, "jquery.min.js"),
                    Path.Combine(dir, "jquery-ui.min.js"),
                    Path.Combine(dir, "prettify.js"),
                    Path.Combine(dir, "apiviewer.js"),
                    Path.Combine(dir, "sb.js"),
                    Path.Combine(dir, "qr", "qrcode.js"),
                    Path.Combine(dir, "qr", "jquery.qrcode.js"),
                    Path.Combine(dir, "jquery.history.js"),
                };

                return scripts;
            }
        }

        public string[] CombinedCssFiles
        {
            get
            {
                string dir = this.CssDirectory;
                string[] cssFiles = {
                    Path.Combine(dir, "prettify.css"),
                    Path.Combine(dir, "apiviewer.css"),
                    Path.Combine(dir, "sb-responsive.css"),
                    Path.Combine(dir, "sb-sample.css"),
                };

                return cssFiles;
            }
        }



        protected virtual string MapPath(string relativePath)
        {
            // Server.MapPath("~/x") equivalent: resolve against the content root, with '/' separators so that
            // the paths work on every OS (Windows accepts them as well).
            string path = (relativePath ?? "").TrimStart('~').Replace('\\', '/').TrimStart('/');
            return Path.Combine(Config.ContentRootPath, path).Replace('\\', '/');
        }

        protected FileSystemBase(IConfig config)
        {
            Config = config;
        }
    }
}
