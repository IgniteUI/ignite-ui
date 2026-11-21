using System.IO;
using System.Linq;
using Infragistics.ScriptCombiner.Application.Combining;
using Infragistics.ScriptCombiner.Application.Packages;
using Infragistics.ScriptCombiner.Tests.Fixtures;
using Microsoft.VisualStudio.TestTools.UnitTesting;

namespace Infragistics.ScriptCombiner.Tests.UnitTests
{
    /// <summary>Versions, the page's UserValue, and the paths built from what a request or an archive says.</summary>
    [TestClass]
    public class ParsingTests
    {
        [TestMethod]
        public void OnlyReleaseVersionsParse()
        {
            Assert.AreEqual("25.1.3", ProductVersion.TryParse("25.1.3").Text);
            Assert.AreEqual("25.1", ProductVersion.TryParse("25.1.3").Volume);
            foreach (string text in new[] { null, "", "25.1", "25.1.3-beta1", "v25.1.3", " 25.1.3", "25.1.3.4", "25.1.x", "../25.1.3" })
                Assert.IsNull(ProductVersion.TryParse(text), text ?? "null");
        }

        [TestMethod]
        public void LatestPatchOfEveryVolumeFromTheOldestOn()
        {
            string[] versions = { "17.2.9", "18.1.5", "18.1.12", "25.1.2", "25.1.3", "24.2.20", "25.2.0-beta1", "nonsense", "24.2.3" };
            var latest = ProductVersion.LatestPatches(versions, ProductVersion.ParseVolume("18.1"));
            // newest first; 18.1.12 is newer than 18.1.5 (numbers, not text)
            CollectionAssert.AreEqual(new[] { "25.1.3", "24.2.20", "18.1.12" }, latest.Select(v => v.Text).ToArray());
        }

        [TestMethod]
        public void UserValueParses()
        {
            Selection selection = Selection.Parse(",4,5,metro:ja:r:0:25.1.3");
            CollectionAssert.AreEqual(new[] { 4, 5 }, selection.WidgetIndexes.ToArray());
            Assert.AreEqual("metro", selection.Theme);
            Assert.AreEqual("ja", selection.Locale);
            Assert.AreEqual("25.1.3", selection.Version);
            Assert.IsFalse(selection.VersionChanged);

            selection = Selection.Parse(",6,infragistics:en:t:0:24.2.20:vchange");
            Assert.IsTrue(selection.VersionChanged);
            Assert.AreEqual("24.2.20", selection.Version);

            selection = Selection.Parse("infragistics:en:t:0:25.1.3");
            Assert.AreEqual(0, selection.WidgetIndexes.Count);
            Assert.AreEqual("25.1.3", selection.Version);
        }

        [TestMethod]
        public void MalformedUserValuesAreIgnoredNotThrown()
        {
            Assert.AreEqual(0, Selection.Parse(null).WidgetIndexes.Count);
            Assert.IsNull(Selection.Parse("").Version);
            // only small non-negative numbers are widget indexes
            CollectionAssert.AreEqual(new[] { 3 }, Selection.Parse(",99999,abc,-1,3,+4, 5,infragistics:en:t:0:25.1.3").WidgetIndexes.ToArray());
            Assert.IsNull(Selection.Parse(",1,metro").Version);
        }

        [TestMethod]
        public void ThemesAndLocalesAreFromTheLists()
        {
            Assert.AreEqual("infragistics", Choices.Theme("../../etc"));
            Assert.AreEqual("metro", Choices.Theme("metro"));
            Assert.AreEqual("bootstrap4/default", Choices.ThemeFolder("bootstrap4"));
            Assert.AreEqual("bootstrap3/yeti", Choices.ThemeFolder("yeti"));
            Assert.IsNull(Choices.ThemeFolder("none"));
            Assert.AreEqual("ja", Choices.Locale("xx", "ja"));
            Assert.AreEqual("de", Choices.Locale("de", "en"));
        }

        [TestMethod]
        public void SafePathStaysInsideItsFolder()
        {
            using var folder = new TemporaryFolder();
            Assert.AreEqual(Path.Combine(folder.Path, "js", "modules", "a.js"), SafePath.Combine(folder.Path, "js/modules/a.js"));
            Assert.AreEqual(Path.Combine(folder.Path, "js", "a.js"), SafePath.Combine(folder.Path, "js\\a.js"));
            foreach (string path in new[] { null, "", "../x.js", "js/../../x.js", "js\\..\\..\\x.js", "/etc/passwd", "C:/Windows/x", "c:x", "./x.js", "js/./x.js", "a\0b" })
                Assert.IsNull(SafePath.Combine(folder.Path, path), path ?? "null");
        }
    }
}
