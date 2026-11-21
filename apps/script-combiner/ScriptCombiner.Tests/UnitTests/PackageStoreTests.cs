using System;
using System.IO;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Infragistics.ScriptCombiner.Application;
using Infragistics.ScriptCombiner.Application.Products;
using Infragistics.ScriptCombiner.Tests.Fixtures;
using Microsoft.VisualStudio.TestTools.UnitTesting;

namespace Infragistics.ScriptCombiner.Tests.UnitTests
{
    /// <summary>
    /// The package store: only fetched versions are offered, the latest patch of each volume from the oldest on for
    /// licensed users and of the newest volume for trial users; the newest volumes come first and make the instance
    /// ready; versions on disk survive a restart and a feed outage.
    /// </summary>
    [TestClass]
    public class PackageStoreTests
    {
        private static string[] Offered(ProductPackageStore store, ProductFlavor flavor, string language = "en")
        {
            return store.GetVersions(flavor, language).Select(v => v.Text).ToArray();
        }

        [TestMethod]
        public async Task OffersTheLatestPatchOfEachVolumeOnceFetched()
        {
            using var cache = new TemporaryFolder();
            var feed = new FixtureFeed(ProductFlavor.Licensed, "17.2.9", "18.1.12", "18.1.5", "24.2.20", "25.1.2", "25.1.3");
            ProductPackageStore store = Stores.Create(cache.Path, null, feed);

            Assert.AreEqual(0, Offered(store, ProductFlavor.Licensed).Length);
            Assert.IsFalse(store.IsReady);

            await store.RefreshAsync(CancellationToken.None);

            CollectionAssert.AreEqual(new[] { "25.1.3", "24.2.20", "18.1.12" }, Offered(store, ProductFlavor.Licensed));
            Assert.IsTrue(store.IsReady);
            CollectionAssert.AreEqual(new[] { "Licensed 25.1.3 en", "Licensed 24.2.20 en", "Licensed 18.1.12 en" }, feed.Extracted.ToArray(), "newest first, nothing else fetched");
            Assert.IsTrue(File.Exists(Path.Combine(store.GetPackageDirectory(ProductFlavor.Licensed, "en", "25.1.3"), "js", "infragistics.loader.js")));
        }

        [TestMethod]
        public async Task OnlyOfferedVersionsHaveAFolder()
        {
            using var cache = new TemporaryFolder();
            ProductPackageStore store = Stores.Create(cache.Path, null, new FixtureFeed(ProductFlavor.Trial, "25.1.2", "25.1.3"));
            await store.RefreshAsync(CancellationToken.None);

            Assert.IsNotNull(store.GetPackageDirectory(ProductFlavor.Trial, "en", "25.1.3"));
            foreach (string version in new[] { "25.1.2", "../25.1.3", "25.1.3/../../x", "", null })
                Assert.IsNull(store.GetPackageDirectory(ProductFlavor.Trial, "en", version), version ?? "null");
            Assert.IsNull(store.GetPackageDirectory(ProductFlavor.Licensed, "en", "25.1.3"), "a trial version is not a licensed one");
            Assert.IsNull(store.GetPackageDirectory(ProductFlavor.Trial, "ja", "25.1.3"), "a language that is not served");
        }

        [TestMethod]
        public async Task ABrokenVersionIsNotOffered()
        {
            using var cache = new TemporaryFolder();
            var feed = new FixtureFeed(ProductFlavor.Licensed, "24.2.20", "25.1.3");
            feed.Broken.Add("24.2.20");
            ProductPackageStore store = Stores.Create(cache.Path, null, feed);

            await store.RefreshAsync(CancellationToken.None);

            CollectionAssert.AreEqual(new[] { "25.1.3" }, Offered(store, ProductFlavor.Licensed));
            Assert.IsTrue(store.IsReady, "the newest volume is there");
            Assert.AreEqual(1, Directory.GetDirectories(Path.Combine(store.Root, "licensed", "en")).Length, "no half-written folder is left");
        }

        [TestMethod]
        public async Task NotReadyUntilTheNewestVolumeOfEveryFlavorAndLanguageIsFetched()
        {
            using var cache = new TemporaryFolder();
            var trial = new FixtureFeed(ProductFlavor.Trial, "24.2.20", "25.1.3");
            var licensed = new FixtureFeed(ProductFlavor.Licensed, "24.2.21", "25.1.4");
            licensed.Broken.Add("25.1.4");
            ProductPackageStore store = Stores.Create(cache.Path, null, new[] { "en", "ja" }, trial, licensed);

            await store.RefreshAsync(CancellationToken.None);

            Assert.IsFalse(store.IsReady, "the newest licensed volume failed");
            CollectionAssert.AreEqual(new[] { "24.2.21" }, Offered(store, ProductFlavor.Licensed, "ja"));

            licensed.Broken.Clear();
            await store.RefreshAsync(CancellationToken.None);
            Assert.IsTrue(store.IsReady);
        }

        [TestMethod]
        public async Task FetchesTheNewestVolumeOfEveryFeedFirst()
        {
            using var cache = new TemporaryFolder();
            var log = new System.Collections.Generic.List<string>();
            var licensed = new FixtureFeed(ProductFlavor.Licensed, "23.2.60", "24.2.21", "25.1.4") { Extracted = log };
            var trial = new FixtureFeed(ProductFlavor.Trial, "24.2.20", "25.1.3") { Extracted = log };
            ProductPackageStore store = Stores.Create(cache.Path, null, licensed, trial);

            await store.RefreshAsync(CancellationToken.None);

            CollectionAssert.AreEqual(new[] { "Licensed 25.1.4 en", "Trial 25.1.3 en", "Licensed 24.2.21 en", "Licensed 23.2.60 en" }, log.ToArray(), "the trial's newest volume only");
        }

        [TestMethod]
        public async Task ANewPatchReplacesTheOldOneWhichIsDeletedLater()
        {
            using var cache = new TemporaryFolder();
            var feed = new FixtureFeed(ProductFlavor.Trial, "25.1.3");
            ProductPackageStore store = Stores.Create(cache.Path, null, feed);
            await store.RefreshAsync(CancellationToken.None);
            string old = store.GetPackageDirectory(ProductFlavor.Trial, "en", "25.1.3");

            feed.SetVersions("25.1.3", "25.1.4");
            await store.RefreshAsync(CancellationToken.None);
            CollectionAssert.AreEqual(new[] { "25.1.4" }, Offered(store, ProductFlavor.Trial));
            Assert.IsTrue(Directory.Exists(old), "kept until the next refresh: a download may be reading it");

            await store.RefreshAsync(CancellationToken.None);
            Assert.IsFalse(Directory.Exists(old));
            CollectionAssert.AreEqual(new[] { "25.1.4" }, Offered(store, ProductFlavor.Trial));
        }

        [TestMethod]
        public async Task VersionsOnDiskAreOfferedAtStartupAndThroughAFeedOutage()
        {
            using var cache = new TemporaryFolder();
            await Stores.Create(cache.Path, null, new FixtureFeed(ProductFlavor.Licensed, "24.2.20", "25.1.3")).RefreshAsync(CancellationToken.None);

            var down = new FixtureFeed(ProductFlavor.Licensed) { ListingFails = true };
            ProductPackageStore restarted = Stores.Create(cache.Path, null, down);
            CollectionAssert.AreEqual(new[] { "25.1.3", "24.2.20" }, Offered(restarted, ProductFlavor.Licensed), "offered before any refresh");
            Assert.IsFalse(restarted.IsReady, "not ready before the feed was asked");

            await restarted.RefreshAsync(CancellationToken.None);
            Assert.IsTrue(restarted.IsReady, "the feed is down, but there are versions to offer");
            CollectionAssert.AreEqual(new[] { "25.1.3", "24.2.20" }, Offered(restarted, ProductFlavor.Licensed));
        }

        [TestMethod]
        public async Task NeverReadyWithoutAnyVersion()
        {
            using var cache = new TemporaryFolder();
            ProductPackageStore store = Stores.Create(cache.Path, null, new FixtureFeed(ProductFlavor.Trial) { ListingFails = true });
            await store.RefreshAsync(CancellationToken.None);
            Assert.IsFalse(store.IsReady);
        }

        [TestMethod]
        public async Task AnUnconfiguredFeedIsNotUsed()
        {
            using var cache = new TemporaryFolder();
            var licensed = new FixtureFeed(ProductFlavor.Licensed, "25.1.4") { IsConfigured = false };
            ProductPackageStore store = Stores.Create(cache.Path, null, new FixtureFeed(ProductFlavor.Trial, "25.1.3"), licensed);

            await store.RefreshAsync(CancellationToken.None);

            Assert.IsTrue(store.IsReady);
            Assert.AreEqual(0, licensed.Extracted.Count);
            Assert.AreEqual(0, Offered(store, ProductFlavor.Licensed).Length);
        }

        [TestMethod]
        public async Task OldTemporaryFoldersAreCleanedUp()
        {
            using var cache = new TemporaryFolder();
            string parent = Directory.CreateDirectory(Path.Combine(cache.Path, "packages", "trial", "en")).FullName;
            string stale = Directory.CreateDirectory(Path.Combine(parent, "20.2.42.tmp-0123")).FullName;
            File.WriteAllText(Path.Combine(stale, "x.js"), "");
            Directory.SetLastWriteTimeUtc(stale, DateTime.UtcNow.AddHours(-2));
            string recent = Directory.CreateDirectory(Path.Combine(parent, "25.1.3.tmp-4567")).FullName;
            ProductPackageStore store = Stores.Create(cache.Path, null, new FixtureFeed(ProductFlavor.Trial, "25.1.3"));

            await store.RefreshAsync(CancellationToken.None);

            Assert.IsFalse(Directory.Exists(stale));
            Assert.IsTrue(Directory.Exists(recent), "another instance on a shared volume may still be writing it");
            CollectionAssert.AreEqual(new[] { "25.1.3" }, Offered(store, ProductFlavor.Trial));
        }

        [TestMethod]
        public async Task OnlyVolumesFromTheOldestOneAreOffered()
        {
            using var cache = new TemporaryFolder();
            var options = new PackageOptions { OldestVolume = "24.2" };
            ProductPackageStore store = Stores.Create(cache.Path, options, new FixtureFeed(ProductFlavor.Licensed, "24.1.16", "24.2.20", "25.1.3"));
            await store.RefreshAsync(CancellationToken.None);
            CollectionAssert.AreEqual(new[] { "25.1.3", "24.2.20" }, Offered(store, ProductFlavor.Licensed));
        }

        [TestMethod]
        public async Task TrialUsersGetTheNewestVersionOnly()
        {
            using var cache = new TemporaryFolder();
            var feed = new FixtureFeed(ProductFlavor.Trial, "24.1.16", "24.2.20", "25.1.2", "25.1.3");
            ProductPackageStore store = Stores.Create(cache.Path, null, feed);

            await store.RefreshAsync(CancellationToken.None);
            CollectionAssert.AreEqual(new[] { "25.1.3" }, Offered(store, ProductFlavor.Trial));
            CollectionAssert.AreEqual(new[] { "Trial 25.1.3 en" }, feed.Extracted.ToArray(), "nothing else is fetched");
            Assert.IsNull(store.GetPackageDirectory(ProductFlavor.Trial, "en", "24.2.20"));

            // A new volume replaces it once fetched; the old one is deleted at the next refresh.
            string old = store.GetPackageDirectory(ProductFlavor.Trial, "en", "25.1.3");
            feed.SetVersions("24.2.20", "25.1.3", "25.2.1");
            await store.RefreshAsync(CancellationToken.None);
            CollectionAssert.AreEqual(new[] { "25.2.1" }, Offered(store, ProductFlavor.Trial));
            Assert.IsTrue(Directory.Exists(old), "kept until the next refresh: a download may be reading it");
            await store.RefreshAsync(CancellationToken.None);
            Assert.IsFalse(Directory.Exists(old));
        }

        [TestMethod]
        public async Task TheTrialVersionStaysUntilItsReplacementIsFetched()
        {
            using var cache = new TemporaryFolder();
            var feed = new FixtureFeed(ProductFlavor.Trial, "25.1.3");
            ProductPackageStore store = Stores.Create(cache.Path, null, feed);
            await store.RefreshAsync(CancellationToken.None);

            feed.SetVersions("25.1.3", "25.2.1");
            feed.Broken.Add("25.2.1");
            await store.RefreshAsync(CancellationToken.None);
            await store.RefreshAsync(CancellationToken.None);

            CollectionAssert.AreEqual(new[] { "25.1.3" }, Offered(store, ProductFlavor.Trial));
            string directory = store.GetPackageDirectory(ProductFlavor.Trial, "en", "25.1.3");
            Assert.IsTrue(File.Exists(Path.Combine(directory, "js", "infragistics.loader.js")), "not deleted");
        }

        [TestMethod]
        public async Task HowManyVolumesAFlavorOffersIsASetting()
        {
            using var cache = new TemporaryFolder();
            var options = new PackageOptions();
            options.Trial.Volumes = 0;
            options.Licensed.Volumes = 2;
            ProductPackageStore store = Stores.Create(cache.Path, options,
                new FixtureFeed(ProductFlavor.Trial, "23.2.60", "24.2.20", "25.1.3"), new FixtureFeed(ProductFlavor.Licensed, "23.2.60", "24.2.21", "25.1.4"));

            await store.RefreshAsync(CancellationToken.None);

            CollectionAssert.AreEqual(new[] { "25.1.3", "24.2.20", "23.2.60" }, Offered(store, ProductFlavor.Trial));
            CollectionAssert.AreEqual(new[] { "25.1.4", "24.2.21" }, Offered(store, ProductFlavor.Licensed));
        }
    }
}
