using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using System.Linq;

namespace IgniteUI.SamplesBrowser.Tests.UnitTests.Metadata
{
    [TestClass]
    public class HelpContentTests
    {
        [TestMethod]
        public void HelpContentInstantiateAndVerifyInitialValues()
        {
            var element = new HelpContent();

            Assert.IsNotNull(element.ChildHelpElements);
            Assert.IsNull(element.Title);
            Assert.IsFalse(element.HasTitle);
            Assert.AreEqual(0, element.ChildHelpElements.Count());
        }

        [TestMethod]
        public void HelpContentAddChildren()
        {
            var helpContent = new HelpContent();
            var paragraph = new HelpHtmlContent();
            helpContent.AddChildHelpElement(paragraph);

            Assert.AreEqual(1, helpContent.ChildHelpElements.Count());
            Assert.AreSame(paragraph, helpContent.ChildHelpElements.First());
        }
    }
}
