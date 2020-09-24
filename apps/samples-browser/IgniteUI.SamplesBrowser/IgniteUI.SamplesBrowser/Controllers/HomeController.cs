using IgniteUI.SamplesBrowser.Application.Model;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories;
using Infragistics.IgniteUI.SamplesBrowser.Shared.ViewModels;
using System.Collections.Generic;
using System.Web.Mvc;
using System.Runtime.Caching;
using System.Web;
using System;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Util;
using System.IO;
using System.Linq;
using System.Configuration;
using IgniteUI.SamplesBrowser.Application;

namespace IgniteUI.SamplesBrowser.Controllers
{
    public class HomeController : Controller
    {
        public ResourceStrings Resources;
        public Config Config;
        public FileSystemHelper FileSystem;
        public AppUrlHelper PathHelper;
        public TableOfContentsRepository TableOfContentsRepository;
		public MovedLinksRepository MovedLinksRepository;
        public ApplicationSampleRepository ApplicationSamplesRepository;
        public SampleRepository SampleRepository;
        public ControlRepository ControlRepository;
        public HelpContentRepository HelpContentRepository;
        public SampleSourceCodeRepository SampleSourceCodeRepository;
        public LocalizedSampleStringRepository LocalizedSampleStringRepository;

		public ActionResult Index()
		{
			string startPageUrl = ConfigurationManager.AppSettings["StartPageUrl"];
			if (startPageUrl == "")
			{
				//if no start page is defined load the first sample
				ControlGroup group = (ControlGroup)this.TableOfContentsRepository.GetMasterTableOfContents().TableOfContents.OfType<TableOfContentsGroup>().First().TableOfContents.First();
				return RedirectToAction("Sample", new { samplePath = "overview", controlPath = group.ControlPathIDs.First() });
			}
			else {
				return Redirect(ConfigurationManager.AppSettings["StartPageUrl"]);
			}
        }

		public ActionResult ApplicationSamples()
		{
			string redirectMainUrl = ConfigurationManager.AppSettings["NavigationAssetsPath"];
			return Redirect(redirectMainUrl + "/resources/sample-applications#ignite-ui");
		}

        public ActionResult GetTypeScriptFile(string name)
        {
            string sourcePath = string.Format("{0}/{1}/{2}.js", FileSystem.JsDirectory, name, "typescript");
            Control control = this.ControlRepository.GetControl(name);
            Sample sample = this.SampleRepository.GetSample("typescript", control);
            string file = SampleSourceCodeRepository.GetTypeScript(sourcePath, sample, new SourceCodeParsingOptions()); 
            return Content(file, "application/x-javascript");
        }

		public ActionResult GettingStarted(string filePath)
        {
			return Redirect("https://www.igniteui.com/help/getting-started");
			//GettingStartedViewModel model = ViewModelFactory.CreateGettingStartedViewModel(this.PathHelper, this.TableOfContentsRepository, this.HelpContentRepository,
			//	this.ControlRepository, this.SampleRepository, filePath, MemoryCache.Default);
			//return View("GettingStarted", model);
        }

        //[RequireHttpsForProduction]
        public ActionResult Sample(string samplePath, string controlPath)
        {
            Control control = this.ControlRepository.GetControl(controlPath);
            if (control == null)
                throw new HttpException(404, "");     

            Sample sample = ViewModelFactory.GetSampleFromTOC(this.TableOfContentsRepository, samplePath, control.PathID, MemoryCache.Default);

            if (sample == null)
                try
                {
                    sample = this.SampleRepository.GetSample(samplePath, control);
					if(sample == null){
						//check if the link is moved and if it is then redirect to the new url
						var movedLink = this.MovedLinksRepository.GetLinks().Where(x=> x.OldUrl == controlPath+ "/" + samplePath).FirstOrDefault();
						if (movedLink != null && !movedLink.IsHelpLink)
						{
							return RedirectToAction("Sample", new { samplePath = movedLink.NewUrl.Split('/')[1], controlPath = movedLink.NewUrl.Split('/')[0] });
						}
						else if (movedLink != null && movedLink.IsHelpLink)
						{
							return Redirect(movedLink.NewUrl);
						}
					}
                }
                catch (Exception e)
                {
                    throw new HttpException(500, "", e);
                }
			if (sample == null)
			{
				sample = this.SampleRepository.GetSample("overview", control);
				if (sample != null)
				{
					return RedirectToAction("Sample", new { samplePath = "overview", controlPath = controlPath });
				}
				else {
					throw new HttpException(404, "");
				}
			}


            /* We don't think this is needed anymore and it is interfearing with the custom error pages.
            if (sample == null)
                return this.RedirectToRoute("aspnet", new { controller = controlPath, action = samplePath });
            */
            SampleViewModel model;
            try
            {
                model = ViewModelFactory.CreateSampleViewModel(this.PathHelper, this.TableOfContentsRepository, this.ControlRepository, this.SampleRepository, sample, this.SampleSourceCodeRepository, MemoryCache.Default, new SourceCodeParsingOptions(), this.ApplicationSamplesRepository);
            }
            catch (Exception e)
            {
                throw new HttpException(500, "", e);
            }
            
            SampleCode code = model.Sample.Code;
            if (code.IsFile)
            {
                var responseHeaders = code.FileResponseHeaders;
                var headerKeys = responseHeaders.Keys;
                foreach (string key in headerKeys)
                    this.Response.AddHeader(key, responseHeaders[key]);

                return File(code.File, "application/octect-stream");
            }
            var request = Config.GetHttpContext().Request;
            if (request.QueryString["mobileview"] != null && sample.Control.IsJQueryMobile)
                return View("MobileSample", model);

            return View(model);
        }

        public ActionResult Control(string controlPath)
        {
            Control control = this.ControlRepository.GetControl(controlPath);
            if (control == null)
                throw new HttpException(404, "");
            return RedirectToAction("Sample", new { controlPath = controlPath, samplePath="overview" });
        }

        public JavaScriptResult Data(string fileName)
        {
            string fullName = string.Format("{0}.js", fileName);
            string file = FileSystem.DataFileSourcePath(fullName, Resources.Culture);
            JavaScriptSourceBuilder jsBuilder = new JavaScriptSourceBuilder(this.Config, PathHelper);
            return JavaScript(jsBuilder.ReplaceResourceUrls(file));
        }

        public JavaScriptResult Js(string fileName)
        {
            string fullName = string.Format("{0}.js", fileName);
            string file = string.Format("{0}/{1}", FileSystem.JsDirectory, fullName);
            string culture = this.Resources.Culture;
            IDictionary<string, string> localizedStrings = this.LocalizedSampleStringRepository.GetLocalizedSampleStrings(this.FileSystem.JsMetadataFile);
            JavaScriptSourceBuilder jsBuilder = new JavaScriptSourceBuilder(this.Config, PathHelper);

            return JavaScript(jsBuilder.ProcessJavaScriptFile(file, localizedStrings));
        }

        /// <summary>
        /// Combines resources for requests to /js/all.js.
        /// </summary>
        /// <returns>Returns combined JavaScript for all.js.</returns>
        public JavaScriptResult AllJs()
        {
            string cacheKey = "alljs";
            MemoryCache cache = MemoryCache.Default;
            ResourceCombiner combiner = new ResourceCombiner(this.Config);
            
            string allScripts = combiner.GetCachedOuput(cacheKey, cache);

            if (string.IsNullOrEmpty(allScripts))
            {
                allScripts = combiner.GenerateCombinedResource(this.FileSystem.CombinedJsFiles, MemoryCache.Default, cacheKey);
            }

            return JavaScript(allScripts);
        }

        /// <summary>
        /// Combines resources for requests to /css/all.css.
        /// </summary>
        /// <returns>Returns combined test/css response for all.css.</returns>
        public ContentResult AllCss()
        {
            string cacheKey = "allcss";
            MemoryCache cache = MemoryCache.Default;
            ResourceCombiner combiner = new ResourceCombiner(this.Config);

            string allCss = combiner.GetCachedOuput(cacheKey, cache);

            if (string.IsNullOrEmpty(allCss))
            {
                allCss = combiner.GenerateCombinedResource(this.FileSystem.CombinedCssFiles, MemoryCache.Default, cacheKey);
            }

            return Content(allCss, "text/css");
        }

		[ActionName("secondary-nav")]
		[OutputCache(Duration=3600, VaryByParam="selected")]
		public ActionResult SecondaryNavigation(string selected = "")
		{
			ViewBag.SamplesBrowserRoot = Config.SamplesBrowserRoot ?? Request.Url.GetLeftPart(UriPartial.Authority) + Url.Content("~");
			ViewBag.HelpDocUrl = Config.HelpDocUrl;
			ViewBag.MainApiUrl = Config.MainApiUrl;
			return PartialView("_HeaderSecondary", selected);
		}

        public HomeController()
        {
            this.Config = new Config();
            this.Resources = new ResourceStrings(Config);
            this.FileSystem = new FileSystemHelper(Config);
            this.PathHelper = new AppUrlHelper(FileSystem, Resources);
            this.InitializeTableOfContentsRepository();
            this.ApplicationSamplesRepository = new ApplicationSampleRepository(Resources.Culture, this.FileSystem);
            this.SampleRepository = new SampleRepository(Resources.Culture, this.FileSystem);
			this.MovedLinksRepository = new MovedLinksRepository(Resources.Culture, this.FileSystem);
            this.ControlRepository = new ControlRepository(Resources.Culture, this.FileSystem);
            this.SampleSourceCodeRepository = new SampleSourceCodeRepository(this.PathHelper);
            this.InitializeHelpContentRepository();
            this.LocalizedSampleStringRepository = new LocalizedSampleStringRepository(this.Resources.Culture);
        }

        protected virtual void InitializeTableOfContentsRepository()
        {
            this.TableOfContentsRepository = new TableOfContentsRepository(this.Resources, this.FileSystem);
        }

        protected virtual void InitializeHelpContentRepository()
        {
            this.HelpContentRepository = new HelpContentRepository(this.PathHelper, this.ControlRepository, this.SampleRepository, this.SampleSourceCodeRepository, this.TableOfContentsRepository, MemoryCache.Default, this.ApplicationSamplesRepository);            
        }

        // For testing purposes
        public HomeController(ResourceStrings resources, Config config, FileSystemHelper fileSystem, AppUrlHelper urlHelper,
            TableOfContentsRepository tocRepository, ApplicationSampleRepository appSampleRepository, SampleRepository sampleRepository,
            ControlRepository controlRepository, HelpContentRepository helpContentRepository, SampleSourceCodeRepository sampleSourceRepository)
        {
            this.Resources = resources;
            this.Config = config;
            this.FileSystem = fileSystem;
            this.PathHelper = urlHelper;
            this.TableOfContentsRepository = tocRepository;
            this.ApplicationSamplesRepository = appSampleRepository;
            this.SampleRepository = sampleRepository;
            this.ControlRepository = controlRepository;
            this.HelpContentRepository = helpContentRepository;
            this.SampleSourceCodeRepository = sampleSourceRepository;
        }
    }
}
