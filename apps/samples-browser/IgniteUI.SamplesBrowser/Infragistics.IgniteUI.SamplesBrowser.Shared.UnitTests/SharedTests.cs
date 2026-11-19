using System.IO;
using System.Runtime.Caching;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Util;
using Microsoft.VisualStudio.TestTools.UnitTesting;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.UnitTests
{
    [TestClass]
    public class SharedTests
    {
        /// <summary>/js/all.js and /css/all.css: the files joined in order, missing ones skipped, kept in the cache.</summary>
        [TestMethod]
        public void ResourceCombinerJoinsAndCachesFiles()
        {
            string dir = Path.Combine(Path.GetTempPath(), "samples-browser-tests-" + Path.GetRandomFileName());
            Directory.CreateDirectory(dir);
            try
            {
                string a = Path.Combine(dir, "a.js"), b = Path.Combine(dir, "b.js");
                File.WriteAllText(a, "var a;");
                File.WriteAllText(b, "var b;");
                using var cache = new MemoryCache("test");
                var combiner = new ResourceCombiner(null);

                string combined = combiner.GenerateCombinedResource(new[] { a, Path.Combine(dir, "missing.js"), b }, cache, "all.js");

                Assert.AreEqual("var a;" + System.Environment.NewLine + "var b;" + System.Environment.NewLine, combined);
                Assert.AreEqual(combined, combiner.GetCachedOuput("all.js", cache));
            }
            finally
            {
                Directory.Delete(dir, true);
            }
        }

        /// <summary>The element ids of a sample's code viewer, as sb.js expects them ("gridPagingFullHtml").</summary>
        [TestMethod]
        public void SampleCodeIdsAreCamelCased()
        {
            var code = new SampleCode { ControlPathID = "hierarchical-grid", SamplePathID = "load-on-demand" };
            Assert.AreEqual("hierarchicalGridLoadOnDemand", code.RunningSampleID);
            Assert.AreEqual("hierarchicalGridLoadOnDemandFullHtml", code.FullHtmlCodeID);
        }
    }
}
