#if !IGNITEUI_WRAPPER_PACKAGE
using System;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Text;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using Newtonsoft.Json.Linq;

namespace IgniteUI.SamplesBrowser.Tests.IntegrationTests
{
    /// <summary>
    /// The samples' server side through the ASP.NET Core wrappers of this repository (packages/mvc), in English and
    /// Japanese: the defects of IgniteUI/igniteui-jquery#57 that showed in the samples. Left out of the build against the published package
    /// (-p:IgniteUIWrapperSource=package), which still has them. The wrapper's own tests are in
    /// packages/mvc/Infragistics.Web.AspNetCore/test.
    /// </summary>
    [TestClass]
    public class WrapperTests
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
            return factory.CreateClient(new WebApplicationFactoryClientOptions { AllowAutoRedirect = false });
        }

        /// <summary>A client whose requests carry X-Requested-With, as the grids' requests for data do.</summary>
        private static HttpClient AjaxClient(SamplesBrowserFactory factory)
        {
            HttpClient client = Client(factory);
            client.DefaultRequestHeaders.Add("X-Requested-With", "XMLHttpRequest");
            return client;
        }

        // The requests of the tree grid samples (IgniteUI/igniteui-jquery#58), as igTreeGrid sends them.
        private const string TreeGridOptions = "pk=ID&dataLevelKey=__ig_options.dataLevel&expandedKey=__ig_options.expanded&childDataKey=Employees&initialExpandDepth=-1";
        private const string TreeGridFeatures = "sorting.fromLevel=0&sorting.toLevel=-1&filtering.fromLevel=0&filtering.toLevel=-1&__matchFiltering=__matchFiltering"
            + "&filtering.displayMode=showWithAncestors&page=0&pageSize=3&paging.mode=rootLevelOnly&paging.contextRowMode=none&" + TreeGridOptions;

        [TestMethod]
        [DataRow("/aspnet/TreeGrid/GetTreeData?" + TreeGridFeatures, 3, DisplayName = "remote-features")]
        [DataRow("/aspnet/TreeGrid/GetTreeData?" + TreeGridFeatures + "&sort(FirstName%3Astring)=desc&filter(FirstName%3Astring)=startsWith(Ka)", 3, DisplayName = "remote-features, sorted and filtered")]
        [DataRow("/aspnet/TreeGrid/GetTreeData?" + TreeGridFeatures + "&loadOnDemand=true", 3, DisplayName = "load-on-demand")]
        [DataRow("/aspnet/TreeGrid/GetTreeGridData?" + TreeGridOptions, 0, DisplayName = "updating")]
        [DataRow("/aspnet/TreeGrid/editing-knockout?page=0&pageSize=100&paging.mode=allLevels&paging.contextRowMode=breadcrumb&pk=EmployeeID"
            + "&dataLevelKey=__ig_options.dataLevel&expandedKey=__ig_options.expanded&childDataKey=Subs&initialExpandDepth=0", 100, DisplayName = "editing-knockout")]
        public async Task TreeGridSamplesGetTheirData(string url, int pageSize)
        {
            foreach (SamplesBrowserFactory factory in new[] { _english, _japanese })
            {
                using HttpClient client = AjaxClient(factory);
                HttpResponseMessage response = await client.GetAsync(url);
                Assert.AreEqual(HttpStatusCode.OK, response.StatusCode, url);
                JObject json = JObject.Parse(await response.Content.ReadAsStringAsync());
                JArray records = (JArray)json["Records"];
                Assert.IsTrue(records.Count > 0, url);
                if (pageSize > 0)
                {
                    Assert.IsTrue(records.Count <= pageSize, url);
                    Assert.IsTrue((int)json["TotalRecordsCount"] >= records.Count, url);
                }
            }
        }

        [TestMethod]
        public async Task CategoryChartSampleRendersTheChartsContainer()
        {
            // IgniteUI/igniteui-jquery#59: the helper wrote the text "Microsoft.AspNetCore.Mvc.Rendering.TagBuilder" instead of the container.
            foreach (SamplesBrowserFactory factory in new[] { _english, _japanese })
            {
                using HttpClient client = Client(factory);
                string html = await client.GetStringAsync("/aspnet/CategoryChart/aspnet-mvc-helper");
                StringAssert.Contains(html, "<div id=\"categorychart\"></div>");
                StringAssert.Contains(html, "$('#categorychart').igCategoryChart(");
                Assert.IsFalse(html.Contains("TagBuilder"));
            }
        }

        [TestMethod]
        public async Task TreeLoadOnDemandAnswersWithTheProducts()
        {
            // IgniteUI/igniteui-jquery#60: expanding a category of tree/aspnet-mvc-load-on-demand got one empty object per product.
            const string url = "/aspnet/Tree/tree-data-on-demand?&path=ID:1/@Products"
                + "&binding=textKey:ProductName,primaryKey:ID,valueKey:ID,expandedKey:__expanded__,checkedKey:__checked__&depth=0";
            foreach (SamplesBrowserFactory factory in new[] { _english, _japanese })
            {
                using HttpClient client = Client(factory);
                JArray products = JArray.Parse(await client.GetStringAsync(url));
                Assert.IsTrue(products.Count > 0);
                Assert.IsTrue(products.All(p => !string.IsNullOrEmpty((string)p["ProductName"]) && (int)p["ID"] > 0));

                // The tree without load on demand has them too.
                string tree = await client.GetStringAsync("/aspnet/Tree/aspnet-mvc-helper");
                StringAssert.Contains(tree, (string)products[0]["ProductName"]);
            }
        }

        // igUpload's HTML5 upload of a file to the upload middleware, for a control of the samples (UploadConfig).
        private const string UploadModule = "/ig_fua34sf345sdf13sdf3454erdsf2345asd3425df5235d54df345.aspx";

        private static HttpContent UploadedFile(string fileName, string text)
        {
            string boundary = "----WrapperTests" + Guid.NewGuid().ToString("N");
            var content = new ByteArrayContent(Encoding.UTF8.GetBytes("--" + boundary + "\r\n"
                + "Content-Disposition: form-data; name=\"" + fileName + "\"; filename=\"" + fileName + "\"\r\n"
                + "Content-Type: text/plain\r\n\r\n" + text + "\r\n--" + boundary + "--\r\n"));
            content.Headers.TryAddWithoutValidation("Content-Type", "multipart/form-data; boundary=" + boundary);
            return content;
        }

        private static Task<HttpResponseMessage> UploadAsync(HttpClient client, string controlId, string fileName, string text, string key = null,
            string module = UploadModule)
        {
            return client.PostAsync(module + "?key=" + (key ?? Guid.NewGuid().ToString("N")) + "&cid=" + controlId + "&multiple=true",
                UploadedFile(fileName, text));
        }

        [TestMethod]
        public async Task UploadOfTheSameFileAgainIsRefusedWithTheSamplesMessage()
        {
            // IgniteUI/igniteui-jquery#61: the answer was UTF-16, which igUpload cannot read, so the refused upload of
            // file-upload/upload-progress-manager (serverID3) looked uploaded.
            foreach ((SamplesBrowserFactory factory, string message) in new[]
            {
                (_english, "File already exists on server:"),
                (_japanese, "ファイルはサーバーに既に存在します:"),
            })
            {
                using HttpClient client = Client(factory); // one visitor: the sample remembers the visitor's files
                string fileName = "wrapper-tests-" + Guid.NewGuid().ToString("N") + ".txt";

                HttpResponseMessage first = await UploadAsync(client, "serverID3", fileName, "hello");
                Assert.AreEqual("<root></root>", Encoding.UTF8.GetString(await first.Content.ReadAsByteArrayAsync()));

                HttpResponseMessage second = await UploadAsync(client, "serverID3", fileName, "hello");
                Assert.AreEqual("text/xml; charset=utf-8", second.Content.Headers.ContentType?.ToString());
                string answer = Encoding.UTF8.GetString(await second.Content.ReadAsByteArrayAsync());
                StringAssert.StartsWith(answer, "<root><error>");
                StringAssert.Contains(answer, "<serverMessage>" + message + " " + fileName + ", 5, text/plain</serverMessage>");
            }
        }

        [TestMethod]
        public async Task UploadOverTheSizeLimitIsReportedAsTooLarge()
        {
            // IgniteUI/igniteui-jquery#62: without the app's buffering, the module's synchronous flush failed on this path.
            foreach (SamplesBrowserFactory factory in new[] { _english, _japanese })
            {
                using HttpClient client = Client(factory);
                string key = Guid.NewGuid().ToString("N");
                // file-upload/aspnet-mvc-helper's control; SamplesBrowser:MaxFileSizeLimit is 1 MB.
                HttpResponseMessage upload = await UploadAsync(client, "serverID1", "large.txt", new string('x', 1536 * 1024), key);
                Assert.AreEqual(HttpStatusCode.NotFound, upload.StatusCode);

                JObject status = JObject.Parse(await client.GetStringAsync("/IGUploadStatusHandler.ashx?key=" + key + "&command=status"));
                Assert.AreEqual(2, (int)status["error"]); // FileError.FileSizeExceeded
            }
        }

        [TestMethod]
        public async Task UploadStatusHandlerAnswersOnlyItsPath()
        {
            // IgniteUI/igniteui-jquery#63: the handler answered every request with key and command parameters, whatever its path, and the
            // rest of the pipeline then ran on the started response.
            foreach ((SamplesBrowserFactory factory, string message) in new[]
            {
                (_english, "File already exists on server:"),
                (_japanese, "ファイルはサーバーに既に存在します:"),
            })
            {
                using HttpClient client = Client(factory);
                JObject unknown = JObject.Parse(await client.GetStringAsync("/IGUploadStatusHandler.ashx?key=abc&command=status"));
                Assert.AreEqual(0, (int)unknown["bytesUploaded"]);

                HttpResponseMessage page = await client.GetAsync("/grid/overview?key=abc&command=status");
                Assert.AreEqual(HttpStatusCode.OK, page.StatusCode);
                Assert.AreEqual("text/html", page.Content.Headers.ContentType?.MediaType);
                StringAssert.Contains(await page.Content.ReadAsStringAsync(), "data-ig-chrome=\"header\"");

                // The status of a refused upload carries the sample's message, in the site's language.
                string fileName = "wrapper-tests-" + Guid.NewGuid().ToString("N") + ".txt";
                string key = Guid.NewGuid().ToString("N");
                await UploadAsync(client, "serverID3", fileName, "hello");
                await UploadAsync(client, "serverID3", fileName, "hello", key);
                JObject refused = JObject.Parse(await client.GetStringAsync("/IGUploadStatusHandler.ashx?key=" + key + "&command=status"));
                StringAssert.StartsWith((string)refused["serverMessage"], message + " " + fileName);
            }
        }

        [TestMethod]
        [DataRow("/grid/customize-updating", DisplayName = "grid/customize-updating")]
        [DataRow("/htmlsamples/grid/customize-updating.html", DisplayName = "grid/customize-updating on its own")]
        public async Task UploadStatusOfAPageInAFolderIsAnswered(string page)
        {
            // The review of IgniteUI/igniteui-jquery#63's fix: grid/customize-updating's igUpload has the default URLs, which are relative to the
            // page, so its status requests go to /grid/IGUploadStatusHandler.ashx; the handler answered only the root's.
            string status = new Uri(new Uri("http://localhost" + page), "IGUploadStatusHandler.ashx").AbsolutePath;
            string module = new Uri(new Uri("http://localhost" + page), UploadModule.TrimStart('/')).AbsolutePath;
            foreach ((SamplesBrowserFactory factory, string message) in new[]
            {
                (_english, "File already exists on server:"),
                (_japanese, "ファイルはサーバーに既に存在します:"),
            })
            {
                using HttpClient client = Client(factory);

                // The sample's control (serverID4), a file over SamplesBrowser:MaxFileSizeLimit (1 MB): the upload's
                // answer has no message, so igUpload asks the status for the error.
                string key = Guid.NewGuid().ToString("N");
                Assert.AreEqual(HttpStatusCode.NotFound, (await UploadAsync(client, "serverID4", "large.png", new string('x', 1536 * 1024), key, module)).StatusCode);
                HttpResponseMessage response = await client.GetAsync(status + "?key=" + key + "&command=status");
                Assert.AreEqual(HttpStatusCode.OK, response.StatusCode, status);
                Assert.AreEqual(2, (int)JObject.Parse(await response.Content.ReadAsStringAsync())["error"]); // FileError.FileSizeExceeded

                // The status answers carry the samples' messages in the site's language there too.
                string fileName = "wrapper-tests-" + Guid.NewGuid().ToString("N") + ".txt";
                string refusedKey = Guid.NewGuid().ToString("N");
                await UploadAsync(client, "serverID3", fileName, "hello", module: module);
                await UploadAsync(client, "serverID3", fileName, "hello", refusedKey, module);
                JObject refused = JObject.Parse(await client.GetStringAsync(status + "?key=" + refusedKey + "&command=status"));
                StringAssert.StartsWith((string)refused["serverMessage"], message + " " + fileName);
            }
        }

        [TestMethod]
        public async Task HierarchicalGridSamplesPageSortAndFilterOnTheServer()
        {
            // IgniteUI/igniteui-jquery#65: GetData() ignored these parameters unless the model was created with the request, as the samples' are.
            foreach (SamplesBrowserFactory factory in new[] { _english, _japanese })
            {
                using HttpClient client = AjaxClient(factory);
                JObject page = JObject.Parse(await client.GetStringAsync("/aspnet/HierarchicalGrid/GetCategoriesData?page=1&pageSize=5&pk=ID"));
                Assert.AreEqual(6, (int)page["Records"][0]["ID"]);
                int categories = (int)page["TotalRecordsCount"]; // 8 in English, 9 in Japanese

                JObject sorted = JObject.Parse(await client.GetStringAsync("/aspnet/HierarchicalGrid/GetCategoriesData?page=0&pageSize=5&pk=ID&sort(ID)=desc"));
                Assert.AreEqual(categories, (int)sorted["Records"][0]["ID"]);

                JObject filtered = JObject.Parse(await client.GetStringAsync("/aspnet/HierarchicalGrid/GetCategoriesData?page=0&pageSize=5&pk=ID&filter(ID)=equals(3)"));
                Assert.AreEqual(3, (int)filtered["Records"].Single()["ID"]);

                // The products of a category, paged: the child layout's request.
                JObject products = JObject.Parse(await client.GetStringAsync("/aspnet/HierarchicalGrid/GetProductsData?path=ID:1&layout=Products&page=0&pageSize=2&pk=ID"));
                Assert.AreEqual(2, products["Records"].Count());
                Assert.IsTrue(products["Records"].All(p => (int)p["CategoryID"] == 1));
            }
        }

        [TestMethod]
        public async Task GridAndComboDataActionsWriteTheirWholeAnswer()
        {
            // IgniteUI/igniteui-jquery#67: LargeJsonResult (and ComboJsonResult) completed before the body was written.
            foreach (SamplesBrowserFactory factory in new[] { _english, _japanese })
            {
                using HttpClient client = AjaxClient(factory);
                // grid/aspnet-mvc-helper, all 77 products on one page.
                JObject products = JObject.Parse(await client.GetStringAsync("/aspnet/Grid/GetProducts?page=0&pageSize=100&sort(ProductName)=asc"));
                Assert.AreEqual(77, products["Records"].Count());
                Assert.AreEqual(77, (int)products["TotalRecordsCount"]);

                // combo/aspnet-mvc-helper's employees.
                JArray employees = JArray.Parse(await client.GetStringAsync("/aspnet/Combo/employee-combo-data"));
                Assert.AreEqual(9, employees.Count);
            }
        }

        [TestMethod]
        public async Task TileManagerSampleHasACollapsibleSplitter()
        {
            // IgniteUI/igniteui-jquery#68: the wrapper had no SplitterOptions, so the sample's view could not set them.
            foreach (SamplesBrowserFactory factory in new[] { _english, _japanese })
            {
                using HttpClient client = Client(factory);
                string html = await client.GetStringAsync("/aspnet/TileManager/aspnet-mvc-helper");
                StringAssert.Contains(html, "splitterOptions: { enabled: true, collapsed: false, collapsible: true }");
            }
        }
    }
}
#endif
