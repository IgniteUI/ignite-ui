using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Util;
using System;
using System.Collections;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Runtime.Caching;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.ViewModels
{
    public static class ViewModelFactory
    {
        private static IEnumerable<ApplicationSample> _applicationSamples;
        
        private static MasterTableOfContents GenerateMasterTableOfContents(TableOfContentsRepository tableOfContentsRepository, 
            ControlRepository controlRepository, SampleRepository sampleRepository, MemoryCache memory)
        {
            string cacheKey = "mstTbl_" + tableOfContentsRepository.ExcludeAspNetMvcRunTime.ToString();
            MasterTableOfContents toc = memory != null ? memory.Get(cacheKey) as MasterTableOfContents : null;
            if (toc == null)
            {
                toc = tableOfContentsRepository.GetMasterTableOfContents();
                toc.Generate(controlRepository, sampleRepository);
                if (memory != null)
                    memory.Add(cacheKey, toc, new CacheItemPolicy());
            }  
            
            return toc;
        }
        public static Sample GetSampleFromTOC(TableOfContentsRepository tableOfContentsRepository, string samplePathID, string controlPathID, MemoryCache memory)
        {
            if (memory == null)
                return null;
            string cacheKey = "mstTbl_" + tableOfContentsRepository.ExcludeAspNetMvcRunTime.ToString();
            MasterTableOfContents toc = memory.Get(cacheKey) as MasterTableOfContents;
            if (toc == null)
                return null;
            return toc.FindSample(samplePathID, controlPathID);
           
        }

        private static IEnumerable<ApplicationSample> GetApplicationSamples(ApplicationSampleRepository appSampleRepository, 
            ControlRepository controlRepository, SampleRepository sampleRepository)
        {
            if (_applicationSamples == null)
            {
                _applicationSamples = appSampleRepository.GetApplicationSamples();
                foreach (var appSample in _applicationSamples)
                {
                    appSample.LoadControlsAndSamples(controlRepository, sampleRepository);
                }
            }
            return _applicationSamples;
        }

        public static IndexViewModel CreateIndexViewModel(IAppUrlHelper urlHelper, TableOfContentsRepository tableOfContentsRepository, 
            ApplicationSampleRepository appSampleRepository, ControlRepository controlRepository, SampleRepository sampleRepository, MemoryCache memory)
        {
            IEnumerable<ApplicationSample> appSamples = GetApplicationSamples(appSampleRepository, controlRepository, sampleRepository);
            MasterTableOfContents toc = GenerateMasterTableOfContents(tableOfContentsRepository, controlRepository, sampleRepository, memory);
            
            IndexViewModel indexViewModel = new IndexViewModel(urlHelper, toc, appSamples);            

            return indexViewModel;
        }

        public static SampleViewModel CreateSampleViewModel(IAppUrlHelper urlHelper, TableOfContentsRepository tableOfContentsRepository,
            ControlRepository controlRepository, SampleRepository sampleRepository, Sample sample, SampleSourceCodeRepository sourceRepository, 
            MemoryCache memory, SourceCodeParsingOptions options, ApplicationSampleRepository appSampleRepository)
        {
            MasterTableOfContents toc = GenerateMasterTableOfContents(tableOfContentsRepository, controlRepository, sampleRepository, memory);
            if (sample.IsOverview)
            {
                sample.Title = urlHelper.Resources.Overview;
                options.ParseSeparatedCode = true;
                sample.Control.LoadApplicationSampleLinks(GetApplicationSamples(appSampleRepository, controlRepository, sampleRepository));
            }            
            sample.LoadSampleCode(sourceRepository, options);

            SampleViewModel sampleViewModel = new SampleViewModel(urlHelper, toc);
            sampleViewModel.LoadSample(sample, urlHelper.Config, options);

            return sampleViewModel;
        }
        
        public static ShowcaseViewModel CreateShowcaseViewModel(IAppUrlHelper urlHelper, TableOfContentsRepository tableOfContentsRepository,
            ApplicationSampleRepository appSampleRepository, ControlRepository controlRepository, SampleRepository sampleRepository, MemoryCache memory)
        {
            IEnumerable<ApplicationSample> appSamples = GetApplicationSamples(appSampleRepository, controlRepository, sampleRepository);
            MasterTableOfContents toc = GenerateMasterTableOfContents(tableOfContentsRepository, controlRepository, sampleRepository, memory);
            ShowcaseViewModel showcaseViewModel = new ShowcaseViewModel(urlHelper, toc, appSamples);            
            return showcaseViewModel;
        }

        public static GettingStartedViewModel CreateGettingStartedViewModel(IAppUrlHelper urlHelper, TableOfContentsRepository tableOfContentsRepository,
            HelpContentRepository helpContentRepository, ControlRepository controlRepository, SampleRepository sampleRepository, string filePath, MemoryCache memory)
        {
            HelpContent help = helpContentRepository.Get(urlHelper.FileSystem.GetGettingStartedHelpXml(filePath));
            MasterTableOfContents toc = GenerateMasterTableOfContents(tableOfContentsRepository, controlRepository, sampleRepository, memory);
            GettingStartedViewModel gettingStartedModel = new GettingStartedViewModel(urlHelper, toc, help, filePath.Contains("mobile"));
            return gettingStartedModel;
        }

        public static ContentPageViewModel CreateContentPageViewModel(IAppUrlHelper urlHelper, TableOfContentsRepository tableOfContentsRepository,
            HelpContentRepository helpContentRepository, ControlRepository controlRepository, SampleRepository sampleRepository, string filePath, string samplePath, MemoryCache memory)
        {
            ContentPageRepository repo = new ContentPageRepository(urlHelper, urlHelper.FileSystem, urlHelper.FileSystem.SampleMetadataPath(samplePath, filePath));
            MasterTableOfContents toc = GenerateMasterTableOfContents(tableOfContentsRepository, controlRepository, sampleRepository, memory);
            ContentPageViewModel contentPageModel = new ContentPageViewModel(urlHelper, toc, repo.GetContent(), repo.GetTitle());
            return contentPageModel;
        }
    }
}