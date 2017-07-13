using IgniteUI.SamplesBrowser.Application.Model;
using IgniteUI.SamplesBrowser.Tests.UnitTests.Helpers;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using System;

namespace IgniteUI.SamplesBrowser.Tests.UnitTests
{
    //[TestClass]
    //public class SampleMetadataTests
    //{
    //    private SampleMetadata sampleMetadata;

    //    [TestMethod]
    //    public void SampleMetadataGeneratedWithNullSamplePathIdThrowsException()
    //    {
    //        ComponentMetadata componentMetadata = TestHelper.CreateAndInitializeComponentMetadata();
    //        FileSystemHelper fileSystem = componentMetadata.FileSystem;

    //        // null samplePathId
    //        try
    //        {
    //            sampleMetadata = new SampleMetadata(null, componentMetadata, fileSystem);
    //            Assert.Fail();
    //        }
    //        catch (Exception ex)
    //        {
    //            Assert.IsInstanceOfType(ex, typeof(ArgumentException));
    //        }

    //    }

    //    [TestMethod]
    //    public void SampleMetadataInitializedAndIsValidAndCommonValuesPopulated()
    //    {
    //        string samplePath = TestHelper.TestHtmlResponsiveSampleMetadataPath;
    //        sampleMetadata = TestHelper.CreateAndInitializeSampleMetadata(samplePath);

    //        // Values are matched to values in the corresponding test XML file 
    //        // under the TestFiles directory

    //        Assert.IsTrue(sampleMetadata.IsValid);
    //        Assert.AreEqual("Responsive Web Design Mode", sampleMetadata.Title);
    //        Assert.AreEqual("Sample Description", sampleMetadata.Description);
    //        Assert.AreEqual(SampleStatus.None, sampleMetadata.Status);
    //        Assert.AreEqual(samplePath, sampleMetadata.SamplePathID);
    //        Assert.AreEqual(TestHelper.TestComponentPath, sampleMetadata.ComponentPathResolved);
    //    }

    //    [TestMethod]
    //    public void SampleMetadataWithStatusPopulated()
    //    {
    //        // New
    //        sampleMetadata = TestHelper.CreateAndInitializeSampleMetadata(TestHelper.TestSampleMetadataNew);
    //        Assert.AreEqual(SampleStatus.New, sampleMetadata.Status);

    //        // CTP
    //        sampleMetadata = TestHelper.CreateAndInitializeSampleMetadata(TestHelper.TestSampleMetadataCtp);
    //        Assert.AreEqual(SampleStatus.Ctp, sampleMetadata.Status);

    //        // Updated
    //        sampleMetadata = TestHelper.CreateAndInitializeSampleMetadata(TestHelper.TestSampleMetadataUpdated);
    //        Assert.AreEqual(SampleStatus.Updated, sampleMetadata.Status);
    //    }

    //    [TestMethod]
    //    public void SampleMetadataHtmlValuesPopulated()
    //    {
    //        sampleMetadata = TestHelper.CreateAndInitializeSampleMetadata(TestHelper.TestHtmlResponsiveSampleMetadataPath);

    //        // Values are matched to values in the corresponding test XML file 
    //        // under the TestFiles directory

    //        Assert.AreEqual("FILE", sampleMetadata.ServerRuntime);
    //        Assert.IsFalse(sampleMetadata.IsAspNetMvc);
    //        Assert.IsNull(sampleMetadata.SampleControllerPathResolved);
    //        Assert.IsNull(sampleMetadata.SampleViewPathResolved);
    //    }

    //    [TestMethod]
    //    public void SampleMetadataAspNetValuesPopulated()
    //    {
    //        sampleMetadata = TestHelper.CreateAndInitializeSampleMetadata(TestHelper.TestSampleAspNetMvc);

    //        // Values are matched to values in the corresponding test XML file 
    //        // under the TestFiles directory

    //        Assert.AreEqual("ASPNETMVC", sampleMetadata.ServerRuntime);
    //        Assert.IsTrue(sampleMetadata.IsAspNetMvc);
    //        Assert.IsNotNull(sampleMetadata.SampleControllerPathResolved);
    //        Assert.IsNotNull(sampleMetadata.SampleViewPathResolved);
    //    }

    //    [TestMethod]
    //    public void SampleMetadataWithRedirectValuesUseTargetTitleAndDescription()
    //    {
    //        sampleMetadata = TestHelper.CreateAndInitializeSampleMetadata(TestHelper.TestAspNetMvcRedirectWithMetadataReuseSampleMetadataPath);
    //        SampleMetadata targetSampleMetadata = TestHelper.CreateAndInitializeSampleMetadata(TestHelper.TestHtmlResponsiveSampleMetadataPath);

    //        Assert.AreEqual(sampleMetadata.Title, targetSampleMetadata.Title);
    //        Assert.AreEqual(sampleMetadata.Description, targetSampleMetadata.Description);
    //    }

    //    [TestMethod]
    //    public void SampleMetadataWithRedirectValuesAndBadBoolean()
    //    {
    //        try
    //        {
    //            sampleMetadata = TestHelper.CreateAndInitializeSampleMetadata(TestHelper.TestSampleMetadataRedirectBadBool);
    //            Assert.Fail();
    //        }
    //        catch (Exception ex)
    //        {
    //            Assert.AreEqual(ExceptionText.XmlBooleanExpectedException, ex.Message);                
    //        }
    //    }

    //    [TestMethod]
    //    public void SampleMetadataWithRedirectValuesAndUseExistingTitleAndDescription()
    //    {
    //        sampleMetadata = TestHelper.CreateAndInitializeSampleMetadata(TestHelper.TestAspNetMvcRedirectSampleMetadataPath);
    //        SampleMetadata targetSampleMetadata = TestHelper.CreateAndInitializeSampleMetadata(TestHelper.TestHtmlResponsiveSampleMetadataPath);

    //        // Values are matched to values in the corresponding test XML file 
    //        // under the TestFiles directory

    //        Assert.IsTrue(sampleMetadata.IsValid);
    //        Assert.AreEqual("New Sample Title", sampleMetadata.Title);
    //        Assert.AreEqual("This is a new description.", sampleMetadata.Description);
    //        Assert.AreEqual(sampleMetadata.XmlFile, targetSampleMetadata.XmlFile);
    //        Assert.AreEqual("test-html-responsive-sample", sampleMetadata.SamplePathResolved);
    //        Assert.AreEqual("test-component", sampleMetadata.ComponentPathResolved);
    //        Assert.AreEqual(sampleMetadata.XmlFile, targetSampleMetadata.XmlFile);
    //    }

    //    [TestMethod]
    //    public void SampleMetadataIsResponsivePopulated()
    //    {
    //        sampleMetadata = TestHelper.CreateAndInitializeSampleMetadata(TestHelper.TestHtmlResponsiveSampleMetadataPath);

    //        // Values are matched to values in the corresponding test XML file 
    //        // under the TestFiles directory

    //        Assert.IsTrue(sampleMetadata.IsResponsive);
    //    }

    //    [TestMethod]
    //    public void SampleMetadataWithoutRedirectSamplePathValuesPopuatedCorrectly()
    //    {
    //        sampleMetadata = TestHelper.CreateAndInitializeSampleMetadata(TestHelper.TestHtmlResponsiveSampleMetadataPath);

    //        // Values are matched to values in the corresponding test XML file 
    //        // under the TestFiles directory

    //        Assert.AreEqual(sampleMetadata.SamplePathID, sampleMetadata.SamplePathResolved);
    //        Assert.AreEqual(sampleMetadata.ComponentMetadata.ComponentPathID, sampleMetadata.ComponentPathResolved);
    //        Assert.IsNull(sampleMetadata.SampleViewPathResolved);
    //        Assert.IsNull(sampleMetadata.SampleControllerPathResolved);
    //    }

    //    [TestMethod]
    //    public void SampleMetadataGeneratedAndInitialValuesPopulated()
    //    {
    //        ComponentMetadata componentMetadata = TestHelper.CreateAndInitializeComponentMetadata();
    //        FileSystemHelper fileSystem = componentMetadata.FileSystem;
    //        string samplePathId = "grid";
    //        sampleMetadata = new SampleMetadata(samplePathId, componentMetadata, fileSystem);

    //        Assert.AreEqual(samplePathId, sampleMetadata.SamplePathID);
    //        Assert.AreEqual(componentMetadata, sampleMetadata.ComponentMetadata);
    //        Assert.AreEqual(fileSystem, sampleMetadata.FileSystem);
    //    }

    //    [TestMethod]
    //    public void SampleMetadataIsNotValidUntilInizialized()
    //    {
    //        sampleMetadata = TestHelper.CreateSampleMetadata(TestHelper.TestHtmlResponsiveSampleMetadataPath);

    //        Assert.IsFalse(sampleMetadata.IsValid);
    //    }
    //}
}
