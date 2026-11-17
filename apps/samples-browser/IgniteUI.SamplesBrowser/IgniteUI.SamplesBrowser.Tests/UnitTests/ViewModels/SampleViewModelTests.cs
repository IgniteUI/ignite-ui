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
    //public class SampleViewModelTests
    //{
    //    [TestMethod]
    //    public void SampleViewModelInitializeAndVerifyInitialValuePopulated()
    //    {
    //        MockResourceStrings resources = new MockResourceStrings();
    //        AppUrlHelper urlHelper = new AppUrlHelper();

    //        SampleViewModel sampleViewModel = new SampleViewModel(resources, urlHelper);

    //        Assert.AreEqual(resources, sampleViewModel.Resources);
    //        Assert.AreEqual(urlHelper, sampleViewModel.Url);            
    //    }

    //    [TestMethod]
    //    public void SampleViewModelCreateAndVerifyValuesPopulated()
    //    {
    //        SampleViewModel sampleViewModel = InitializeSampleViewModel();
    //        sampleViewModel.Create();

    //        Assert.IsTrue(sampleViewModel.BreadcrumbItems.Count() > 0);
    //        CollectionAssert.AllItemsAreUnique(sampleViewModel.BreadcrumbItems.ToList());

    //        Assert.IsNotNull(sampleViewModel.HelpNavItems);
    //        Assert.IsTrue(sampleViewModel.HelpNavItems.Count() == 0);
    //    }

    //    [TestMethod]
    //    public void SampleViewModelLoadMetadataAndVerifyValuePopulated()
    //    {
    //        SampleViewModel sampleViewModel = InitializeSampleViewModel();
    //        SampleMetadata sampleMetadata = TestHelper.CreateAndInitializeSampleMetadata();
            
    //        sampleViewModel.Create();
    //        sampleViewModel.LoadMetadata(sampleMetadata);

    //        Assert.AreEqual(sampleMetadata.Title, sampleViewModel.SampleTitle);
    //        Assert.AreEqual(sampleMetadata.Description, sampleViewModel.Description);
    //        Assert.IsTrue(sampleViewModel.HasDescription);
    //        Assert.AreEqual(sampleMetadata.PageDescription, sampleViewModel.PageDescription);
    //        Assert.IsNotNull(sampleViewModel.Component);
    //        Assert.IsNotNull(sampleViewModel.PageKeywords);
    //        Assert.IsNotNull(sampleViewModel.PageTitle);
    //        Assert.IsNotNull(sampleViewModel.SampleUrl);
    //        Assert.AreEqual(sampleMetadata.IsResponsive, sampleViewModel.IsResponsive);

    //        Assert.IsTrue(sampleViewModel.HelpTopics.Count() > 0);
    //        CollectionAssert.AllItemsAreUnique(sampleViewModel.HelpTopics.ToList());
    //    }

    //    [TestMethod]
    //    public void SampleViewModelLoadHtmlResponsiveSampleSourceAndVerifyValuesPopulated()
    //    {
    //        SampleViewModel sampleViewModel = InitializeSampleViewModel();
    //        SampleSourceBuilder sampleSourceBuilder = TestHelper.CreateSourceBuilder();

    //        sampleViewModel.Create();
    //        sampleViewModel.LoadMetadata(sampleSourceBuilder.Metadata);
    //        sampleViewModel.LoadSampleSource(sampleSourceBuilder);

    //        // Properties for HTML sample source should be populated or true
    //        Assert.IsNotNull(sampleViewModel.RuntimeBodySource);
    //        Assert.IsNotNull(sampleViewModel.RuntimeHeadSource);
    //        Assert.IsNotNull(sampleViewModel.HtmlCodeSource);
    //        Assert.IsTrue(sampleViewModel.HasRuntimeHeadSource);
    //        Assert.IsTrue(sampleViewModel.HasHtmlCode);

    //        // Properties for ASP.NET should be null or false
    //        Assert.IsNull(sampleViewModel.ViewCodeSource);
    //        Assert.IsNull(sampleViewModel.ModelCodeSource);
    //        Assert.IsNull(sampleViewModel.ControllerCodeSource);
    //        Assert.IsFalse(sampleViewModel.HasControllerCode);
    //        Assert.IsFalse(sampleViewModel.HasViewCode);
    //        Assert.IsFalse(sampleViewModel.HasModelCode);

    //        // Properties for JsFiddle should be populated and true
    //        //Assert.IsNotNull(sampleViewModel.JsFiddleSettings.JsFiddleCss);
    //        //Assert.IsNotNull(sampleViewModel.JsFiddleSettings.JsFiddleHtml);
    //        //Assert.IsNotNull(sampleViewModel.JsFiddleSettings.JsFiddleJavaScript);
    //        //Assert.IsNotNull(sampleViewModel.JsFiddleSettings.JsFiddlePageTitle);            
    //        //Assert.IsNotNull(sampleViewModel.JsFiddleSettings.JsFiddleUrl);
    //        //Assert.IsTrue(sampleViewModel.JsFiddleSettings.ShowJsFiddleButton);
    //        // See source comments for details on this being commented
    //        // Assert.IsNotNull(sampleViewModel.JsFiddleSettings.JsFiddleResources);
            
    //        // Mobile properties should be null or false
    //        Assert.IsNull(sampleViewModel.MobileSampleUrl);
    //        Assert.IsFalse(sampleViewModel.IsMobileSampleRunningOnDesktop);
    //        Assert.IsNull(sampleViewModel.MobilePhoneTheme);
    //    }

    //    [TestMethod]
    //    public void SampleViewModelLoadAspNetSampleSourceAndVerifyValuesPopulated()
    //    {
    //        SampleViewModel sampleViewModel = InitializeSampleViewModel();
    //        SampleSourceBuilder sampleSourceBuilder = TestHelper.CreateSourceBuilder(TestHelper.TestSampleAspNetMvc);

    //        sampleViewModel.Create();
    //        sampleViewModel.LoadMetadata(sampleSourceBuilder.Metadata);
    //        sampleViewModel.LoadSampleSource(sampleSourceBuilder);

    //        // Properties for HTML sample source should be null or false
    //        Assert.IsNull(sampleViewModel.HtmlCodeSource);
    //        Assert.IsFalse(sampleViewModel.HasHtmlCode);

    //        // Properties for ASP.NET should be null or false
    //        Assert.IsNotNull(sampleViewModel.RuntimeBodySource);
    //        Assert.IsNotNull(sampleViewModel.RuntimeHeadSource);
    //        Assert.IsTrue(sampleViewModel.HasRuntimeHeadSource); 
    //        Assert.IsNotNull(sampleViewModel.ViewCodeSource);
    //        Assert.IsNotNull(sampleViewModel.ModelCodeSource);
    //        Assert.IsNotNull(sampleViewModel.ControllerCodeSource);
    //        Assert.IsTrue(sampleViewModel.HasControllerCode);
    //        Assert.IsTrue(sampleViewModel.HasViewCode);
    //        Assert.IsTrue(sampleViewModel.HasModelCode);

    //        // Properties for JsFiddle should be null or false
    //        //Assert.IsNull(sampleViewModel.JsFiddleSettings.JsFiddleCss);
    //        //Assert.IsNull(sampleViewModel.JsFiddleSettings.JsFiddleHtml);
    //        //Assert.IsNull(sampleViewModel.JsFiddleSettings.JsFiddleJavaScript);
    //        //Assert.IsNull(sampleViewModel.JsFiddleSettings.JsFiddlePageTitle);
    //        //Assert.IsNull(sampleViewModel.JsFiddleSettings.JsFiddleUrl);
    //        Assert.IsFalse(sampleViewModel.JsFiddleSettings.ShowJsFiddleButton);
    //        // See source comments for details on this being commented
    //        // Assert.IsNotNull(sampleViewModel.JsFiddleSettings.JsFiddleResources);

    //        // Mobile properties should be null or false
    //        Assert.IsNull(sampleViewModel.MobileSampleUrl);
    //        Assert.IsFalse(sampleViewModel.IsMobileSampleRunningOnDesktop);
    //        Assert.IsNull(sampleViewModel.MobilePhoneTheme);
    //    }

    //    [TestMethod]
    //    public void SampleViewModelLoadMobileSampleSourceAndVerifyValuesPopulated()
    //    {
    //        SampleViewModel sampleViewModel = InitializeSampleViewModel();
    //        SampleSourceBuilder sampleSourceBuilder = TestHelper.CreateMobileSourceBuilder();

    //        sampleViewModel.Create();
    //        sampleViewModel.LoadMetadata(sampleSourceBuilder.Metadata);
    //        sampleViewModel.LoadSampleSource(sampleSourceBuilder);

    //        // Properties for HTML sample source should be populated or true
    //        Assert.IsNotNull(sampleViewModel.RuntimeBodySource);
    //        Assert.IsNotNull(sampleViewModel.HtmlCodeSource);
    //        Assert.IsTrue(sampleViewModel.HasHtmlCode);
            
    //        // No source running in the head for mobile at this point
    //        Assert.AreEqual(string.Empty, sampleViewModel.RuntimeHeadSource);
    //        Assert.IsFalse(sampleViewModel.HasRuntimeHeadSource);

    //        // Properties for JsFiddle should be populated and true
    //        //Assert.IsNotNull(sampleViewModel.JsFiddleSettings.JsFiddleCss);
    //        //Assert.IsNotNull(sampleViewModel.JsFiddleSettings.JsFiddleHtml);
    //        //Assert.IsNotNull(sampleViewModel.JsFiddleSettings.JsFiddleJavaScript);
    //        //Assert.IsNotNull(sampleViewModel.JsFiddleSettings.JsFiddlePageTitle);
    //        //Assert.IsNotNull(sampleViewModel.JsFiddleSettings.JsFiddleUrl);
    //        Assert.IsTrue(sampleViewModel.JsFiddleSettings.ShowJsFiddleButton);
    //        // See source comments for details on this being commented
    //        // Assert.IsNotNull(sampleViewModel.JsFiddleSettings.JsFiddleResources);

    //        // Mobile properties should be populated
    //        Assert.IsNotNull(sampleViewModel.MobileSampleUrl);
    //        Assert.IsFalse(sampleViewModel.IsMobileSampleRunningOnDesktop); // false unless query string is used
    //        Assert.IsNotNull(sampleViewModel.MobilePhoneTheme);
    //    }

        //private SampleViewModel InitializeSampleViewModel()
        //{
        //    MockResourceStrings resources = new MockResourceStrings();
        //    MockAppUrlHelper urlHelper = new MockAppUrlHelper();

        //    SampleViewModel sampleViewModel = new SampleViewModel(resources, urlHelper);

        //    return sampleViewModel;
        //}
    //}
}
