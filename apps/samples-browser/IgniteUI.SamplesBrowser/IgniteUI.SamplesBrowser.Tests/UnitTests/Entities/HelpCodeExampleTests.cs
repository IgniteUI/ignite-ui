using IgniteUI.SamplesBrowser.Application.Model;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Enums;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace IgniteUI.SamplesBrowser.Tests.UnitTests.Metadata
{
    [TestClass]
    public class HelpCodeExampleTests
    {
        [TestMethod]
        public void HelpCodeExampleMetadataInstantiateAndVerifyValues()
        {
            var codeExample = new HelpCodeExample();

            Assert.IsNull(codeExample.Description);            
        }
    }
}
