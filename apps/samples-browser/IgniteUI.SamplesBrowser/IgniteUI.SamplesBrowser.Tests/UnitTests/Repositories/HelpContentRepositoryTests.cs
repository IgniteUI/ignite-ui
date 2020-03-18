using IgniteUI.SamplesBrowser.Tests.UnitTests.Helpers;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Xml.Linq;

namespace IgniteUI.SamplesBrowser.Tests.UnitTests.Metadata
{
    //[TestClass]
    //public class HelpContentRepositoryTests
    //{
    //    [TestMethod]
    //    public void HelpContentRepositoryInstantiateAndVerifyInitialValues()
    //    {
    //        HelpContentRepository repository = new HelpContentRepository(new MockAppUrlHelper());

    //        Assert.IsNotNull(repository);
    //        Assert.AreEqual(TestHelper.HelpContentTestFile, repository.XmlFile);
    //        Assert.AreEqual(TestHelper.CultureEN, repository.Culture);
    //        Assert.IsFalse(repository.IsValid);
    //        Assert.IsNull(repository.Xml);
    //    }

    //    [TestMethod]
    //    public void HelpContentRepositoryInitializeAndVerifyValues()
    //    {
    //        HelpContentRepository repository = TestHelper.CreateAndInitializeHelpContentRepository();

    //        Assert.IsTrue(repository.IsValid);
    //        Assert.IsNotNull(repository.Xml);
    //    }

    //    [TestMethod]
    //    public void HelpContentRepositoryVerifyHelpContentFromGet()
    //    {
    //        HelpContentRepository repository = TestHelper.CreateAndInitializeHelpContentRepository();
    //        HelpContent helpContent = repository.Get();

    //        Assert.IsNull(helpContent.Title);
    //        Assert.IsFalse(helpContent.HasTitle);
    //        Assert.AreEqual(2, helpContent.ChildHelpElements.Count());

    //        HelpSection firstChildSection = helpContent.ChildHelpElements.ElementAt(0) as HelpSection;
    //        HelpBlock firstChildSectionSecondChildBlock = firstChildSection.ChildHelpElements.ElementAt(1) as HelpBlock;

    //        Assert.AreEqual(typeof(HelpCodeExample), firstChildSection.ChildHelpElements.ElementAt(0).GetType());
    //        Assert.AreEqual(typeof(HelpBlock), firstChildSectionSecondChildBlock.GetType());
    //        Assert.IsTrue(firstChildSectionSecondChildBlock.HasTitle);
    //        Assert.AreEqual(1, firstChildSectionSecondChildBlock.ChildHelpElements.Count());
    //        Assert.AreEqual(typeof(HelpHtmlContent), firstChildSectionSecondChildBlock.ChildHelpElements.ElementAt(0).GetType());
    //    }

    //    [TestMethod]
    //    public void HelpContentRepositoryVerifyHelpSectionFromGet()
    //    {
    //        HelpContentRepository repository = TestHelper.CreateAndInitializeHelpContentRepository();
    //        HelpContent helpContent = repository.Get();

    //        HelpSection helpSectionFirstChild = helpContent.ChildHelpElements.ElementAt(0) as HelpSection;
    //        string helpSectionFirstChildTitle = "Ignite UI for jQuery Boilerplate - jQuery UI";

    //        Assert.IsNotNull(helpSectionFirstChild);
    //        Assert.AreEqual(2, helpSectionFirstChild.ChildHelpElements.Count());
    //        Assert.AreEqual(helpSectionFirstChildTitle, helpSectionFirstChild.Title);
    //        Assert.IsTrue(helpSectionFirstChild.HasTitle);
    //    }

    //    [TestMethod]
    //    public void HelpContentRepositoryVerifyCodeExampleParsing()
    //    {
    //        HelpContentRepository repository = TestHelper.CreateAndInitializeHelpContentRepository();
    //        HelpContent helpContent = repository.Get();

            
    //        string codeExampleControlPathID = "help-jqui-code-examples";
    //        string codeExample1Desc = "\n      \nThe boilerplate is a template which includes all of the required dependencies for Ignite UI for jQuery jQuery UI-based controls. \nAll of the required JavaScript and CSS is referenced from CDNs making it easy for you to get started with Ignite UI for jQuery.\n      \n    ";
    //        string codeExample1SamplePathID = "ignite-ui-boilerplate-jquery-ui";
    //        string codeExample2SamplePathID = "getting-started-grid-and-chart";

    //        var helpSection1 = helpContent.ChildHelpElements.ElementAt(0) as HelpSection;
    //        var helpSection2 = helpContent.ChildHelpElements.ElementAt(1) as HelpSection;

    //        var codeExample1 = helpSection1.ChildHelpElements.ElementAt(0) as HelpCodeExample;
    //        var codeExample2 = helpSection2.ChildHelpElements.ElementAt(0) as HelpCodeExample;

    //        Assert.AreEqual(true, codeExample1.HasFullSampleCode);
    //        Assert.AreEqual(false, codeExample1.HasRunningSample);
    //        Assert.AreEqual(false, codeExample1.HasTabbedSampleCode);
    //        Assert.AreEqual(Expansion.None, codeExample1.FullSampleCodeExpansion);
    //        Assert.AreEqual(codeExample1Desc, codeExample1.Description);
    //        Assert.AreEqual(codeExample1SamplePathID, codeExample1.SamplePathID);
    //        Assert.AreEqual(codeExampleControlPathID, codeExample1.ControlPathID);

    //        Assert.AreEqual(true, codeExample2.HasFullSampleCode);
    //        Assert.AreEqual(true, codeExample2.HasRunningSample);
    //        Assert.AreEqual(true, codeExample2.HasTabbedSampleCode);
    //        Assert.AreEqual(Expansion.Collapsed, codeExample2.FullSampleCodeExpansion);
    //        Assert.AreEqual(null, codeExample2.Description);
    //        Assert.AreEqual(codeExample2SamplePathID, codeExample2.SamplePathID);
    //        Assert.AreEqual(codeExampleControlPathID, codeExample2.ControlPathID);
    //    }
    //}
}
