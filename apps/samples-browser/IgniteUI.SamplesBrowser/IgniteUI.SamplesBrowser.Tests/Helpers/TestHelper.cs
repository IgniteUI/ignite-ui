using IgniteUI.SamplesBrowser.Application.Model;
using IgniteUI.SamplesBrowser.Tests.UnitTests.Helpers;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories;
using System.IO;
using System.Reflection;

namespace IgniteUI.SamplesBrowser.Tests.UnitTests.Helpers
{
    internal class TestHelper
    {

        internal const string TestNode = "TestNode";
        internal const string TestValue = "TestValue";
        internal const string EmptyNode = "EmptyNode";
        internal const string TestAttribute = "TestAttribute";
        internal const string TestAttributeValue = "TestAttributeValue";
        internal const string CultureEN = "en";
        internal const string LongCulture = "en-us";
        internal const string NonExistentFile = "Q:\\garbage\\file\\path.xml";
        internal const string GarbageString = "Garbage";
        internal const string TestComponentPath = "test-component";
        internal const string TestMobileComponentPath = "test-mobile-component";
        internal const string TestFilesDirectoryName = "TestFiles";
        internal const string TestAspNetMvcRedirectSampleMetadataPath = "test-aspnet-mvc-redirect-sample";
        internal const string TestHtmlResponsiveSampleMetadataPath = "test-html-responsive-sample";
        internal const string TestAspNetMvcRedirectWithMetadataReuseSampleMetadataPath = "test-aspnet-mvc-redirect-with-reuse-sample";
        internal const string TestSampleMetadataRedirectBadBool = "test-sample-redirect-bad-bool";
        internal const string TestSampleMetadataNew = "test-sample-new";
        internal const string TestSampleMetadataUpdated = "test-sample-updated";
        internal const string TestSampleMetadataCtp = "test-sample-ctp";
        internal const string TestSampleAspNetMvc = "test-sample-aspnet-mvc";
        internal const string TestSampleMobile = "test-mobile-sample";
        internal const string DataFile = "test-data-file";
        internal const string JsFile = "test-js";
        internal const string HelpContentTestFile = "TestFiles\\App_Data\\metadata\\getting-started.xml";

        //internal static ComponentMetadata CreateAndInitializeComponentMetadata()
        //{
        //    var fileHelper = new MockFileSystemHelper();
        //    return MetadataFactory.ComponentMetadata(TestComponentPath, TestHelper.CultureEN, fileHelper);
        //}

        //internal static SampleMetadata CreateSampleMetadata(string testSampleMetadataFileName)
        //{
        //    ComponentMetadata cmd = CreateAndInitializeComponentMetadata();
        //    SampleMetadata smd = new SampleMetadata(testSampleMetadataFileName, cmd, cmd.FileSystem);
        //    return smd;
        //}

        //internal static SampleMetadata CreateMobileSampleMetadata()
        //{
        //    ComponentMetadata cmd = CreateAndInitializeMobileComponentMetadata();
        //    SampleMetadata smd = new SampleMetadata(TestSampleMobile, cmd, cmd.FileSystem);
        //    smd.Initialize();

        //    return smd;
        //}

        //internal static SampleMetadata CreateAndInitializeSampleMetadata(string testSampleMetadataFileName = TestHtmlResponsiveSampleMetadataPath)
        //{
        //    SampleMetadata md = CreateSampleMetadata(testSampleMetadataFileName);
        //    md.Initialize();
        //    return md;
        //}

        //internal static ComponentMetadata CreateAndInitializeMobileComponentMetadata()
        //{
        //    var fileHelper = new MockFileSystemHelper();
        //    return MetadataFactory.ComponentMetadata(TestMobileComponentPath, TestHelper.CultureEN, fileHelper);
        //}

        //internal static SampleSourceCodeRepository CreateSourceBuilder(string testSampleMetadataPath = TestHelper.TestHtmlResponsiveSampleMetadataPath)
        //{
        //    MockAppUrlHelper urlHelper = new MockAppUrlHelper();
        //    SampleMetadata sampleMetadata = TestHelper.CreateAndInitializeSampleMetadata(testSampleMetadataPath);           

        //    SampleSourceBuilder builder = new MockSampleSourceBuilder(sampleMetadata, urlHelper);

        //    return builder;
        //}

        //internal static SampleSourceBuilder CreateMobileSourceBuilder()
        //{
        //    MockAppUrlHelper urlHelper = new MockAppUrlHelper();
        //    SampleMetadata sampleMetadata = TestHelper.CreateMobileSampleMetadata();

        //    SampleSourceBuilder builder = new MockSampleSourceBuilder(sampleMetadata, urlHelper);

        //    return builder;
        //}

        //internal static HelpContentRepository CreateAndInitializeHelpContentRepository()
        //{
        //    MockFileSystemHelper files = new MockFileSystemHelper();
        //    var metadata = new HelpContentRepository(files.GettingStartedHelpXml, TestHelper.CultureEN, 
        //        new MockFileSystemHelper(), new MockAppUrlHelper());
        //    metadata.Initialize();
        //    return metadata;
        //}
    }
}
