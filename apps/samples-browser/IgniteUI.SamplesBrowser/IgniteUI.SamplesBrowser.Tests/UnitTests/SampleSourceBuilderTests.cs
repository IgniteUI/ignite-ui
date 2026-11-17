using IgniteUI.SamplesBrowser.Application.Model;
using IgniteUI.SamplesBrowser.Tests.UnitTests.Helpers;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using System;

namespace IgniteUI.SamplesBrowser.Tests.UnitTests
{
    //[TestClass]
    //public class SampleSourceBuilderTests
    //{
    //    [TestMethod]
    //    public void SampleSourceBuilderInstantiatedWithNullSampleMetadataThrowsArgumentNullException()
    //    {
    //        MockAppUrlHelper urlHelper = new MockAppUrlHelper();
    //        try
    //        {
    //            SampleSourceBuilder builder = new SampleSourceBuilder(null, urlHelper);
    //            Assert.Fail();
    //        }

    //        catch (Exception ex)
    //        {
    //            Assert.IsInstanceOfType(ex, typeof(ArgumentNullException));
    //        }
            
    //    }

    //    [TestMethod]
    //    public void SampleSourceBuilderInstantiatedWithNullAppUrlHelperThrowsArgumentNullException()
    //    {
    //        SampleMetadata sampleMetadata = TestHelper.CreateAndInitializeSampleMetadata();
    //        try
    //        {
    //            SampleSourceBuilder builder = new SampleSourceBuilder(sampleMetadata, null);
    //            Assert.Fail();
    //        }
    //        catch (Exception ex)
    //        {
    //            Assert.IsInstanceOfType(ex, typeof(ArgumentNullException));
    //        }
    //    }

    //    [TestMethod]
    //    public void SampleSourceBuilderInstantiatedAndInitialValuesPopulated()
    //    {
    //        MockAppUrlHelper urlHelper = new MockAppUrlHelper();
    //        SampleMetadata sampleMetadata = TestHelper.CreateAndInitializeSampleMetadata();

    //        SampleSourceBuilder builder = new SampleSourceBuilder(sampleMetadata, urlHelper);

    //        Assert.AreEqual(urlHelper, builder.PathHelper);
    //        Assert.AreEqual(urlHelper.Config, builder.Config);
    //        Assert.AreEqual(urlHelper.FileSystem, builder.FileSystem);
    //        Assert.AreEqual(sampleMetadata, builder.Metadata);
    //    }

    //    [TestMethod]
    //    public void SampleSourceBuilderHtmlSourceValuesPopulatedAfterBuild()
    //    {
    //        SampleSourceBuilder builder = TestHelper.CreateSourceBuilder();

    //        builder.Build();

    //        Assert.IsNotNull(builder.RawSource);
    //        Assert.IsNotNull(builder.RuntimeHeadSource);
    //        Assert.IsNotNull(builder.RuntimeBodySource);
    //        Assert.IsNotNull(builder.HtmlSource);

    //        // ASP.NET MVC related Values should be null
    //        Assert.IsNull(builder.ViewCodeSource);
    //        Assert.IsNull(builder.ModelCodeSource);
    //        Assert.IsNull(builder.ControllerCodeSource);
    //    }

    //    [TestMethod]
    //    public void SampleSourceBuilderAspNetMvcSourceValuesPopulatedAfterBuild()
    //    {
    //        SampleSourceBuilder builder = TestHelper.CreateSourceBuilder(TestHelper.TestSampleAspNetMvc);

    //        builder.Build();

    //        Assert.IsNotNull(builder.RawSource);
    //        Assert.IsNotNull(builder.RuntimeHeadSource);
    //        Assert.IsNotNull(builder.RuntimeBodySource);

    //        // ASP.NET MVC related values should not be null
    //        Assert.IsNotNull(builder.ControllerCodeSource);
    //        Assert.IsNotNull(builder.ViewCodeSource);
    //        Assert.IsNotNull(builder.ModelCodeSource);
            
    //        // HTML related value should be null
    //        Assert.IsNull(builder.HtmlSource);
    //    }


    //}
}
