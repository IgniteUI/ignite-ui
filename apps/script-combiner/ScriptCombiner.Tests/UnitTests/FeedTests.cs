using System;
using System.Collections.Generic;
using System.Formats.Tar;
using System.IO;
using System.IO.Compression;
using System.Linq;
using System.Net.Http;
using System.Security.Cryptography;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using Infragistics.ScriptCombiner.Application;
using Infragistics.ScriptCombiner.Application.Products;
using Infragistics.ScriptCombiner.Tests.Fixtures;
using Microsoft.Extensions.Options;
using Microsoft.VisualStudio.TestTools.UnitTesting;

namespace Infragistics.ScriptCombiner.Tests.UnitTests
{
    /// <summary>
    /// The feeds: the licensed npm feed (packument, SHA-512 integrity, the credential only to the feed's host, one language
    /// out of the tarball) and the trial NuGet feed (flat container, the client files out of the package). Archive
    /// entries that try to leave the target folder are refused.
    /// </summary>
    [TestClass]
    public class FeedTests
    {
        private const string Registry = "https://registry.test/npm/js-licensed/";
        private const string Credential = "dGVzdDp0ZXN0";

        private static NpmProductFeed Npm(FakeHttpHandler handler)
        {
            var options = new PackageOptions();
            options.Licensed.Registry = Registry;
            options.Licensed.BasicAuth = Credential;
            return new NpmProductFeed(new FakeHttpClientFactory(handler), Options.Create(options));
        }

        private static NuGetProductFeed NuGet(FakeHttpHandler handler)
        {
            var options = new PackageOptions();
            options.Trial.FlatContainer = "https://nuget.test/v3-flatcontainer";
            return new NuGetProductFeed(new FakeHttpClientFactory(handler), Options.Create(options));
        }

        private static byte[] Tarball(params (string Name, string Content)[] entries)
        {
            using var output = new MemoryStream();
            using (var gzip = new GZipStream(output, CompressionLevel.Fastest, leaveOpen: true))
            using (var tar = new TarWriter(gzip, TarEntryFormat.Pax, leaveOpen: true))
            {
                foreach ((string name, string content) in entries)
                {
                    var entry = new PaxTarEntry(TarEntryType.RegularFile, name) { DataStream = new MemoryStream(Encoding.UTF8.GetBytes(content)) };
                    tar.WriteEntry(entry);
                }
            }
            return output.ToArray();
        }

        private static byte[] Zip(params (string Name, string Content)[] entries)
        {
            using var output = new MemoryStream();
            using (var zip = new ZipArchive(output, ZipArchiveMode.Create, leaveOpen: true))
            {
                foreach ((string name, string content) in entries)
                {
                    using var writer = new StreamWriter(zip.CreateEntry(name).Open());
                    writer.Write(content);
                }
            }
            return output.ToArray();
        }

        private static string Integrity(byte[] bytes) => "sha512-" + Convert.ToBase64String(SHA512.HashData(bytes));

        private static string Packument(string tarballHost, params (string Version, byte[] Tarball)[] versions)
        {
            IEnumerable<string> entries = versions.Select(v =>
                $"\"{v.Version}\":{{\"dist\":{{\"tarball\":\"https://{tarballHost}/npm/js-licensed/@infragistics/ignite-ui-full/-/ignite-ui-full-{v.Version}.tgz\",\"integrity\":\"{Integrity(v.Tarball)}\"}}}}");
            return "{\"name\":\"@infragistics/ignite-ui-full\",\"versions\":{" + string.Join(",", entries) + "}}";
        }

        [TestMethod]
        public async Task NpmListsReleasesWithTheCredential()
        {
            byte[] tarball = Tarball(("package/en/js/infragistics.loader.js", "loader"));
            var handler = new FakeHttpHandler(request => request.RequestUri.AbsolutePath.EndsWith("ignite-ui-full", StringComparison.OrdinalIgnoreCase)
                ? FakeHttpHandler.Json(Packument("registry.test", ("25.1.4", tarball), ("25.2.0-beta1", tarball)))
                : null);

            IReadOnlyList<FeedRelease> releases = await Npm(handler).GetReleasesAsync("en", CancellationToken.None);

            CollectionAssert.AreEqual(new[] { "25.1.4" }, releases.Select(r => r.Version.Text).ToArray());
            HttpRequestMessage request = handler.Requests.Single();
            Assert.AreEqual("/npm/js-licensed/@infragistics%2fignite-ui-full", request.RequestUri.AbsolutePath, ignoreCase: true);
            Assert.AreEqual("Basic", request.Headers.Authorization.Scheme);
            Assert.AreEqual(Credential, request.Headers.Authorization.Parameter);
            StringAssert.Contains(request.Headers.Accept.ToString(), "application/vnd.npm.install-v1+json");
        }

        [TestMethod]
        public async Task NpmExtractsOneLanguageAfterCheckingTheIntegrity()
        {
            byte[] tarball = Tarball(
                ("package/package.json", "{}"),
                ("package/en/js/infragistics.loader.js", "en loader"),
                ("package/en/js/modules/infragistics.util.js", "en util"),
                ("package/en/css/structure/infragistics.css", "en css"),
                ("package/en/README.md", "not a client file"),
                ("package/ja/js/infragistics.loader.js", "ja loader"),
                ("package/debug/en/js/infragistics.loader.js", "debug"));
            var handler = new FakeHttpHandler(request => request.RequestUri.AbsolutePath.EndsWith(".tgz", StringComparison.Ordinal)
                ? FakeHttpHandler.Bytes(tarball)
                : FakeHttpHandler.Json(Packument("registry.test", ("25.1.4", tarball))));
            NpmProductFeed feed = Npm(handler);
            FeedRelease release = (await feed.GetReleasesAsync("en", CancellationToken.None)).Single();
            using var target = new TemporaryFolder();

            await feed.ExtractAsync(release, "en", target.Path, CancellationToken.None);

            string[] files = Directory.GetFiles(target.Path, "*", SearchOption.AllDirectories)
                .Select(f => Path.GetRelativePath(target.Path, f).Replace('\\', '/')).OrderBy(f => f, StringComparer.Ordinal).ToArray();
            CollectionAssert.AreEqual(new[] { "css/structure/infragistics.css", "js/infragistics.loader.js", "js/modules/infragistics.util.js" }, files);
            Assert.AreEqual("en loader", File.ReadAllText(Path.Combine(target.Path, "js", "infragistics.loader.js")));
            Assert.AreEqual("Basic", handler.Requests.Last().Headers.Authorization.Scheme, "the tarball is on the feed's host: it gets the credential");
        }

        [TestMethod]
        public async Task NpmRefusesADownloadThatDoesNotMatchItsIntegrity()
        {
            byte[] listed = Tarball(("package/en/js/infragistics.loader.js", "the real one"));
            byte[] served = Tarball(("package/en/js/infragistics.loader.js", "something else"));
            var handler = new FakeHttpHandler(request => request.RequestUri.AbsolutePath.EndsWith(".tgz", StringComparison.Ordinal)
                ? FakeHttpHandler.Bytes(served)
                : FakeHttpHandler.Json(Packument("registry.test", ("25.1.4", listed))));
            NpmProductFeed feed = Npm(handler);
            FeedRelease release = (await feed.GetReleasesAsync("en", CancellationToken.None)).Single();
            using var target = new TemporaryFolder();

            await Assert.ThrowsExactlyAsync<InvalidDataException>(() => feed.ExtractAsync(release, "en", target.Path, CancellationToken.None));
            Assert.AreEqual(0, Directory.GetFiles(target.Path, "*", SearchOption.AllDirectories).Length);

            FeedRelease withoutIntegrity = new FeedRelease { Version = release.Version, Location = release.Location };
            await Assert.ThrowsExactlyAsync<InvalidDataException>(() => feed.ExtractAsync(withoutIntegrity, "en", target.Path, CancellationToken.None));
        }

        [TestMethod]
        public async Task NpmSendsTheCredentialNowhereElse()
        {
            byte[] tarball = Tarball(("package/en/js/infragistics.loader.js", "loader"));
            var handler = new FakeHttpHandler(request => request.RequestUri.AbsolutePath.EndsWith(".tgz", StringComparison.Ordinal)
                ? FakeHttpHandler.Bytes(tarball)
                : FakeHttpHandler.Json(Packument("elsewhere.test", ("25.1.4", tarball))));
            NpmProductFeed feed = Npm(handler);
            FeedRelease release = (await feed.GetReleasesAsync("en", CancellationToken.None)).Single();
            using var target = new TemporaryFolder();

            await Assert.ThrowsExactlyAsync<InvalidDataException>(() => feed.ExtractAsync(release, "en", target.Path, CancellationToken.None));
            Assert.IsFalse(handler.Requests.Any(r => r.RequestUri.Host == "elsewhere.test"), "nothing is requested from another host");
        }

        [TestMethod]
        public async Task NpmRefusesEntriesOutsideTheTarget()
        {
            byte[] tarball = Tarball(("package/en/js/../../../../escaped.js", "evil"));
            var handler = new FakeHttpHandler(request => request.RequestUri.AbsolutePath.EndsWith(".tgz", StringComparison.Ordinal)
                ? FakeHttpHandler.Bytes(tarball)
                : FakeHttpHandler.Json(Packument("registry.test", ("25.1.4", tarball))));
            NpmProductFeed feed = Npm(handler);
            FeedRelease release = (await feed.GetReleasesAsync("en", CancellationToken.None)).Single();
            using var parent = new TemporaryFolder();
            string target = Directory.CreateDirectory(Path.Combine(parent.Path, "a", "b", "c")).FullName;

            await Assert.ThrowsExactlyAsync<InvalidDataException>(() => feed.ExtractAsync(release, "en", target, CancellationToken.None));
            Assert.AreEqual(0, Directory.GetFiles(parent.Path, "*", SearchOption.AllDirectories).Length);
        }

        [TestMethod]
        public void NpmNeedsItsCredential()
        {
            var options = new PackageOptions();
            Assert.IsFalse(new NpmProductFeed(new FakeHttpClientFactory(new FakeHttpHandler(_ => null)), Options.Create(options)).IsConfigured);
            Assert.IsTrue(Npm(new FakeHttpHandler(_ => null)).IsConfigured);
        }

        [TestMethod]
        public async Task NuGetListsAndExtractsTheClientFiles()
        {
            byte[] package = Zip(
                ("IgniteUI.nuspec", "<package/>"),
                ("content/Scripts/Infragistics/js/infragistics.loader.js", "loader"),
                ("content/Scripts/Infragistics/js/modules/a%20b.js", "escaped name"),
                ("content/Content/Infragistics/css/structure/infragistics.css", "css"),
                ("content/Scripts/jquery.js", "not ours"),
                ("lib/net40/Infragistics.Web.Mvc.dll", "binary"));
            var handler = new FakeHttpHandler(request => request.RequestUri.AbsolutePath switch
            {
                "/v3-flatcontainer/igniteui.jp/index.json" => FakeHttpHandler.Json("{\"versions\":[\"17.2.5\",\"25.1.3\",\"25.2.0-beta1\"]}"),
                "/v3-flatcontainer/igniteui.jp/25.1.3/igniteui.jp.25.1.3.nupkg" => FakeHttpHandler.Bytes(package),
                _ => null,
            });
            NuGetProductFeed feed = NuGet(handler);

            IReadOnlyList<FeedRelease> releases = await feed.GetReleasesAsync("ja", CancellationToken.None);
            CollectionAssert.AreEqual(new[] { "17.2.5", "25.1.3" }, releases.Select(r => r.Version.Text).ToArray());

            using var target = new TemporaryFolder();
            await feed.ExtractAsync(releases[1], "ja", target.Path, CancellationToken.None);
            string[] files = Directory.GetFiles(target.Path, "*", SearchOption.AllDirectories)
                .Select(f => Path.GetRelativePath(target.Path, f).Replace('\\', '/')).OrderBy(f => f, StringComparer.Ordinal).ToArray();
            CollectionAssert.AreEqual(new[] { "css/structure/infragistics.css", "js/infragistics.loader.js", "js/modules/a b.js" }, files);
            Assert.IsNull(handler.Requests.First().Headers.Authorization, "nuget.org gets no credential");
        }

        [TestMethod]
        public async Task NuGetRefusesEntriesOutsideTheTarget()
        {
            byte[] package = Zip(("content/Scripts/Infragistics/js/../../../../../escaped.js", "evil"));
            var handler = new FakeHttpHandler(request => FakeHttpHandler.Bytes(package));
            NuGetProductFeed feed = NuGet(handler);
            var release = new FeedRelease { Version = ProductVersion.TryParse("25.1.3"), Location = new Uri("https://nuget.test/x.nupkg") };
            using var parent = new TemporaryFolder();
            string target = Directory.CreateDirectory(Path.Combine(parent.Path, "a", "b", "c")).FullName;

            await Assert.ThrowsExactlyAsync<InvalidDataException>(() => feed.ExtractAsync(release, "en", target, CancellationToken.None));
            Assert.AreEqual(0, Directory.GetFiles(parent.Path, "*", SearchOption.AllDirectories).Length);
        }
    }
}
