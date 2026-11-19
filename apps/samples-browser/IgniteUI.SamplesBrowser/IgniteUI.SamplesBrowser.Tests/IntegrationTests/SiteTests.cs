using System.Net;
using System.Net.Http;
using System.Threading.Tasks;
using Microsoft.VisualStudio.TestTools.UnitTesting;

namespace IgniteUI.SamplesBrowser.Tests.IntegrationTests
{
    /// <summary>Pages and the search, in English and in Japanese (two deployments of the same build).</summary>
    [TestClass]
    public class SiteTests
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

        private static HttpClient Client(SamplesBrowserFactory factory)
        {
            return factory.CreateClient(new Microsoft.AspNetCore.Mvc.Testing.WebApplicationFactoryClientOptions { AllowAutoRedirect = false });
        }

        [TestMethod]
        public async Task HtmlSamplePageHasTheChromeAndTheSample()
        {
            using HttpClient client = Client(_english);
            string html = await client.GetStringAsync("/grid/paging");
            StringAssert.Contains(html, "<title>Paging Sample - Paging with Data Grid Control - Ignite UI for jQuery");
            StringAssert.Contains(html, "data-ig-chrome=\"header\"");
            StringAssert.Contains(html, "id=\"gridPagingFullHtml\"");

            using HttpClient ja = Client(_japanese);
            StringAssert.Contains(await ja.GetStringAsync("/grid/paging"), "<title>ページング サンプル - グリッド コントロールの ページング");
        }

        [TestMethod]
        public async Task UnknownPagesAnswer404AndMovedSamplesRedirect()
        {
            using HttpClient client = Client(_english);
            Assert.AreEqual(HttpStatusCode.NotFound, (await client.GetAsync("/no-such-control/overview")).StatusCode);
            Assert.AreEqual(HttpStatusCode.NotFound, (await client.GetAsync("/App_Data/northwind/en.json")).StatusCode);
            // An unknown sample of a known control goes to the control's overview, as on www.igniteui.com.
            HttpResponseMessage unknown = await client.GetAsync("/grid/no-such-sample");
            Assert.AreEqual(HttpStatusCode.Redirect, unknown.StatusCode);
            Assert.AreEqual("/grid/overview", unknown.Headers.Location.OriginalString);
            HttpResponseMessage moved = await client.GetAsync("/pivot-grid/remote-adomd-provider");
            Assert.AreEqual(HttpStatusCode.Redirect, moved.StatusCode);
            Assert.AreEqual("/pivot-grid/remote-xmla-provider", moved.Headers.Location.OriginalString);
        }

        [TestMethod]
        public async Task FileRoutesServeOnlyTheirFolder()
        {
            using HttpClient client = Client(_english);
            // The files these routes are for.
            Assert.AreEqual(HttpStatusCode.OK, (await client.GetAsync("/js/map-helper")).StatusCode);
            Assert.AreEqual(HttpStatusCode.OK, (await client.GetAsync("/js-data/Customers")).StatusCode);
            Assert.AreEqual(HttpStatusCode.OK, (await client.GetAsync("/TypeScriptSamples/grid/typescript.js")).StatusCode);

            // "..%5C" is "..\": on Windows it reached .js files outside the folder (here Scripts/jquery-3.4.1.js).
            Assert.AreEqual(HttpStatusCode.NotFound, (await client.GetAsync("/js/..%5CScripts%5Cjquery-3.4.1")).StatusCode);
            Assert.AreEqual(HttpStatusCode.NotFound, (await client.GetAsync("/js-data/..%5CScripts%5Cjquery-3.4.1")).StatusCode);
            Assert.AreEqual(HttpStatusCode.NotFound, (await client.GetAsync("/TypeScriptSamples/..%5Cjs%5Cgrid/typescript.js")).StatusCode);
            // An unknown control was a NullReferenceException (500).
            Assert.AreEqual(HttpStatusCode.NotFound, (await client.GetAsync("/TypeScriptSamples/no-such-control/typescript.js")).StatusCode);
        }

        [TestMethod]
        public async Task EmailLinkOfASampleIsEncoded()
        {
            using HttpClient client = Client(_english);
            string html = await client.GetStringAsync("/grid/paging");
            // The title and the URL are URL-encoded in the mailto link, and the link is HTML-encoded in its href.
            StringAssert.Contains(html, "href=\"mailto:?subject=Paging%20Sample%20-%20");
            StringAssert.Contains(html, "&amp;body=http%3A%2F%2Flocalhost%2Fgrid%2Fpaging\"");
        }

        [TestMethod]
        public async Task SearchFindsSamplesInBothLanguages()
        {
            using HttpClient client = Client(_english);
            HttpResponseMessage found = await client.GetAsync("/search?query=remote%20paging");
            Assert.AreEqual(HttpStatusCode.OK, found.StatusCode);
            string html = await found.Content.ReadAsStringAsync();
            StringAssert.Contains(html, "class=\"search-element\"");
            StringAssert.Contains(html, "<em>Remote</em>");
            Assert.AreEqual(HttpStatusCode.NoContent, (await client.GetAsync("/search?query=zzzzqqqxx")).StatusCode);

            // The query is text, not markup.
            string injected = await (await client.GetAsync("/search?query=%3Cscript%3E%20grid")).Content.ReadAsStringAsync();
            Assert.IsFalse(injected.Contains("<script>"));

            using HttpClient ja = Client(_japanese);
            StringAssert.Contains(await ja.GetStringAsync("/search?query=%E3%83%9A%E3%83%BC%E3%82%B8%E3%83%B3%E3%82%B0"), "<em>ページング</em>");
        }
    }
}
