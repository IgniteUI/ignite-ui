using Infragistics.IgniteUI.SamplesBrowser.Indexer.Helpers;
using Infragistics.IgniteUI.SamplesBrowser.Indexer.Models;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories;
using Newtonsoft.Json;
using System.Collections.Generic;
using System.Configuration;
using System.IO;
using System.Linq;
using System.Xml.Linq;
using System.Text;
using System.Text.RegularExpressions;
using System;

namespace Infragistics.IgniteUI.SamplesBrowser.Indexer
{
    /// <summary>
    /// Generates JSON index files of all feature (+overviews) and application samples.
    /// Usage: SamplesBrowserIndexer.exe [lang=en|ja] [out="output path"] [samples="samples project path"] [tags="tags xml path"]
    /// </summary>
    class Program
    {
        private static Config config = new Config();
        private static ResourceStringsHelper resources;
        private static List<SolrUpdateItem> items;
        private static CustomerGuidanceRepository cgRepo;
        static Dictionary<string, string> missing = new Dictionary<string, string>();

        static void Main(string[] args)
        {
            List<string> cultures = new List<string>();

            foreach (var item in args)
            {
                string[] splits = item.Split('=');
                switch (splits[0])
                {
                    case "lang":
                        cultures.Add(splits[1]);
                        break;
                    case "out":
                        ConfigurationManager.AppSettings["OutputPath"] = splits[1].Trim('"');
                        break;
                    case "samples":
                        ConfigurationManager.AppSettings["SamplesBrowserPath"] = splits[1].Trim('"');
                        break;
                    case "tags":
                        ConfigurationManager.AppSettings["TagsPath"] = splits[1].Trim('"');
                        break;
                    default:
                        break;
                }
            }

            //default: run both cultures
            if (cultures.Count == 0)
            {
                cultures = new List<string> { "en", "ja" };
            }

            foreach (var culture in cultures)
            {
                cgRepo = new CustomerGuidanceRepository(culture);
                GenerateIndexFile(culture);
            }
        }


        /// <summary>
        /// Generates a list of index items from feature and application samples and saves the serialized JSON file in the output directory.
        /// </summary>
        /// <param name="culture">Culture to use for settings and reading sample content.</param>
        private static void GenerateIndexFile(string culture)
        {
            //Encode UTF8 w/o BOM, Solr won't accept it
            UTF8Encoding encoding = new UTF8Encoding(false);
            items = new List<SolrUpdateItem>();
            resources = new ResourceStringsHelper(config, culture);
            FileSystemHelper fs = new FileSystemHelper(resources);
            TableOfContentsRepository tocRepo = new TableOfContentsRepository(resources, fs);
            MasterTableOfContents masterToC = tocRepo.GetMasterTableOfContents();

            ControlRepository controls = new ControlRepository(resources.Culture, fs);
            SampleRepository samples = new SampleRepository(resources.Culture, fs);
            masterToC.Generate(controls, samples);

            ExtractTocItems(masterToC, samples);
            ExtractAppSamples(fs, controls, samples);

            File.WriteAllText(resources.OutputPath + "\\index-" + resources.Culture.ToLowerInvariant() + ".json", JsonConvert.SerializeObject(items), encoding);
            if (missing.Count > 0)
            {
                File.WriteAllText(resources.OutputPath + "\\missing-" + resources.Culture.ToLowerInvariant() + ".json", JsonConvert.SerializeObject(missing), encoding);
            }
        }

        /// <summary>
        /// Recurses the table of contents tree creating SolrUpdateItem for each sample and control overview.
        /// </summary>
        private static void ExtractTocItems(ITableOfContentsParent tocParent, SampleRepository samples)
        {
            if (tocParent.TableOfContents != null && tocParent.TableOfContents.Count() > 0)
            {
                foreach (ITableOfContentsEntity tocEntity in tocParent.TableOfContents)
                {
                    if (tocEntity is ITableOfContentsParent)
                    {
                        ExtractTocItems(tocEntity as ITableOfContentsParent, samples);
                    }
                    if (tocEntity is Sample)
                    {
                        Sample sample = tocEntity as Sample;
                        AddFeatureSample(sample);
                    }
                    if (tocEntity is Control)
                    {
                        Sample sample = samples.GetSample("overview", tocEntity as Control);
                        sample.Description = sample.Control.Description + sample.Description;
                        AddFeatureSample(sample);
                    }
                }
            }
        }

        private static void AddFeatureSample(Sample sample)
        {
            var controlNames = sample.Control.PageKeywords.Split(',');
            IEnumerable<GuidanceControl> controls;
            
            controls = cgRepo.Controls.Where(x => (x.IsActive ?? false) && (x.RouteName == sample.Control.PathID));

            controls = controls.Concat(cgRepo.Controls.Where(x => (x.IsActive ?? false) && controlNames.Contains(x.ControlName)));
            string title;
            if (sample.IsOverview)
            {
                title = string.Format(resources.ComponentTitleFormat, resources.ProductTitle, sample.Control.Name);
            }
            else
            {
                title = string.Format(resources.SampleTitleFormat, resources.ProductTitle, sample.Title, sample.Control.Name);
            }
            items.Add(new SolrUpdateItem
            {
                Source = resources.SolrSource,
                Category = resources.SolrCategory,
                Platform = resources.Platform,
                Product = resources.Product,
                ID = "16:sample" + sample.Url.Replace("~/", "-").Replace("/", "-"),
                Title = SanitizeContent(title),
				Content = SanitizeContent(sample.ShortDescription + " " + sample.Description),
                Url = sample.Url.Replace("~/", config.ApplicationSampleUrlRoot),
                Controls = controls.Select(x => x.ControlName).Distinct(),
                ControlsFriendly = controls.Select(x => x.FriendlyName).Distinct(),
                ControlsGroup = controls.Select(x => x.GroupName).Distinct(),
                Keywords = sample.PageKeywords != null ? ExtractTags(sample) : new string[0]
            });
        }

        private static IEnumerable<string> ExtractTags(Sample sample)
        {
            if (resources.Culture == "JA")
            {
                XDocument xDoc = XDocument.Load(ConfigurationManager.AppSettings["TagsPath"]);
                Dictionary<string, string> tags = new Dictionary<string,string>();
                foreach (var t in xDoc.Element("Tags").Elements("Tag").ToArray()){
                    tags.Add(
                        t.Element("EN_NAME").Value.ToLower(),
                        t.Element("JP_NAME").Value);
                }
                string[] keywords = sample.PageKeywords.Split(new char[] { ','} , StringSplitOptions.RemoveEmptyEntries);
                List<string> localized = new List<string>();
                foreach (var key in keywords)
                {
                    if (tags.Keys.Contains(key.ToLower()))
                    {
                        localized.Add(tags[key.ToLower()]);
                    }
                    else
                    {
                        if (!missing.Keys.Contains(key))
                        {
                            missing.Add(key, key);
                        }
                    }
                }
                return localized;
            }
            return sample.PageKeywords.Split(new char[] { ',' }, StringSplitOptions.RemoveEmptyEntries);
        }

        /// <summary>
        /// Loads and reads application samples and adds a SolrUpdateItem for each.
        /// </summary>
        private static void ExtractAppSamples(FileSystemHelper fs, ControlRepository ctrlRepo, SampleRepository samples)
        {
            ApplicationSampleRepository appSampleRepository = new ApplicationSampleRepository(resources.Culture, fs);
            IEnumerable<ApplicationSample> appSamples = appSampleRepository.GetApplicationSamples();

            foreach (var appSample in appSamples)
            {
                appSample.LoadControlsAndSamples(ctrlRepo, samples);
                List<GuidanceControl> controls = new List<GuidanceControl>();
                appSample.Controls.ToList().ForEach(x => controls.AddRange(cgRepo.Controls.Where(y => (y.IsActive ?? false) && y.RouteName == x.PathID)));

                items.Add(new SolrUpdateItem
                {
                    Source = resources.SolrSource,
                    Category = resources.SolrAppCategory,
                    Platform = resources.Platform,
                    Product = resources.Product,
                    ID = "16:appsample" + appSample.Url.Replace(config.ApplicationSampleUrlRoot, "-").Replace("/", "-"),
                    Title = SanitizeContent(appSample.Name),
                    Content = SanitizeContent(appSample.Description),
                    Url = appSample.Url.Replace("~", resources.AppSampleUrlRoot),
                    Controls = controls.Select(x => x.ControlName).Distinct(),
                    ControlsFriendly = controls.Select(x => x.FriendlyName).Distinct(),
                    ControlsGroup = controls.Select(x => x.GroupName).Distinct(),
                    Keywords = new string[0]
                });
            }
        }

        /// <summary>
        /// Removes all html tags, quotes, new lines and extra spaces from a string.
        /// </summary>
        private static string SanitizeContent(string original)
        {
            original = original.Replace("'", "").Replace("\"", "");
            //original = original.Replace("%", ""); // this seems to trip up Solr's JSON parser
            original = Regex.Replace(original, "<[^>]*>", "");
            original = Regex.Replace(original, @"\r\n?|\n", " "); // remove line breaks
            original = Regex.Replace(original, @"\s+", " "); // remove extra spaces
            return original.Trim();
        }
    }
}
