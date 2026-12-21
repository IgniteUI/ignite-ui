using System;
using System.Collections.Generic;
using System.IO;
using System.IO.Compression;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Text.Json;
using System.Text.RegularExpressions;
using System.Threading.Tasks;
using Infragistics.ScriptCombiner.Tests.Fixtures;
using Microsoft.VisualStudio.TestTools.UnitTesting;

namespace Infragistics.ScriptCombiner.Tests.IntegrationTests
{
    /// <summary>
    /// The running app: the page lists the versions of the user's flavor, the download is licensed only for an eligible
    /// user whatever the page posts (IgniteUI/igniteui-jquery#190), versions are only those offered (IgniteUI/igniteui-jquery#81), and the file list, both languages,
    /// the antiforgery check, the sign-in and the security headers.
    /// </summary>
    [TestClass]
    public class SiteTests
    {
        private static ScriptCombinerFactory _factory;

        [ClassInitialize]
        public static async Task Start(TestContext context)
        {
            _factory = new ScriptCombinerFactory();
            await _factory.WaitUntilReadyAsync();
        }

        [ClassCleanup]
        public static void Stop()
        {
            _factory.Dispose();
        }

        private static string[] Options(string page)
        {
            return Regex.Matches(page, "<option value=\"([0-9.]+)\"[^>]*>([^<]*)</option>").Select(m => m.Groups[1].Value + " " + m.Groups[2].Value).ToArray();
        }

        private static string Field(string page, string id)
        {
            Match match = Regex.Match(page, "id=\"" + id + "\"[^>]*value=\"([^\"]*)\"");
            return match.Success ? match.Groups[1].Value : null;
        }

        private static string Token(string page)
        {
            return Regex.Match(page, "name=\"__RequestVerificationToken\" type=\"hidden\" value=\"([^\"]+)\"").Groups[1].Value;
        }

        /// <summary>Gets the page, then posts the form as the page's script does.</summary>
        private static async Task<HttpResponseMessage> PostAsync(HttpClient client, string userValue, string userVersion, string isTrial)
        {
            string page = await client.GetStringAsync("/download/");
            var form = new Dictionary<string, string>
            {
                ["__RequestVerificationToken"] = Token(page),
                ["UserValue"] = userValue,
                ["UserVersion"] = userVersion,
                ["IsTrial"] = isTrial,
            };
            return await client.PostAsync("/download/", new FormUrlEncodedContent(form));
        }

        private static async Task<string> CombinedScriptAsync(HttpResponseMessage response)
        {
            Assert.AreEqual(HttpStatusCode.OK, response.StatusCode);
            Assert.AreEqual("application/zip", response.Content.Headers.ContentType.MediaType);
            using var zip = new ZipArchive(new MemoryStream(await response.Content.ReadAsByteArrayAsync()));
            using var reader = new StreamReader(zip.GetEntry("infragistics.js").Open());
            return await reader.ReadToEndAsync();
        }

        [TestMethod]
        public async Task ATrialUserSeesTheNewestTrialVersion()
        {
            using HttpClient client = _factory.Client(ScriptCombinerFactory.TrialUser);
            HttpResponseMessage response = await client.GetAsync("/download/");
            string page = await response.Content.ReadAsStringAsync();

            Assert.AreEqual(HttpStatusCode.OK, response.StatusCode);
            CollectionAssert.AreEqual(new[] { "25.1.3 2025.1 Trial (25.1.3)" }, Options(page));
            Assert.AreEqual("True", Field(page, "IsTrial"));
            Assert.AreEqual("25.1.3", Field(page, "UserVersion"));
            StringAssert.Contains(page, "<input id=\"igGrid\" type=\"checkbox\"");
            StringAssert.Contains(page, "<input id=\"igGrid_Paging\" type=\"checkbox\"");
            StringAssert.Contains(page, "dp_ids=\"igGrid,igDataSource,regional,igUtil\"");
            Assert.IsFalse(page.Contains("id=\"regional\"", StringComparison.Ordinal), "internal widgets are not listed");
            StringAssert.Contains(page, "data-app-root=\"/download/\"");
        }

        [TestMethod]
        public async Task AnEligibleUserSeesTheLicensedVersions()
        {
            using HttpClient client = _factory.Client(ScriptCombinerFactory.LicensedUser);
            string page = await client.GetStringAsync("/download/");

            CollectionAssert.AreEqual(new[] { "25.1.4 2025.1 (25.1.4)", "24.2.21 2024.2 (24.2.21)" }, Options(page));
            Assert.AreEqual("False", Field(page, "IsTrial"));
        }

        [TestMethod]
        public async Task AnEligibleUserDownloadsTheLicensedBuild()
        {
            using HttpClient client = _factory.Client(ScriptCombinerFactory.LicensedUser);
            HttpResponseMessage response = await PostAsync(client, $",{ProductFixture.Paging},infragistics:en:r:0:25.1.4", "25.1.4", "False");

            string js = await CombinedScriptAsync(response);
            Assert.AreEqual("igniteui.25.1.4.custom.zip", response.Content.Headers.ContentDisposition.FileName);
            StringAssert.Contains(js, ProductFixture.Marker("paging"));
            Assert.IsFalse(js.Contains("igtrialwatermark", StringComparison.Ordinal));
        }

        /// <summary>IgniteUI/igniteui-jquery#190: the page's "r" field and IsTrial=False do not make a download licensed.</summary>
        [TestMethod]
        public async Task ATrialUserGetsTheTrialBuildWhateverThePagePosts()
        {
            using HttpClient client = _factory.Client(ScriptCombinerFactory.TrialUser);
            HttpResponseMessage response = await PostAsync(client, $",{ProductFixture.Grid},infragistics:en:r:0:25.1.3", "25.1.3", "False");

            string js = await CombinedScriptAsync(response);
            StringAssert.Contains(js, "ui-igtrialwatermark");

            // a licensed version is not offered to them: they get the page, not a file
            response = await PostAsync(client, $",{ProductFixture.Grid},infragistics:en:r:0:25.1.4", "25.1.4", "False");
            Assert.AreEqual("text/html", response.Content.Headers.ContentType.MediaType);
            Assert.AreEqual("True", Field(await response.Content.ReadAsStringAsync(), "IsTrial"));
        }

        /// <summary>IgniteUI/igniteui-jquery#81: a version is one of those offered; nothing from the request becomes a path.</summary>
        [TestMethod]
        public async Task OnlyOfferedVersionsAreServed()
        {
            using HttpClient client = _factory.Client(ScriptCombinerFactory.TrialUser);
            foreach (string version in new[] { "../../../../Windows/win.ini", "..\\..\\x", "25.1.2", "17.2.5", "25.1.4", "24.2.20" })
            {
                HttpResponseMessage response = await PostAsync(client, $",{ProductFixture.Grid},infragistics:en:t:0:{version}", version, "True");
                Assert.AreEqual("text/html", response.Content.Headers.ContentType.MediaType, version);

                response = await client.GetAsync("/download/api/filelist?userValue=" + Uri.EscapeDataString($",{ProductFixture.Grid},infragistics:en:t:0:{version}"));
                Assert.AreEqual(HttpStatusCode.NotFound, response.StatusCode, version);
            }
        }

        [TestMethod]
        public async Task TheFileListIsAnonymous()
        {
            using HttpClient client = _factory.Client(null);
            string userValue = Uri.EscapeDataString($",{ProductFixture.Paging},metro:de:t:0:25.1.3");
            foreach (string path in new[] { "/download/api/filelist", "/download/download/api/filelist", "/download/25-1/download/api/filelist" })
            {
                HttpResponseMessage response = await client.GetAsync(path + "?userValue=" + userValue);
                Assert.AreEqual(HttpStatusCode.OK, response.StatusCode, path);
                using JsonDocument json = JsonDocument.Parse(await response.Content.ReadAsStringAsync());
                string[] scripts = json.RootElement.GetProperty("Scripts").EnumerateArray().Select(s => s.GetString()).ToArray();
                string[] css = json.RootElement.GetProperty("Css").EnumerateArray().Select(s => s.GetString()).ToArray();
                Assert.AreEqual("$localePath$/infragistics.util-$locale$.js", scripts[0], path);
                CollectionAssert.Contains(scripts, "$path$/modules/infragistics.ui.grid.paging.js", path);
                Assert.AreEqual("$path$/themes/metro/infragistics.theme.css", css[0], path);
            }

            // anonymous callers get the trial versions only
            HttpResponseMessage licensed = await client.GetAsync("/download/api/filelist?userValue=" + Uri.EscapeDataString(",4,infragistics:en:r:0:25.1.4"));
            Assert.AreEqual(HttpStatusCode.NotFound, licensed.StatusCode);
        }

        [TestMethod]
        public async Task AVersionChangeShowsThatVersion()
        {
            using HttpClient client = _factory.Client(ScriptCombinerFactory.LicensedUser);
            HttpResponseMessage response = await PostAsync(client, $",{ProductFixture.Grid},metro:de:r:0:24.2.21:vchange", "24.2.21", "False");
            string page = await response.Content.ReadAsStringAsync();

            Assert.AreEqual(HttpStatusCode.OK, response.StatusCode);
            Assert.AreEqual("text/html", response.Content.Headers.ContentType.MediaType);
            Assert.AreEqual("24.2.21", Field(page, "UserVersion"));
            StringAssert.Contains(page, "<option value=\"24.2.21\" selected=\"selected\">");
            StringAssert.Contains(page, "<option value=\"metro\" selected=\"selected\">");
            StringAssert.Contains(page, "<option value=\"de\" selected=\"selected\">");
            StringAssert.Contains(page, "<input id=\"igGrid\" type=\"checkbox\" checked=\"checked\"");
            Assert.IsFalse(page.Contains("<input id=\"igRating\" type=\"checkbox\" checked=", StringComparison.Ordinal));
        }

        [TestMethod]
        public async Task TheJapaneseSiteServesTheJapaneseBuilds()
        {
            using HttpClient client = _factory.Client(ScriptCombinerFactory.TrialUser, japanese: true);
            string page = await client.GetStringAsync("/download/");

            StringAssert.Contains(page, "<html class=\"no-js\" lang=\"ja\">");
            CollectionAssert.AreEqual(new[] { "25.1.3 2025.1 トライアル版 (25.1.3)" }, Options(page));
            StringAssert.Contains(page, "<h3>グリッド</h3>");
            CollectionAssert.Contains(_factory.TrialFeed.Extracted, "Trial 25.1.3 ja");

            string js = await CombinedScriptAsync(await PostAsync(client, $",{ProductFixture.Grid},infragistics:ja:t:0:25.1.3", "25.1.3", "True"));
            StringAssert.Contains(js, ProductFixture.Marker("grid-ja"));
        }

        [TestMethod]
        public async Task ThePageNeedsASignIn()
        {
            using HttpClient client = _factory.Client(null);
            Assert.AreEqual(HttpStatusCode.Unauthorized, (await client.GetAsync("/download/")).StatusCode);
        }

        [TestMethod]
        public async Task APostWithoutTheAntiforgeryTokenIsRefused()
        {
            using HttpClient client = _factory.Client(ScriptCombinerFactory.TrialUser);
            var form = new FormUrlEncodedContent(new Dictionary<string, string> { ["UserValue"] = $",{ProductFixture.Grid},infragistics:en:t:0:25.1.3" });
            Assert.AreEqual(HttpStatusCode.BadRequest, (await client.PostAsync("/download/", form)).StatusCode);
        }

        [TestMethod]
        public async Task ThePageCannotBeFramedByOtherSites()
        {
            using HttpClient client = _factory.Client(ScriptCombinerFactory.TrialUser);
            HttpResponseMessage response = await client.GetAsync("/download/");
            Assert.AreEqual("SAMEORIGIN", response.Headers.GetValues("X-Frame-Options").Single());
            Assert.AreEqual("frame-ancestors 'self'", response.Headers.GetValues("Content-Security-Policy").Single());
            Assert.AreEqual("nosniff", response.Headers.GetValues("X-Content-Type-Options").Single());
        }

        /// <summary>Local runs: the samples browser's all.js, all.css and images from the repository, no deployed samples browser.</summary>
        [TestMethod]
        public async Task TheSamplesBrowserAssetsCanComeFromTheRepository()
        {
            foreach (bool japanese in new[] { false, true })
            {
                using HttpClient client = _factory.Client(ScriptCombinerFactory.TrialUser, japanese);
                string page = await client.GetStringAsync("/download/");
                StringAssert.Contains(page, "<link href=\"/download/_samples-browser/css/all.css\" rel=\"stylesheet\" />");
                StringAssert.Contains(page, "<script src=\"/download/_samples-browser/js/all.js\"></script>");
            }

            using HttpClient anonymous = _factory.Client(null);
            HttpResponseMessage js = await anonymous.GetAsync("/download/_samples-browser/js/all.js");
            Assert.AreEqual("application/javascript", js.Content.Headers.ContentType.MediaType);
            string script = await js.Content.ReadAsStringAsync();
            // The samples browser's jQuery and jQuery UI, whatever their versions (its npm run update:jquery changes them).
            int jquery = script.IndexOf("/*! jQuery v", StringComparison.Ordinal);
            int jqueryUi = script.IndexOf("/*! jQuery UI - v", StringComparison.Ordinal);
            Assert.IsTrue(jquery >= 0, "jQuery");
            Assert.IsTrue(jqueryUi > jquery, "jQuery UI, after jQuery");

            HttpResponseMessage css = await anonymous.GetAsync("/download/_samples-browser/css/all.css");
            Assert.AreEqual("text/css", css.Content.Headers.ContentType.MediaType);
            StringAssert.Contains(await css.Content.ReadAsStringAsync(), ".igw-main-header");
            // the styles' ../images/ URLs
            Assert.AreEqual(HttpStatusCode.OK, (await anonymous.GetAsync("/download/_samples-browser/images/sprite.png")).StatusCode);
            // nothing else of the samples browser's folder
            Assert.AreEqual(HttpStatusCode.NotFound, (await anonymous.GetAsync("/download/_samples-browser/appsettings.json")).StatusCode);
            Assert.AreEqual(HttpStatusCode.NotFound, (await anonymous.GetAsync("/download/_samples-browser/js/sb.js")).StatusCode);
        }

        [TestMethod]
        public async Task StaticFilesAreServedUnderThePathBase()
        {
            using HttpClient client = _factory.Client(null);
            HttpResponseMessage response = await client.GetAsync("/download/Scripts/ScriptCombiner.js");
            Assert.AreEqual(HttpStatusCode.OK, response.StatusCode);
            StringAssert.Contains(await response.Content.ReadAsStringAsync(), "api/filelist");
        }
    }
}
