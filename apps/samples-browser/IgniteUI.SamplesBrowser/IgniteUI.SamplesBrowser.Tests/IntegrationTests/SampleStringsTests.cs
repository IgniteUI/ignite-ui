using System.Collections.Generic;
using System.IO;
using System.IO.Compression;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Threading.Tasks;
using Microsoft.VisualStudio.TestTools.UnitTesting;

namespace IgniteUI.SamplesBrowser.Tests.IntegrationTests
{
    /// <summary>
    /// The samples' $$(key) strings, which the MVC 5 build wrote into the source files of each language: in the code
    /// viewer, the shared scripts, the controllers' answers and the exported files, in English and in Japanese.
    /// </summary>
    [TestClass]
    public class SampleStringsTests
    {
        private static SamplesBrowserFactory _english, _japanese;

        [ClassInitialize]
        public static void Start(TestContext context)
        {
            _english = new SamplesBrowserFactory("en");
            _japanese = new SamplesBrowserFactory("ja");
        }

        [ClassCleanup]
        public static void Stop()
        {
            _english.Dispose();
            _japanese.Dispose();
        }

        private static async Task<string> Get(SamplesBrowserFactory factory, string url)
        {
            using HttpClient client = factory.CreateClient();
            return await client.GetStringAsync(url);
        }

        [TestMethod]
        public async Task CodeViewerShowsTheStrings()
        {
            // The HTML tab, as www.igniteui.com shows it (it showed $$(SunkostSalesHeader)).
            string en = await Get(_english, "/bullet-graph/overview");
            StringAssert.Contains(en, "&lt;h3&gt;Sunkost: Sales Target of 2013&lt;/h3&gt;");
            Assert.IsFalse(en.Contains("$$("));
            StringAssert.Contains(await Get(_japanese, "/bullet-graph/overview"), "&lt;h3&gt;Sunkost: 2013 年の売上げ目標&lt;/h3&gt;");

            // A sample that shows another control's files (grid/column-template) gets that control's strings.
            Assert.IsFalse((await Get(_english, "/templating-engine/grid-column-template")).Contains("$$("));
        }

        [TestMethod]
        public async Task SharedScriptsGetTheStrings()
        {
            string en = await Get(_english, "/js/apiviewer.js");
            StringAssert.Contains(en, "API Viewer");
            Assert.IsFalse(en.Contains("$$("));
            StringAssert.Contains(await Get(_japanese, "/js/apiviewer.js"), "API ビューアー");
        }

        [TestMethod]
        public async Task SampleScriptsGetTheStrings()
        {
            // A module of the loader's SystemJS samples, which the sample page does not embed: the chart showed
            // $$(Chart_title_energy_production). It gets the strings of its control, as the page does.
            string en = await Get(_english, "/HtmlSamples/loader/datachart-systemjs.js");
            StringAssert.Contains(en, "title: \"Energy Production Per Country\"");
            Assert.IsFalse(en.Contains("$$("));
            StringAssert.Contains(await Get(_japanese, "/HtmlSamples/loader/datachart-systemjs.js"), "title: \"国別エネルギー生産量\"");
        }

        [TestMethod]
        public async Task SharedScriptsAnswerABrowserThatHasThem()
        {
            // A browser that has a script asks whether it changed, and the answer is 304 without a body. Kestrel
            // refuses any write to such an answer, even an empty one (the in-memory server of the other tests does
            // not): the request failed in the server after the 304 had started, with an error in the log.
            using var factory = new SamplesBrowserFactory("en");
            factory.UseKestrel(0);
            factory.StartServer();
            using HttpClient client = factory.CreateClient();

            HttpResponseMessage first = await client.GetAsync("/js/apiviewer.js");
            Assert.AreEqual(HttpStatusCode.OK, first.StatusCode);
            Assert.IsNotNull(first.Headers.ETag);

            var again = new HttpRequestMessage(HttpMethod.Get, "/js/apiviewer.js");
            again.Headers.IfNoneMatch.Add(first.Headers.ETag);
            HttpResponseMessage second = await client.SendAsync(again);
            Assert.AreEqual(HttpStatusCode.NotModified, second.StatusCode);
            Assert.AreEqual("", string.Join("\n", factory.Errors));
        }

        [TestMethod]
        public async Task ControllerAnswersGetTheStrings()
        {
            // The JSON of funnel-chart's remote data.
            StringAssert.Contains(await Get(_english, "/aspnet/FunnelChart/getBudget"), "\"Administration\"");
            StringAssert.Contains(await Get(_japanese, "/aspnet/FunnelChart/getBudget"), "\"事務\"");

            // A model's strings come from models.xml, also where the control has the same key with another text.
            string view = await Get(_english, "/aspnet/Editors/data-annotation-validation");
            StringAssert.Contains(view, "Email address is required");
            Assert.IsFalse(view.Contains("Email field is required"));
            Assert.IsFalse(view.Contains("$$("));
        }

        [TestMethod]
        public async Task ExportedFilesGetTheStrings()
        {
            string en = await ExportedWorkbookText(_english);
            StringAssert.Contains(en, "Order ID");
            Assert.IsFalse(en.Contains("$$("));
            StringAssert.Contains(await ExportedWorkbookText(_japanese), "注文 ID");
        }

        /// <summary>The XML parts of the .xlsx that infragistics-excel/create-excel-worksheet exports.</summary>
        private static async Task<string> ExportedWorkbookText(SamplesBrowserFactory factory)
        {
            using HttpClient client = factory.CreateClient();
            var form = new FormUrlEncodedContent(new Dictionary<string, string>
            {
                ["pageNumber"] = "0", ["pageSize"] = "10", ["exportType"] = "false", ["exportFormat"] = "true",
            });
            HttpResponseMessage answer = await client.PostAsync("/aspnet/InfragisticsExcel/create-excel-worksheet", form);
            answer.EnsureSuccessStatusCode();

            using var workbook = new ZipArchive(await answer.Content.ReadAsStreamAsync());
            var text = new List<string>();
            foreach (ZipArchiveEntry part in workbook.Entries.Where(e => e.FullName.EndsWith(".xml")))
            {
                using var reader = new StreamReader(part.Open());
                text.Add(await reader.ReadToEndAsync());
            }
            return string.Concat(text);
        }
    }
}
