using System.IO;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Text.RegularExpressions;
using System.Threading.Tasks;
using System.Xml.Linq;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.VisualStudio.TestTools.UnitTesting;

namespace IgniteUI.SamplesBrowser.Tests.IntegrationTests
{
    /// <summary>
    /// "Show In JsFiddle" in the code viewer (IgniteUI/igniteui-jquery#78): the link, and the page at /{control}/{sample}/jsfiddle that posts the
    /// sample to jsFiddle, in English and in Japanese.
    /// </summary>
    [TestClass]
    public class JsFiddleTests
    {
        private static SamplesBrowserFactory _english, _japanese;

        // The product's CDN root of the settings (IGCdnRoot), which moves with each volume.
        private static string Cdn => _english.Services.GetRequiredService<IConfiguration>()["SamplesBrowser:IGCdnRoot"];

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

        private static HttpClient Client(SamplesBrowserFactory factory)
        {
            return factory.CreateClient(new Microsoft.AspNetCore.Mvc.Testing.WebApplicationFactoryClientOptions { AllowAutoRedirect = false });
        }

        /// <summary>A field of the form the page posts: the value of a hidden input or the text of a textarea.</summary>
        private static string Field(string page, string name)
        {
            Match input = Regex.Match(page, string.Format("<input type=\"hidden\" name=\"{0}\" value=\"(?<value>[^\"]*)\"", name));
            if (input.Success)
                return WebUtility.HtmlDecode(input.Groups["value"].Value);
            Match textarea = Regex.Match(page, string.Format("<textarea name=\"{0}\" hidden>(?<value>.*?)</textarea>", name), RegexOptions.Singleline);
            Assert.IsTrue(textarea.Success, "No field " + name);
            return WebUtility.HtmlDecode(textarea.Groups["value"].Value);
        }

        [TestMethod]
        public async Task CodeViewerLinksToJsFiddleForSamplesThatRunThere()
        {
            using HttpClient client = Client(_english);
            string paging = await client.GetStringAsync("/grid/paging");
            StringAssert.Contains(paging, "<div id=\"JSFiddle\">");
            StringAssert.Contains(paging, "<a href=\"/grid/paging/jsfiddle\" target=\"_blank\" rel=\"nofollow noopener\">Show In JsFiddle</a>");

            // Excluded in its metadata.
            Assert.IsFalse((await client.GetStringAsync("/grid/history")).Contains("id=\"JSFiddle\""));

            using HttpClient ja = Client(_japanese);
            StringAssert.Contains(await ja.GetStringAsync("/grid/paging"), ">JsFiddle で表示</a>");
        }

        [TestMethod]
        public async Task PagePostsTheSampleToJsFiddle()
        {
            using HttpClient client = Client(_english);
            string page = await client.GetStringAsync("/grid/paging/jsfiddle");
            StringAssert.Contains(page, "<form id=\"jsfiddle\" method=\"post\" action=\"https://jsfiddle.net/api/post/library/pure/\">");
            StringAssert.Contains(page, "document.getElementById(\"jsfiddle\").submit();");
            StringAssert.Contains(page, "<meta name=\"robots\" content=\"noindex\" />");
            Assert.AreEqual("Paging", Field(page, "title"));
            StringAssert.StartsWith(Field(page, "description"), "This sample demonstrates the paging feature of the igGrid control.");
            Assert.AreEqual("b", Field(page, "wrap"));
            Assert.AreEqual("html 5", Field(page, "dtd"));

            // The product and jQuery from the CDN, the data from the public site, the markup, and no relative URLs.
            string html = Field(page, "html");
            StringAssert.Contains(html, "<link href=\"" + Cdn + "css/themes/infragistics/infragistics.theme.css\" rel=\"stylesheet\" />");
            StringAssert.Contains(html, "<script src=\"" + Cdn + "js/infragistics.lob.js\"></script>");
            // The jQuery of the settings, which tools/update-jquery.mjs keeps in step with js/jquery.min.js.
            string jquery = _english.Services.GetRequiredService<IConfiguration>()["SamplesBrowser:jQueryCDNUrl"];
            StringAssert.StartsWith(jquery, "https://code.jquery.com/jquery-");
            StringAssert.Contains(html, "<script src=\"" + jquery + "\"></script>");
            StringAssert.Contains(html, "<table id=\"grid\"></table>");
            StringAssert.Contains(html, "<script src=\"https://www.igniteui.com/js-data/adventureworks.min?urls=absolute\"></script>");
            Assert.IsFalse(html.Contains("../"));
            Assert.IsFalse(html.Contains("</link>"));
            Assert.IsFalse(html.Contains("infragistics-ja.js"));

            string js = Field(page, "js");
            StringAssert.StartsWith(js, "$(function () {");
            StringAssert.Contains(js, "$(\"#grid\").igGrid({");
            Assert.IsFalse(js.Contains("changeGlobalLanguage"));
            // jsFiddle's CSS panel goes before the HTML panel's style sheets: the samples' styles stay in the HTML panel.
            Assert.AreEqual("", Field(page, "css"));

            // The data route the fiddle loads from answers other sites (here this instance, there the public one).
            HttpResponseMessage data = await client.GetAsync("/js-data/adventureworks.min");
            Assert.AreEqual(HttpStatusCode.OK, data.StatusCode);
            Assert.AreEqual("*", data.Headers.GetValues("Access-Control-Allow-Origin").Single());
        }

        [TestMethod]
        public async Task JapanesePageSwitchesTheCdnBuildToJapanese()
        {
            using HttpClient ja = Client(_japanese);
            string page = await ja.GetStringAsync("/grid/paging/jsfiddle");
            Assert.AreEqual("ページング", Field(page, "title"));

            string html = Field(page, "html");
            StringAssert.Contains(html, "<script src=\"" + Cdn + "js/i18n/infragistics-ja.js\"></script>");
            StringAssert.Contains(html, "<script src=\"" + Cdn + "js/modules/i18n/regional/infragistics.ui.regional-ja.js\"></script>");
            // The Japanese resources come after the product.
            Assert.IsTrue(html.IndexOf("infragistics-ja.js") > html.IndexOf("infragistics.lob.js"));

            string js = Field(page, "js");
            StringAssert.Contains(js.Split('\n')[1], "$.ig.util.changeGlobalLanguage(\"ja\");");
            StringAssert.Contains(js, "headerText: \"製品 ID\"");
            Assert.IsFalse(js.Contains("$$("));
        }

        [TestMethod]
        public async Task DataFilesGiveFiddlesAbsoluteUrls()
        {
            // The site's pages get the data's paths from the site's root; a fiddle, on jsFiddle's host, absolute ones.
            using HttpClient client = Client(_english);
            StringAssert.Contains(await client.GetStringAsync("/js-data/nw-employees"), "\"ImageUrl\": \"/images/samples/nw/employees/1.png\"");
            StringAssert.Contains(await client.GetStringAsync("/js-data/nw-employees?urls=absolute"), "\"ImageUrl\": \"https://www.igniteui.com/images/samples/nw/employees/1.png\"");
            StringAssert.Contains(Field(await client.GetStringAsync("/grid/jsrender-integration/jsfiddle"), "html"), "https://www.igniteui.com/js-data/nw-employees?urls=absolute");

            using HttpClient ja = Client(_japanese);
            StringAssert.Contains(await ja.GetStringAsync("/js-data/nw-employees?urls=absolute"), "\"ImageUrl\": \"https://jp.igniteui.com/images/samples/nw/employees/1.png\"");
        }

        [TestMethod]
        public async Task StylesFollowTheThemeAsOnTheSite()
        {
            using HttpClient client = Client(_english);
            // The sample's style block overrides the theme's rating styles: it comes after the theme's style sheet.
            string page = await client.GetStringAsync("/rating/custom-styles/jsfiddle");
            string html = Field(page, "html");
            int theme = html.IndexOf("infragistics.theme.css");
            Assert.IsTrue(theme > 0);
            Assert.IsTrue(html.IndexOf("<style>") > theme);
            Assert.AreEqual("", Field(page, "css"));

            // jsFiddle has its own body: the dock manager's body height comes as a rule, before the markup.
            html = Field(await client.GetStringAsync("/dock-manager/dock-manager/jsfiddle"), "html");
            int rule = html.IndexOf("body { height: 600px; }");
            Assert.IsTrue(rule > 0);
            Assert.IsTrue(html.IndexOf("<igc-dockmanager") > rule);
        }

        [TestMethod]
        public async Task JapaneseLoaderSampleLoadsTheJapaneseResources()
        {
            // With infragistics.loader.js alone, the switch at the top of the script runs before $.ig.util exists.
            using HttpClient ja = Client(_japanese);
            string js = Field(await ja.GetStringAsync("/loader/basic-usage/jsfiddle"), "js");
            StringAssert.Contains(js, "$.ig.loader({");
            Assert.IsTrue(Regex.IsMatch(js, @"\$\.ig\.loader\(\{\s*locale: ""ja"",\s*regional: ""ja"",\s*preinit: function \(\) \{ \$\.ig\.util\.changeGlobalLanguage\(""ja""\); \},\s*scriptPath: """));

            using HttpClient client = Client(_english);
            Assert.IsFalse(Field(await client.GetStringAsync("/loader/basic-usage/jsfiddle"), "js").Contains("locale: \"ja\""));
        }

        [TestMethod]
        public async Task OverviewFiddleHasTheControlsName()
        {
            using HttpClient client = Client(_english);
            // The overview page renames its (cached) sample "Overview"; the fiddle's title does not depend on it.
            await client.GetStringAsync("/grid/overview");
            Assert.AreEqual("Data Grid", Field(await client.GetStringAsync("/grid/overview/jsfiddle"), "title"));
        }

        [TestMethod]
        public async Task TypeScriptSampleGetsItsCompiledScript()
        {
            using HttpClient client = Client(_english);
            string page = await client.GetStringAsync("/grid/typescript/jsfiddle");
            Assert.IsFalse(Field(page, "html").Contains("TypeScriptSamples"));
            string js = Field(page, "js");
            Assert.IsFalse(js.Contains("typescript.js"));
            StringAssert.Contains(js, ".igGrid(");
        }

        [TestMethod]
        public async Task SiteFilesGetAbsoluteUrls()
        {
            using HttpClient client = Client(_english);
            // From the public site, whichever instance made the fiddle: this one is http://localhost.
            // "../images/…" in the sample, the site's /images/… where the sample runs (/{control}/{sample}).
            StringAssert.Contains(Field(await client.GetStringAsync("/editors/with-igeditors/jsfiddle"), "html"), "<img src=\"https://www.igniteui.com/images/shoe.jpg\" />");
            // Files the CDN does not have: the dock manager.
            StringAssert.Contains(Field(await client.GetStringAsync("/dock-manager/dock-manager/jsfiddle"), "html"), "'https://www.igniteui.com/igniteui/dockmanager/loader/index.mjs'");

            // A Japanese fiddle loads them from the Japanese site.
            using HttpClient ja = Client(_japanese);
            StringAssert.Contains(Field(await ja.GetStringAsync("/editors/with-igeditors/jsfiddle"), "html"), "<img src=\"https://jp.igniteui.com/images/shoe.jpg\" />");
            Assert.IsFalse(Field(await ja.GetStringAsync("/grid/paging/jsfiddle"), "html").Contains("localhost"));
        }

        [TestMethod]
        public async Task SamplesThatCannotRunInJsFiddleAnswer404()
        {
            using HttpClient client = Client(_english);
            // Excluded in their metadata.
            Assert.AreEqual(HttpStatusCode.NotFound, (await client.GetAsync("/grid/history/jsfiddle")).StatusCode);
            Assert.AreEqual(HttpStatusCode.NotFound, (await client.GetAsync("/file-upload/basic-usage/jsfiddle")).StatusCode);
            Assert.AreEqual(HttpStatusCode.NotFound, (await client.GetAsync("/dialog-window/loading-external-page/jsfiddle")).StatusCode);
            // An ASP.NET sample.
            Assert.AreEqual(HttpStatusCode.NotFound, (await client.GetAsync("/tree-grid/updating/jsfiddle")).StatusCode);
            // Unknown and moved samples.
            Assert.AreEqual(HttpStatusCode.NotFound, (await client.GetAsync("/grid/no-such-sample/jsfiddle")).StatusCode);
            Assert.AreEqual(HttpStatusCode.NotFound, (await client.GetAsync("/no-such-control/overview/jsfiddle")).StatusCode);
            Assert.AreEqual(HttpStatusCode.NotFound, (await client.GetAsync("/pivot-grid/remote-adomd-provider/jsfiddle")).StatusCode);
        }

        [TestMethod]
        public void EveryExclusionSaysWhy()
        {
            string metadata = Path.Combine(_english.Services.GetRequiredService<IWebHostEnvironment>().ContentRootPath, "App_Data", "metadata");
            var exclusions = Directory.EnumerateFiles(metadata, "*.xml", SearchOption.AllDirectories)
                .SelectMany(file => XDocument.Load(file).Descendants("JsFiddle").Select(element => new { file, element }))
                .ToList();
            Assert.IsTrue(exclusions.Count > 0);
            foreach (var exclusion in exclusions)
            {
                Assert.AreEqual("true", (string)exclusion.element.Attribute("Exclude"), exclusion.file);
                Assert.IsFalse(string.IsNullOrWhiteSpace((string)exclusion.element.Attribute("Reason")), exclusion.file);
            }
        }
    }
}
