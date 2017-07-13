using IgniteUI.Help.Models.Util;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace IgniteUI.Help.Models.ViewModels
{
    public static class ViewModelFactory
    {

        public static IndexViewModel CreateIndexViewModel()
        {
            IAppUrlHelper appUrlHelper = CreateAppUrlHelper();
            MasterTableOfContents toc = CreateMasterTableOfContents();
            var viewModel = new IndexViewModel(appUrlHelper, toc);            
            return viewModel;
        }

        public static MasterTableOfContents CreateMasterTableOfContents()
        {
            var urlHelper = CreateAppUrlHelper();
            TableOfContentsRepository tocRepository = new TableOfContentsRepository(urlHelper.Resources, urlHelper.FileSystem);
            MasterTableOfContents toc = tocRepository.GetMasterTableOfContents();
            ControlRepository controlRepository = new ControlRepository(urlHelper.Resources.Culture, urlHelper.FileSystem);
            SampleRepository sampleRepository = new SampleRepository(urlHelper.Resources.Culture, urlHelper.FileSystem);
            toc.Generate(controlRepository, sampleRepository);

            return toc;
        }

        public static IAppUrlHelper CreateAppUrlHelper()
        {
            Config config = new Config();
            FileSystem fileSystem = new FileSystem(config);
            ResourceStrings resources = new ResourceStrings(config);
            return new AppUrlHelper(fileSystem, resources);
        }
    }
}