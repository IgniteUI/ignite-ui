using Microsoft.VisualStudio.TestTools.UnitTesting;
using IgniteUI.SamplesBrowser.Application.Model;
using IgniteUI.SamplesBrowser.Tests.UnitTests.Helpers;
using System.Xml.Linq;
using System;

namespace IgniteUI.SamplesBrowser.Tests.UnitTests
{
    //[TestClass]
    //public class XmlMetadataBaseTests
    //{
    //    MockMetadataBase metadata;
    //    string file = new MockFileSystemHelper().IndexMetadataFile;
    //    string culture = TestHelper.CultureEN;
    //    string longCulture = TestHelper.LongCulture;
    //    string nonExistentFile = TestHelper.NonExistentFile;

    //    [TestMethod]
    //    public void XmlMetadataBaseCreateWithEmptyFileThrowsException()
    //    {
    //        try
    //        {
    //            MockMetadataBase metadataWithEmptyFile = new MockMetadataBase("", culture);
    //            Assert.Fail();
    //        }
    //        catch (ArgumentException ex)
    //        {
    //            Assert.AreEqual(ex.Message, ExceptionText.ArgumentStringNullOrEmpty);
    //        }
    //    }

    //    [TestMethod]
    //    public void XmlMetadataBaseCreateWithNullCultureThrowsException()
    //    {
    //        try
    //        {
    //            MockMetadataBase metadataWithNullCulture = new MockMetadataBase(file, null);
    //            Assert.Fail();
    //        }
    //        catch (ArgumentException ex)
    //        {
    //            Assert.AreEqual(ex.Message, ExceptionText.ArgumentStringNullOrEmpty);
    //        }
    //    }

    //    [TestMethod]
    //    public void XmlMetadataBaseCreateWithLongCultureThrowsException()
    //    {
    //        try
    //        {
    //            MockMetadataBase metadataWithLongCulture = new MockMetadataBase(file, longCulture);
    //            Assert.Fail();
    //        }
    //        catch (ArgumentException ex)
    //        {
    //            Assert.AreEqual(ex.Message, ExceptionText.ArgumentTwoCharacterCultureString);
    //        }
    //    }

    //    [TestMethod]
    //    public void XmlMetadataBaseCreateWithFileDoesNotExistSetsInvalidFalse()
    //    {
    //        MockMetadataBase metadataWithNonExistentFile = new MockMetadataBase(nonExistentFile, culture);
    //        Assert.IsFalse(metadataWithNonExistentFile.IsValid);
    //    }

    //    [TestMethod]
    //    public void XmlMetadataBaseCreateAndInitializeWithFileDoesNotExistSetsInvalidFalse()
    //    {
    //        MockMetadataBase metadataWithNonExistentFile = new MockMetadataBase(nonExistentFile, culture);
    //        metadataWithNonExistentFile.Initialize();
    //        Assert.IsFalse(metadataWithNonExistentFile.IsValid);
    //    }

    //    [TestMethod]
    //    public void XmlMetadataBaseCreatePopulatesCultureAndXmlFileProperties()
    //    {
    //        metadata = new MockMetadataBase(file, culture);
    //        Assert.AreEqual(file, metadata.XmlFile);
    //        Assert.AreEqual(culture, metadata.Culture);
    //    }

    //    [TestMethod]
    //    public void XmlMetadataBaseIsNotValidIfNotInitialized()
    //    {
    //        metadata = new MockMetadataBase(file, culture);
    //        Assert.IsFalse(metadata.IsValid);
    //    }

    //    [TestMethod]
    //    public void XmlMetadataBaseIsValidAndXmlPopulatedWhenInitialized()
    //    {
    //        metadata = GetInitializedMetadataBase();
    //        Assert.IsTrue(metadata.IsValid);
    //        Assert.IsNotNull(metadata.Xml);
    //    }

    //    [TestMethod]
    //    public void XmlMetadataBaseGetNodeReturnsXElementWithMatchingArgumentName()
    //    {
    //        metadata = GetInitializedMetadataBase();            
    //        Assert.IsTrue(metadata.IsValid);
    //        Assert.IsNotNull(metadata.Xml);
    //    }

    //    private MockMetadataBase GetInitializedMetadataBase()
    //    {
    //        var md = new MockMetadataBase(file, culture);
    //        md.Initialize();
    //        return md;
    //    }
    //}
}
