using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace IgniteUI.SamplesBrowser.Tests.UnitTests.Entities
{
    [TestClass]
    public class HtmlSampleCodeTests
    {
        [TestMethod]
        public void HtmlSampleCodeInsantiateAndVerifyInitialValues()
        {
            var code = new SampleCode();

            Assert.IsNull(code.RunningSampleBody);
            Assert.IsNull(code.RunningSampleHead);
            Assert.IsNull(code.FullHtml);
            Assert.IsNull(code.Html);
            Assert.IsNull(code.JavaScript);
            Assert.IsNull(code.Css);
            Assert.IsNull(code.Data);
        }
    }
}
