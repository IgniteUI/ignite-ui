using IgniteUI.SamplesBrowser.Application.Model;
using IgniteUI.SamplesBrowser.Tests.UnitTests.Helpers;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace IgniteUI.SamplesBrowser.Tests.UnitTests.ViewModels
{
    //[TestClass]
    //public class IndexViewModelTests
    //{
    //    [TestMethod]
    //    public void IndexViewModelInitializeWithNullResourcesAndThrowException()
    //    {
    //        try
    //        {
    //            MockAppUrlHelper urlHelper = new MockAppUrlHelper();
    //            IndexViewModel indexViewModel = new IndexViewModel(null, urlHelper);
    //            Assert.Fail();
    //        }
    //        catch (ArgumentNullException e)
    //        {
    //            Assert.IsInstanceOfType(e, typeof(ArgumentNullException));
    //            Assert.AreEqual("resources", e.ParamName);
    //        }
    //    }

    //    [TestMethod]
    //    public void IndexViewModelInitializeWithNullAppUrlHelperAndThrowException()
    //    {
    //        try
    //        {
    //            MockResourceStrings resources = new MockResourceStrings();
    //            IndexViewModel indexViewModel = new IndexViewModel(resources, null);
    //            Assert.Fail();
    //        }
    //        catch (ArgumentNullException e)
    //        {
    //            Assert.IsInstanceOfType(e, typeof(ArgumentNullException));
    //            Assert.AreEqual("appUrlHelper", e.ParamName);
    //        }
    //    }

    //    [TestMethod]
    //    public void IndexViewModelInitializeAndVerifyValuesPopulated()
    //    {
    //        IndexViewModel indexViewModel = InitializeIndexViewModel();

    //        Assert.IsNotNull(indexViewModel.Resources);
    //        Assert.IsNotNull(indexViewModel.Url);            
    //    }

    //    [TestMethod]
    //    public void IndexViewModelCreateAndVerifyValuesPopulated()
    //    {
    //        IndexViewModel indexViewModel = InitializeIndexViewModel();
    //        indexViewModel.Create();

    //        Assert.IsNotNull(indexViewModel.PageTitle);
    //        Assert.IsNotNull(indexViewModel.PageDescription);
    //        Assert.IsNotNull(indexViewModel.PageKeywords);

    //        Assert.IsTrue(indexViewModel.BreadcrumbItems.Count() > 0);
    //        CollectionAssert.AllItemsAreUnique(indexViewModel.BreadcrumbItems.ToList());

    //        Assert.IsTrue(indexViewModel.HelpNavItems.Count() > 0);
    //        CollectionAssert.AllItemsAreUnique(indexViewModel.HelpNavItems.ToList());
    //    }

    //    [TestMethod]
    //    public void IndexViewModelLoadMetadataAndVerifyValuesPopulated()
    //    {
    //        MockFileSystemHelper fileHelper = new MockFileSystemHelper();
    //        IndexMetadata indexMetadata = MetadataFactory.IndexMetadata(TestHelper.CultureEN, fileHelper);

    //        IndexViewModel indexViewModel = InitializeIndexViewModel();
    //        indexViewModel.Create();
    //        indexViewModel.LoadMetadata(indexMetadata);

    //        Assert.IsTrue(indexViewModel.ApplicationSamples.Count() > 0);
    //        CollectionAssert.AllItemsAreUnique(indexViewModel.ApplicationSamples.ToList());

    //        Assert.IsTrue(indexViewModel.Videos.Count() > 0);
    //        CollectionAssert.AllItemsAreUnique(indexViewModel.Videos.ToList());

    //        Assert.IsTrue(indexViewModel.HelpTopics.Count() > 0);
    //        CollectionAssert.AllItemsAreUnique(indexViewModel.HelpTopics.ToList());

    //        Assert.IsTrue(indexViewModel.ControlsTOC.Count() > 0);
    //        CollectionAssert.AllItemsAreUnique(indexViewModel.ControlsTOC.ToList());            
    //    }

    //    [TestMethod]
    //    public void IndexViewModelLoadGettingStartedAndVerifyValuesPopulated()
    //    {
    //        MockFileSystemHelper fileHelper = new MockFileSystemHelper();
    //        HelpContentRepository repository = TestHelper.CreateAndInitializeHelpContentRepository();
    //        HelpContent helpContent = repository.Get();
    //        IndexViewModel indexViewModel = InitializeIndexViewModel();
            
    //        indexViewModel.Create();
    //        indexViewModel.LoadHelpContent(helpContent);            

    //        Assert.IsNotNull(indexViewModel.GettingStartedContent);
    //        Assert.AreEqual(helpContent, indexViewModel.GettingStartedContent);
    //    }

    //    private IndexViewModel InitializeIndexViewModel()
    //    {
    //        MockAppUrlHelper urlHelper = new MockAppUrlHelper();
    //        MockResourceStrings resources = new MockResourceStrings();

    //        IndexViewModel indexViewModel = new IndexViewModel(resources, urlHelper);

    //        return indexViewModel;
    //    }
    //}
}
