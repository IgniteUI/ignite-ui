using Microsoft.VisualStudio.TestTools.UnitTesting;
using IgniteUI.SamplesBrowser.Controllers;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using IgniteUI.SamplesBrowser.Application.Model;
using IgniteUI.SamplesBrowser.Tests.UnitTests.Helpers;
using System.Web.Mvc;

namespace IgniteUI.SamplesBrowser.Tests.UnitTests.Controllers
{
    //[TestClass]
    //public class HomeControllerTests
    //{
    //    HomeController homeController;

    //    [TestMethod]
    //    public void HomeControllerInstantiateAndVerifyDefaultPropsPopulated()
    //    {
    //        var controller = CreateHomeController();

    //        Assert.IsNotNull(controller.Resources);
    //        Assert.IsNotNull(controller.Config);
    //        Assert.IsNotNull(controller.FileSystem);
    //        Assert.IsNotNull(controller.PathHelper);
    //    }

    //    [TestMethod]
    //    public void HomeControllerIndexAction()
    //    {
    //        var controller = CreateHomeController();

    //        var result = controller.ResponsiveIndex();

    //        Assert.IsNotNull(result);
    //        Assert.IsInstanceOfType(result, typeof(ViewResult));
    //        Assert.IsInstanceOfType(result.Model, typeof(IndexViewModel));
    //    }

    //    [TestMethod]
    //    public void HomeControllerComponentIndexAction()
    //    {
    //        var controller = CreateHomeController();

    //        var result = controller.ComponentIndex(TestHelper.TestComponentPath);
    //        var viewResult = result as ViewResult;

    //        Assert.IsNotNull(result);
    //        Assert.IsInstanceOfType(viewResult, typeof(ViewResult));
    //        Assert.IsInstanceOfType(viewResult.Model, typeof(ComponentViewModel));
    //    }

    //    [TestMethod]
    //    public void HomeControllerComponentIndexActionWithGarbagePathReturnsNotFoundResult()
    //    {
    //        var controller = CreateHomeController();

    //        var result = controller.ComponentIndex(TestHelper.GarbageString);
    //        var notFoundResult = result as HttpNotFoundResult;

    //        Assert.IsNotNull(notFoundResult);
    //        Assert.IsInstanceOfType(notFoundResult, typeof(HttpNotFoundResult));
    //    }
        
    //    [TestMethod]
    //    public void HomeControllerSampleAction()
    //    {
    //        var controller = CreateHomeController();

    //        var result = controller.Sample(TestHelper.TestHtmlResponsiveSampleMetadataPath, TestHelper.TestComponentPath);
    //        var viewResult = result as ViewResult;

    //        Assert.IsNotNull(result);
    //        Assert.IsInstanceOfType(viewResult, typeof(ViewResult));
    //        Assert.IsInstanceOfType(viewResult.Model, typeof(SampleViewModel));
    //    }

    //    [TestMethod]
    //    public void HomeControllerSampleActionWithGarbageSamplePathReturnsRedirectToRouteResult()
    //    {
    //        var controller = CreateHomeController();

    //        var result = controller.Sample(TestHelper.GarbageString, TestHelper.TestComponentPath);
    //        var redirectToRouteResult = result as RedirectToRouteResult;

    //        Assert.IsNotNull(redirectToRouteResult);
    //        Assert.IsInstanceOfType(redirectToRouteResult, typeof(RedirectToRouteResult));
    //    }

    //    [TestMethod]
    //    public void HomeControllerSampleActionWithGarbageComponentPathReturnsNotFoundResult()
    //    {
    //        var controller = CreateHomeController();

    //        var result = controller.Sample(TestHelper.TestHtmlResponsiveSampleMetadataPath, TestHelper.GarbageString);
    //        var notFoundResult = result as HttpNotFoundResult;

    //        Assert.IsNotNull(notFoundResult);
    //        Assert.IsInstanceOfType(notFoundResult, typeof(HttpNotFoundResult));
    //    }

    //    [TestMethod]
    //    public void HomeControllerDataAction()
    //    {
    //        var controller = CreateHomeController();

    //        var result = controller.Data(TestHelper.DataFile);

    //        Assert.IsNotNull(result);
    //        Assert.IsInstanceOfType(result, typeof(JavaScriptResult));            
    //    }

    //    [TestMethod]
    //    public void HomeControllerJsAction()
    //    {
    //        var controller = CreateHomeController();

    //        var result = controller.Js(TestHelper.JsFile);

    //        Assert.IsNotNull(result);
    //        Assert.IsInstanceOfType(result, typeof(JavaScriptResult));       
    //    }


    //    private HomeController CreateHomeController()
    //    {
    //        if (homeController == null)
    //        {
    //            MockResourceStrings resources = new MockResourceStrings();
    //            MockConfig config = new MockConfig();
    //            MockFileSystemHelper fileSystem = new MockFileSystemHelper();
    //            MockAppUrlHelper urlHelper = new MockAppUrlHelper();

    //            homeController = new HomeController(resources, config, fileSystem, urlHelper);
    //        }

    //        return homeController;
    //    }
    //}
}
