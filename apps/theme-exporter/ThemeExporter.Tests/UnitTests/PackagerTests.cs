using System;
using System.Collections.Generic;
using System.IO;
using System.IO.Compression;
using System.Linq;
using System.Text;
using Infragistics.ThemeExporter.Application.Themes;
using Infragistics.ThemeExporter.Tests.Fixtures;
using Microsoft.VisualStudio.TestTools.UnitTesting;

namespace Infragistics.ThemeExporter.Tests.UnitTests
{
    /// <summary>The downloads: the MVC 5 app's contents and names, for a starter theme and for customized variables.</summary>
    [TestClass]
    public class PackagerTests
    {
        private static Dictionary<string, byte[]> Entries(byte[] zip)
        {
            using var archive = new ZipArchive(new MemoryStream(zip));
            return archive.Entries.ToDictionary(e => e.FullName, e =>
            {
                using var output = new MemoryStream();
                using (Stream input = e.Open())
                    input.CopyTo(output);
                return output.ToArray();
            });
        }

        private static string Text(byte[] bytes) => new StreamReader(new MemoryStream(bytes), Encoding.UTF8, true).ReadToEnd();

        [TestMethod]
        public void AStarterThemeIsTheProducts()
        {
            var packager = new ThemePackager(Product.Themes);
            string folder = Product.Themes.ThemeFolder("yeti");

            ThemeDownload css = packager.Starter("yeti", DownloadKind.Css);
            Assert.AreEqual("infragistics.theme.yeti.css", css.FileName);
            Assert.AreEqual("text/css", css.ContentType);
            CollectionAssert.AreEqual(File.ReadAllBytes(Path.Combine(folder, "infragistics.theme.css")), css.Content);

            ThemeDownload theme = packager.Starter("yeti", DownloadKind.Theme);
            Assert.AreEqual("infragistics.theme.yeti.zip", theme.FileName);
            Dictionary<string, byte[]> entries = Entries(theme.Content);
            int files = Directory.GetFiles(folder, "*", SearchOption.AllDirectories).Length;
            Assert.AreEqual(files, entries.Count, "the whole theme folder");
            CollectionAssert.AreEqual(File.ReadAllBytes(Path.Combine(folder, "variables.less")), entries["variables.less"]);
            Assert.IsTrue(entries.Keys.Any(k => k.StartsWith("images/", StringComparison.Ordinal)));
            Assert.IsTrue(entries.Keys.Any(k => k.StartsWith("modules/", StringComparison.Ordinal)));

            ThemeDownload less = packager.Starter("yeti", DownloadKind.Less);
            Assert.AreEqual("infragistics.LESS.yeti.zip", less.FileName);
            entries = Entries(less.Content);
            CollectionAssert.AreEquivalent(ProductThemes.LessFiles, entries.Keys.Where(k => !k.StartsWith("modules/", StringComparison.Ordinal)).ToArray());
            Assert.AreEqual(Directory.GetFiles(Path.Combine(folder, "modules"), "*", SearchOption.AllDirectories).Length, entries.Keys.Count(k => k.StartsWith("modules/", StringComparison.Ordinal)));
        }

        [TestMethod]
        public void ACustomizedThemeHasTheVisitorsVariablesAndCss()
        {
            var packager = new ThemePackager(Product.Themes);
            const string variables = "//== Colors\r\n@brand-primary: #ff00aa;\r\n";
            const string css = ".x{color:#ff00aa}";

            ThemeDownload theme = packager.Custom("superhero", variables, css, DownloadKind.Theme);
            Assert.AreEqual("infragistics.theme.superhero.zip", theme.FileName);
            Dictionary<string, byte[]> entries = Entries(theme.Content);
            Assert.AreEqual(variables, Text(entries["variables.less"]));
            Assert.AreEqual(css, Text(entries["infragistics.theme.css"]));

            ThemeDownload less = packager.Custom(ProductThemes.CustomTheme, variables, css, DownloadKind.Less);
            Assert.AreEqual("infragistics.LESS.custom.zip", less.FileName);
            Assert.AreEqual(variables, Text(Entries(less.Content)["variables.less"]));

            ThemeDownload cssDownload = packager.Custom(ProductThemes.CustomTheme, variables, css, DownloadKind.Css);
            Assert.AreEqual("infragistics.theme.custom.css", cssDownload.FileName);
            Assert.AreEqual(css, Text(cssDownload.Content));
            Assert.AreEqual((byte)'.', cssDownload.Content[0], "UTF-8 without a byte order mark, as the MVC 5 app wrote it");
        }

        [TestMethod]
        public void OnlyTheFourThemesHaveFolders()
        {
            foreach (string name in new[] { "custom", "../default", "bootstrap4", "", null })
                Assert.ThrowsExactly<ArgumentException>(() => Product.Themes.ThemeFolder(name), name ?? "null");
        }
    }
}
