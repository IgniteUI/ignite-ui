using System;
using System.Collections.Generic;
using System.IO;
using System.IO.Compression;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Infragistics.ScriptCombiner.Application;
using Infragistics.ScriptCombiner.Application.Combining;
using Infragistics.ScriptCombiner.Application.Products;
using Infragistics.ScriptCombiner.Tests.Fixtures;
using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.Logging.Abstractions;
using Microsoft.Extensions.Options;
using Microsoft.VisualStudio.TestTools.UnitTesting;

namespace Infragistics.ScriptCombiner.Tests.UnitTests
{
    /// <summary>
    /// The loader's catalog, a module's AMD wrapper, the style sheet cleanup, and the combined download: the widgets with
    /// their parents and dependencies in order, one UMD wrapper, the watermark only in trial builds, the zip's layout.
    /// </summary>
    [TestClass]
    public class CombiningTests
    {
        private static Descriptions _descriptions;

        [ClassInitialize]
        public static void LoadDescriptions(TestContext context)
        {
            _descriptions = LoaderParser.LoadDescriptions(Stores.AppContentRoot());
        }

        private static Catalog Parse(string language = "en")
        {
            return LoaderParser.Parse(ProductFixture.Loader("25.1.3"), _descriptions, language);
        }

        [TestMethod]
        public void TheLoaderGivesGroupsWidgetsAndDependencies()
        {
            Catalog catalog = Parse();

            Assert.AreEqual("25.1.3", catalog.LoaderVersion);
            CollectionAssert.AreEqual(new[] { "Framework", "Grid", "Miscellaneous" }, catalog.Groups.Select(g => g.Key).ToArray());
            CollectionAssert.AreEqual(new[] { "igDataSource", "igUtil" }, catalog.Groups[0].Value.Keys.ToArray());
            CollectionAssert.AreEqual(new[] { "igGrid" }, catalog.Groups[1].Value.Keys.ToArray());
            // internal widgets, without a group, go to the last group, hidden
            CollectionAssert.AreEqual(new[] { "igRating", "regional", "theme" }, catalog.Groups[2].Value.Keys.ToArray());
            Assert.IsTrue(catalog.Widgets["regional"].Hidden);
            Assert.IsFalse(catalog.Widgets["igRating"].Hidden);

            Widget grid = catalog.Widgets["igGrid"];
            Assert.AreEqual(ProductFixture.Grid, grid.Index);
            Assert.AreEqual("Grid", grid.Label);
            Assert.AreEqual("Component that allows rating items from a given range.", catalog.Widgets["igRating"].Description, "from descriptions.xml");
            CollectionAssert.AreEqual(new[] { "$path$/modules/infragistics.ui.grid.framework.js" }, grid.Scripts);
            CollectionAssert.AreEqual(new[] { "$localePath$/infragistics.ui.grid-$locale$.js" }, grid.Locale);
            CollectionAssert.AreEqual(new[] { "igUtil", "regional", "igDataSource" }, grid.Dependencies);

            Widget paging = grid.Children["Paging"];
            Assert.AreSame(paging, catalog.ByIndex[ProductFixture.Paging]);
            Assert.AreEqual("igGrid_Paging", paging.Name);
            Assert.AreEqual("igGrid", paging.Parent);
            CollectionAssert.AreEqual(new[] { "igUtil", "regional", "igDataSource", "igGrid" }, paging.Dependencies, "the dependencies' own dependencies first");
            Assert.AreEqual("igGrid,igDataSource,regional,igUtil", paging.GetDependencyIds());

            CollectionAssert.AreEqual(new[] { "$localePath$/regional/infragistics.ui.regional-$regional$.js" }, catalog.Widgets["regional"].Locale);
        }

        [TestMethod]
        public void JapaneseGroupNamesAndDescriptions()
        {
            Catalog catalog = Parse("ja");
            CollectionAssert.AreEqual(new[] { "フレームワーク", "グリッド", "その他" }, catalog.Groups.Select(g => g.Key).ToArray());
            Assert.AreEqual("指定された範囲内で項目の評価を可能にするコンポーネントです。", catalog.Widgets["igRating"].Description);
        }

        [TestMethod]
        public void AnUnexpectedLoaderGivesNoCatalog()
        {
            Assert.IsNull(LoaderParser.Parse("", _descriptions, "en"));
            Assert.IsNull(LoaderParser.Parse("(function($){$.ig.loader=function(){}})(jQuery);", _descriptions, "en"));
            Assert.IsNull(LoaderParser.GetLoaderVersion("/*!@license Infragistics.Web.Loader <build_number>\n*/"));
        }

        [TestMethod]
        public void TheSelectionComesWithParentsAndDependenciesInOrder()
        {
            Catalog catalog = Parse();
            List<Widget> widgets = CustomBuildService.OrderedSelection(catalog, new Selection { WidgetIndexes = new[] { ProductFixture.Paging } });
            CollectionAssert.AreEqual(new[] { "igUtil", "regional", "igDataSource", "igGrid", "igGrid_Paging" }, widgets.Select(w => w.Name).ToArray());

            widgets = CustomBuildService.OrderedSelection(catalog, new Selection { WidgetIndexes = new[] { ProductFixture.Rating, 9999 } });
            CollectionAssert.AreEqual(new[] { "igUtil", "igRating" }, widgets.Select(w => w.Name).ToArray(), "unknown indexes are ignored");
        }

        [TestMethod]
        public void AModuleLosesItsAmdWrapperAndKeepsItsWatermark()
        {
            using var folder = new TemporaryFolder();
            string licensed = Path.Combine(folder.Path, "licensed.js");
            string trial = Path.Combine(folder.Path, "trial.js");
            File.WriteAllText(licensed, ProductFixture.Module("grid", "25.1.3", trial: false));
            File.WriteAllText(trial, ProductFixture.Module("grid", "25.1.3", trial: true));

            string module = ProductFiles.ReadModule(licensed);
            StringAssert.Contains(module, "(function ($) {$.ig=$.ig||{};$.ig[\"grid\"]=\"25.1.3\";return $})($);");
            Assert.IsFalse(module.Contains("define(", StringComparison.Ordinal));
            Assert.IsFalse(module.Contains("igtrialwatermark", StringComparison.Ordinal));

            module = ProductFiles.ReadModule(trial);
            StringAssert.Contains(module, "return $})($);");
            StringAssert.EndsWith(module, ".addClass(\"ui-igtrialwatermark\")})});");
            Assert.IsFalse(module.Contains("define(\"watermark\"", StringComparison.Ordinal), "the watermark gets the pre-17.2 wrapper, as before");

            Assert.AreEqual("", ProductFiles.ReadModule(Path.Combine(folder.Path, "missing.js")));
            Assert.AreEqual("", ProductFiles.ReadModule(null));
        }

        [TestMethod]
        public void StyleSheetsAreMadeSmaller()
        {
            Assert.AreEqual(".ui-iggrid{background:url(images/grid.png);}.a{color:red;}",
                ProductFiles.CleanCss("/* grid */\n.ui-iggrid {\n  background: url(../images/grid.png);\n}\n.a { color : red; }\n"));
        }

        private sealed class Builder : IDisposable
        {
            private readonly TemporaryFolder _cache = new TemporaryFolder();

            public Builder()
            {
                Store = Stores.Create(_cache.Path, null, new[] { "en", "ja" },
                    new FixtureFeed(ProductFlavor.Trial, "24.2.20", "25.1.3"), new FixtureFeed(ProductFlavor.Licensed, "24.2.21", "25.1.4"));
                Store.RefreshAsync(CancellationToken.None).GetAwaiter().GetResult();
                Service = new CustomBuildService(Store, Stores.Paths(_cache.Path), Options.Create(new ScriptCombinerOptions()),
                    new FakeEnvironment(Stores.AppContentRoot()), new MemoryCache(new MemoryCacheOptions()), NullLogger<CustomBuildService>.Instance);
            }

            public ProductPackageStore Store { get; }
            public CustomBuildService Service { get; }

            public void Dispose() => _cache.Dispose();
        }

        private static Dictionary<string, string> ReadZip(string path)
        {
            using ZipArchive zip = ZipFile.OpenRead(path);
            return zip.Entries.ToDictionary(e => e.FullName, e =>
            {
                using var reader = new StreamReader(e.Open());
                return reader.ReadToEnd();
            });
        }

        [TestMethod]
        public async Task ATrialDownloadIsCombinedInDependencyOrder()
        {
            using var builder = new Builder();
            var selection = Selection.Parse($",{ProductFixture.Paging},metro:de:t:0:25.1.3");

            BuiltDownload download = await builder.Service.BuildAsync(new BuildRequest { Flavor = ProductFlavor.Trial, Language = "en", Version = "25.1.3", Selection = selection }, CancellationToken.None);

            Assert.AreEqual("igniteui.25.1.3.custom.zip", download.FileName);
            Dictionary<string, string> zip = ReadZip(download.Path);
            CollectionAssert.AreEquivalent(new[]
            {
                "infragistics.js", "css/structure/infragistics.css", "css/structure/images/grid.png", "css/structure/fonts/icons.woff",
                "css/themes/metro/infragistics.theme.css",
            }, zip.Keys.ToArray());

            string js = zip["infragistics.js"];
            StringAssert.StartsWith(js, "(function(factory){if(typeof define===\"function\"&&define.amd){define([\"jquery\",\"jquery-ui\"],factory)}else{factory(jQuery)}})(function($){");
            StringAssert.EndsWith(js, "});");
            string[] order = { "util-de", "regional-de", "grid-de", "util", "datasource", "grid", "paging" };
            int[] positions = order.Select(m => js.IndexOf(ProductFixture.Marker(m), StringComparison.Ordinal)).ToArray();
            Assert.IsTrue(positions.All(p => p >= 0), "every file is in: " + string.Join(", ", positions));
            CollectionAssert.AreEqual(positions.OrderBy(p => p).ToArray(), positions, "locale files first, then the modules in dependency order");
            Assert.IsFalse(js.Contains(ProductFixture.Marker("rating"), StringComparison.Ordinal));
            Assert.IsFalse(js.Contains("define([\"jquery\",\"jquery-ui\"],factory)}else{return", StringComparison.Ordinal), "no module keeps its AMD wrapper");
            Assert.AreEqual(4, CountOf(js, "ui-igtrialwatermark"), "the trial modules keep their watermark");

            Assert.AreEqual(".ui-iggrid{background:url(images/grid.png);}.ui-iggrid-paging{color:red;}", zip["css/structure/infragistics.css"]);
        }

        [TestMethod]
        public async Task ALicensedDownloadHasNoWatermark()
        {
            using var builder = new Builder();
            var selection = Selection.Parse($",{ProductFixture.Grid},none:en:r:0:25.1.4");

            BuiltDownload download = await builder.Service.BuildAsync(new BuildRequest { Flavor = ProductFlavor.Licensed, Language = "en", Version = "25.1.4", Selection = selection }, CancellationToken.None);

            Dictionary<string, string> zip = ReadZip(download.Path);
            Assert.IsFalse(zip["infragistics.js"].Contains("igtrialwatermark", StringComparison.Ordinal));
            StringAssert.Contains(zip["infragistics.js"], ProductFixture.Marker("util-en"), "the English locale files are part of the download");
            Assert.IsFalse(zip.Keys.Any(k => k.StartsWith("css/themes/", StringComparison.Ordinal)), "theme \"none\"");
        }

        [TestMethod]
        public async Task OnlyOfferedVersionsOfTheRightFlavorAreBuilt()
        {
            using var builder = new Builder();
            // 24.2.20: the trial offers its newest version only
            foreach ((ProductFlavor flavor, string version) in new[] { (ProductFlavor.Trial, "25.1.4"), (ProductFlavor.Licensed, "25.1.3"), (ProductFlavor.Trial, "../../25.1.3"), (ProductFlavor.Trial, "25.1.2"), (ProductFlavor.Trial, "24.2.20") })
            {
                var selection = new Selection { WidgetIndexes = new[] { ProductFixture.Grid }, Version = version };
                Assert.IsNull(await builder.Service.BuildAsync(new BuildRequest { Flavor = flavor, Language = "en", Version = version, Selection = selection }, CancellationToken.None), $"{flavor} {version}");
                Assert.IsNull(builder.Service.GetFileList(flavor, "en", version, selection), $"{flavor} {version}");
            }
        }

        [TestMethod]
        public async Task TheSameSelectionIsBuiltOnce()
        {
            using var builder = new Builder();
            var first = new BuildRequest { Flavor = ProductFlavor.Licensed, Language = "en", Version = "25.1.4", Selection = Selection.Parse(",4,5,infragistics:en:r:0:25.1.4") };
            var same = new BuildRequest { Flavor = ProductFlavor.Licensed, Language = "en", Version = "25.1.4", Selection = Selection.Parse(",5,4,infragistics:en:t:0:25.1.4") };
            var otherVersion = new BuildRequest { Flavor = ProductFlavor.Licensed, Language = "en", Version = "24.2.21", Selection = Selection.Parse(",4,5,infragistics:en:r:0:24.2.21") };
            var otherLanguage = new BuildRequest { Flavor = ProductFlavor.Licensed, Language = "ja", Version = "25.1.4", Selection = first.Selection };

            string path = (await builder.Service.BuildAsync(first, CancellationToken.None)).Path;
            DateTime written = File.GetLastWriteTimeUtc(path);
            Assert.AreEqual(path, (await builder.Service.BuildAsync(same, CancellationToken.None)).Path);
            Assert.AreEqual(written, File.GetLastWriteTimeUtc(path));
            Assert.AreNotEqual(path, (await builder.Service.BuildAsync(otherVersion, CancellationToken.None)).Path);
            Assert.AreNotEqual(path, (await builder.Service.BuildAsync(otherLanguage, CancellationToken.None)).Path);
        }

        [TestMethod]
        public void TheFileListShowsWhatTheDownloadHas()
        {
            using var builder = new Builder();

            FileList english = builder.Service.GetFileList(ProductFlavor.Trial, "en", "25.1.3", Selection.Parse($",{ProductFixture.Paging},metro:en:t:0:25.1.3"));
            CollectionAssert.AreEqual(new[]
            {
                "$path$/modules/infragistics.util.js", "$path$/modules/infragistics.datasource.js",
                "$path$/modules/infragistics.ui.grid.framework.js", "$path$/modules/infragistics.ui.grid.paging.js",
            }, english.Scripts.ToArray());
            CollectionAssert.AreEqual(new[]
            {
                "$path$/themes/metro/infragistics.theme.css", "$path$/structure/modules/infragistics.ui.grid.css",
                "$path$/structure/modules/infragistics.ui.grid.paging.css",
            }, english.Css.ToArray());

            FileList japanese = builder.Service.GetFileList(ProductFlavor.Trial, "en", "25.1.3", Selection.Parse($",{ProductFixture.Grid},bootstrap4:ja:t:0:25.1.3"));
            CollectionAssert.AreEqual(new[]
            {
                "$localePath$/infragistics.util-$locale$.js", "$path$/modules/infragistics.util.js",
                "$localePath$/regional/infragistics.ui.regional-$regional$.js", "$path$/modules/infragistics.datasource.js",
                "$localePath$/infragistics.ui.grid-$locale$.js", "$path$/modules/infragistics.ui.grid.framework.js",
            }, japanese.Scripts.ToArray());
            Assert.AreEqual("$path$/themes/bootstrap4/default/infragistics.theme.css", japanese.Css[0]);
        }

        private static int CountOf(string text, string value)
        {
            int count = 0;
            for (int i = text.IndexOf(value, StringComparison.Ordinal); i >= 0; i = text.IndexOf(value, i + value.Length, StringComparison.Ordinal))
                count++;
            return count;
        }
    }
}
