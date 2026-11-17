using IgniteUI.SamplesBrowser.Application.Model;
using IgniteUI.SamplesBrowser.Tests.UnitTests.Helpers;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace IgniteUI.SamplesBrowser.Tests.UnitTests.ViewModels
{
    [TestClass]
    public class ComponentViewModelTests
    {
        //[TestMethod]
        //public void ComponentViewModelInitializeAndVerifyInitialValuePopulated()
        //{
        //    MockResourceStrings resources = new MockResourceStrings();
        //    AppUrlHelper urlHelper = new AppUrlHelper();
        //    ComponentViewModel componentViewModel = new ComponentViewModel(resources, urlHelper);

        //    Assert.AreEqual(resources, componentViewModel.Resources);
        //    Assert.AreEqual(urlHelper, componentViewModel.Url);         
        //}

        //[TestMethod]
        //public void ComponentViewModelCreateAndVerifyValuesPopulated()
        //{
        //    ComponentViewModel componentViewModel = InstantiateComponentViewModel();
        //    componentViewModel.Create();

        //    Assert.IsTrue(componentViewModel.BreadcrumbItems.Count() > 0);
        //    CollectionAssert.AllItemsAreUnique(componentViewModel.BreadcrumbItems.ToList());

        //    Assert.IsNotNull(componentViewModel.HelpNavItems);
        //    Assert.IsTrue(componentViewModel.HelpNavItems.Count() == 0);
        //}

        //[TestMethod]
        //public void ComponentViewModelLoadMetadataAndVerifyValuePopulated()
        //{
        //    ComponentViewModel componentViewModel = InstantiateComponentViewModel();
        //    ComponentMetadata componentMetadata = TestHelper.CreateAndInitializeComponentMetadata();

        //    componentViewModel.Create();
        //    componentViewModel.LoadMetadata(componentMetadata);

        //    Assert.AreEqual(componentMetadata.ComponentName, componentViewModel.ComponentName);
        //    Assert.AreEqual(componentMetadata.ClientRuntime, componentViewModel.ClientRuntime);
        //    Assert.IsNotNull(componentViewModel.IconUrl);
        //    Assert.AreEqual(componentMetadata.Description, componentViewModel.Description);
        //    Assert.IsNotNull(componentViewModel.PageTitle);
        //    Assert.AreEqual(componentMetadata.PageDescription, componentViewModel.PageDescription);
        //    Assert.IsNotNull(componentViewModel.PageKeywords);

        //    Assert.IsTrue(componentViewModel.NavItems.Count() > 0);
        //    CollectionAssert.AllItemsAreUnique(componentViewModel.NavItems.ToList());
        //}

        //private ComponentViewModel InstantiateComponentViewModel()
        //{
        //    MockResourceStrings resources = new MockResourceStrings();
        //    AppUrlHelper urlHelper = new AppUrlHelper();
        //    ComponentViewModel componentViewModel = new ComponentViewModel(resources, urlHelper);

        //    return componentViewModel;
        //}
    }
}
