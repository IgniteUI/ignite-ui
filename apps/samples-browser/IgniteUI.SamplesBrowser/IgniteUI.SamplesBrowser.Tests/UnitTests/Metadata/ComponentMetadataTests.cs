using IgniteUI.SamplesBrowser.Application.Model;
using IgniteUI.SamplesBrowser.Tests.UnitTests.Helpers;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace IgniteUI.SamplesBrowser.Tests.UnitTests
{
    //[TestClass]
    //public class ComponentMetadataTests
    //{
    //    ComponentMetadata metadata;

    //    [TestMethod]
    //    public void ComponentMetadataCreateAndVerifyFileSystemAndIdArePopulated()
    //    {
    //        string componentPath = TestHelper.TestComponentPath;
    //        var fileHelper = new MockFileSystemHelper();
    //        metadata = new ComponentMetadata(componentPath, TestHelper.CultureEN, fileHelper);
    //        Assert.AreEqual(metadata.FileSystem, fileHelper);
    //        Assert.AreEqual(metadata.ComponentPathID, componentPath);
    //    }

    //    [TestMethod]
    //    public void ComponentMetadataCreateAndInitializeAndVerifyPropsArePopulated()
    //    {
    //        metadata = TestHelper.CreateAndInitializeComponentMetadata();
    //        Assert.IsTrue(metadata.IsValid);
    //        Assert.AreEqual("Test Component Name", metadata.ComponentName);
    //        Assert.AreEqual("Test Description", metadata.Description);
    //        Assert.AreEqual("mobile.igListView", metadata.ClientApiUrl);
    //        Assert.AreEqual("igListView", metadata.HelpPageName);
    //        Assert.AreEqual("662", metadata.ForumNumber);
    //        Assert.AreEqual("jquery-mobile-list-view.png", metadata.IconImage);
    //        Assert.AreEqual(XmlSchema.Values.ClientRuntime.JQueryUI, metadata.ClientRuntime);
    //        Assert.AreEqual(5, metadata.LocalizedSampleStrings.Count);
    //        Assert.AreEqual(4, metadata.SamplesToc.Count);
    //        Assert.IsTrue(metadata.IsJQueryUI);
    //        Assert.IsFalse(metadata.IsJQueryMobile);
    //    }

    //    [TestMethod]
    //    public void ComponentMetadataCreateAndInitializeAndVerifyMobilePropsArePopulatedCorrectly()
    //    {
    //        metadata = TestHelper.CreateAndInitializeMobileComponentMetadata();
            
    //        Assert.IsTrue(metadata.IsValid);
    //        Assert.AreEqual(XmlSchema.Values.ClientRuntime.JQueryMobile, metadata.ClientRuntime);
    //        Assert.IsFalse(metadata.IsJQueryUI);
    //        Assert.IsTrue(metadata.IsJQueryMobile);
    //    }

    //}
}
