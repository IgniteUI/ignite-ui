using IgniteUI.SamplesBrowser.Application.Model;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Util;
using Infragistics.IgniteUI.SamplesBrowser.Shared.ViewModels;
using System.Collections.Generic;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Runtime.Caching;
using System;
using System.IO;
using System.Linq;
using System.Threading.Tasks;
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
        public SampleSourceCodeRepository SampleSourceCodeRepository;
        public LocalizedSampleStringRepository LocalizedSampleStringRepository;

		public ActionResult Index()
		{
			string startPageUrl = Config.StartPageUrl;
			if (string.IsNullOrEmpty(startPageUrl))
			{
				//if no start page is defined load the first sample
				ControlGroup group = (ControlGroup)this.TableOfContentsRepository.GetMasterTableOfContents().TableOfContents.OfType<TableOfContentsGroup>().First().TableOfContents.First();
				return RedirectToAction("Sample", new { samplePath = "overview", controlPath = group.ControlPathIDs.First() });
			}
			else {
				return Redirect(startPageUrl);
			}
        }

		public ActionResult ApplicationSamples()
		{
			string redirectMainUrl = Config.NavigationAssetsPath;
			return Redirect(redirectMainUrl + "/resources/sample-applications#ignite-ui");
		}

        public ActionResult GetTypeScriptFile(string name)
        {
            name = FileNameOf(name);
            Control control = name != null ? this.ControlRepository.GetControl(name) : null;
            Sample sample = control != null ? this.SampleRepository.GetSample("typescript", control) : null;
            if (sample == null)
                return NotFound();
            string sourcePath = string.Format("{0}/{1}/{2}.js", FileSystem.JsDirectory, name, "typescript");
            string file = SampleSourceCodeRepository.GetTypeScript(sourcePath, sample, new SourceCodeParsingOptions());
            if (file == null)
                return NotFound();
            return Content(file, "application/x-javascript");
        }

        /// <summary>
        /// A file or folder name taken from the URL, or null if it is anything else. A route segment holds no '/', but
        /// "..%5C" gives "..\", which reached any .js file outside the folder: Windows treats '\' as a separator, and
        /// MapPath turns it into '/' on every OS. So both separators are refused explicitly, not through Path, whose
        /// notion of a separator depends on the OS.
        /// </summary>
        private static string FileNameOf(string urlValue)
        {
            return string.IsNullOrEmpty(urlValue) || urlValue.IndexOfAny(new[] { '/', '\\' }) >= 0
                || urlValue == "." || urlValue == ".." ? null : urlValue;
        }

		public ActionResult GettingStarted(string filePath)
        {
			return Redirect("https://www.igniteui.com/help/getting-started");
        }

        //[RequireHttpsForProduction]
        public async Task<ActionResult> Sample(string samplePath, string controlPath)
        {
            Control control = this.ControlRepository.GetControl(controlPath);
            if (control == null)
                return NotFound();

            Sample sample = ViewModelFactory.GetSampleFromTOC(this.TableOfContentsRepository, samplePath, control.PathID, MemoryCache.Default);

            if (sample == null)
            {
                sample = this.SampleRepository.GetSample(samplePath, control);
                if (sample == null)
                {
                    //check if the link is moved and if it is then redirect to the new url
                    var movedLink = this.MovedLinksRepository.GetLinks().Where(x => x.OldUrl == controlPath + "/" + samplePath).FirstOrDefault();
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
			if (sample == null)
			{
				sample = this.SampleRepository.GetSample("overview", control);
				if (sample != null)
				{
					return RedirectToAction("Sample", new { samplePath = "overview", controlPath = controlPath });
				}
				else {
					return NotFound();
				}
			}

            // An ASP.NET sample posts its form here; read the form asynchronously before the (synchronous)
            // source code processing passes it on to the sample.
            if (HttpMethods.IsPost(Request.Method) && Request.HasFormContentType)
                await Request.ReadFormAsync();

            SampleViewModel model = ViewModelFactory.CreateSampleViewModel(this.PathHelper, this.TableOfContentsRepository, this.ControlRepository, this.SampleRepository, sample, this.SampleSourceCodeRepository, MemoryCache.Default, new SourceCodeParsingOptions(), this.ApplicationSamplesRepository);

            SampleCode code = model.Sample.Code;
            if (code.IsFile)
            {
                var responseHeaders = code.FileResponseHeaders;
                foreach (string key in responseHeaders.Keys)
                    this.Response.Headers[key] = responseHeaders[key];

                return File(code.File, "application/octet-stream");
            }

            return View(model);
        }

        /// <summary>
        /// ~/{control}/{sample}/jsfiddle, the code viewer's "Show in jsFiddle": a page whose form posts the sample to
        /// jsFiddle, built from the sample's HTML on request (SampleSourceCodeRepository.GetJsFiddleCode). Not found for
        /// ASP.NET samples and for samples whose metadata excludes them.
        /// </summary>
        public ActionResult JsFiddle(string samplePath, string controlPath)
        {
            Control control = this.ControlRepository.GetControl(controlPath);
            if (control == null)
                return NotFound();
            Sample sample = ViewModelFactory.GetSampleFromTOC(this.TableOfContentsRepository, samplePath, control.PathID, MemoryCache.Default)
                ?? this.SampleRepository.GetSample(samplePath, control);
            JsFiddleCode code = sample != null ? this.SampleSourceCodeRepository.GetJsFiddleCode(sample) : null;
            if (code == null)
                return NotFound();
            return View("JsFiddle", code);
        }

        public ActionResult Control(string controlPath)
        {
            Control control = this.ControlRepository.GetControl(controlPath);
            if (control == null)
                return NotFound();
            return RedirectToAction("Sample", new { controlPath = controlPath, samplePath="overview" });
        }

        // urls=absolute: the file's paths as absolute URLs of the public site, for a fiddle, which loads the file from
        // there and runs on jsFiddle's host (SampleSourceCodeRepository.GetJsFiddleCode).
        public ActionResult Data(string fileName, string urls = null)
        {
            fileName = FileNameOf(fileName);
            if (fileName == null)
                return NotFound();
            string fullName = string.Format("{0}.js", fileName);
            string file = FileSystem.DataFileSourcePath(fullName, Resources.Culture);
            if (!System.IO.File.Exists(file))
                return NotFound();
            JavaScriptSourceBuilder jsBuilder = new JavaScriptSourceBuilder(this.Config, PathHelper);
            string baseUrl = urls == "absolute" ? PathHelper.PublicSiteBaseUrl(Resources.Culture) : null;
            return JavaScript(jsBuilder.ReplaceResourceUrls(file, baseUrl));
        }

        public ActionResult Js(string fileName)
        {
            fileName = FileNameOf(fileName);
            if (fileName == null)
                return NotFound();
            string fullName = string.Format("{0}.js", fileName);
            string file = string.Format("{0}/{1}", FileSystem.JsDirectory, fullName);
            if (!System.IO.File.Exists(file))
                return NotFound();
            IDictionary<string, string> localizedStrings = this.LocalizedSampleStringRepository.GetLocalizedSampleStrings(this.FileSystem.JsMetadataFile);
            JavaScriptSourceBuilder jsBuilder = new JavaScriptSourceBuilder(this.Config, PathHelper);

            return JavaScript(jsBuilder.ProcessJavaScriptFile(file, localizedStrings));
        }

        /// <summary>
        /// Combines resources for requests to /js/all.js.
        /// </summary>
        /// <returns>Returns combined JavaScript for all.js.</returns>
        public ActionResult AllJs()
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

        // MVC 5's JavaScriptResult.
        private ContentResult JavaScript(string script)
        {
            return Content(script, "application/javascript");
        }

        // The "secondary-nav" action (the product bar of _HeaderSecondary.cshtml, which the help and API sites
        // loaded from here) is gone with the partial view: the ig-chrome header replaces it.

        public HomeController(ResourceStrings resources, Config config, FileSystemHelper fileSystem, AppUrlHelper urlHelper)
        {
            this.Config = config;
            this.Resources = resources;
            this.FileSystem = fileSystem;
            this.PathHelper = urlHelper;
            this.InitializeTableOfContentsRepository();
            this.ApplicationSamplesRepository = new ApplicationSampleRepository(Resources.Culture, this.FileSystem);
            this.SampleRepository = new SampleRepository(Resources.Culture, this.FileSystem);
			this.MovedLinksRepository = new MovedLinksRepository(Resources.Culture, this.FileSystem);
            this.ControlRepository = new ControlRepository(Resources.Culture, this.FileSystem);
            this.SampleSourceCodeRepository = new SampleSourceCodeRepository(this.PathHelper);
            this.LocalizedSampleStringRepository = new LocalizedSampleStringRepository(this.Resources.Culture);
        }

        protected virtual void InitializeTableOfContentsRepository()
        {
            this.TableOfContentsRepository = new TableOfContentsRepository(this.Resources, this.FileSystem);
        }
    }
}
