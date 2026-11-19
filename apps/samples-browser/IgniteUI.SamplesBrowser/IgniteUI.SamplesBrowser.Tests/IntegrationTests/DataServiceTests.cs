using System.Linq;
using System.Net;
using System.Net.Http;
using System.Text;
using System.Threading.Tasks;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using Newtonsoft.Json.Linq;

namespace IgniteUI.SamplesBrowser.Tests.IntegrationTests
{
    /// <summary>The data service (/api, DataController): the answers the samples rely on.</summary>
    [TestClass]
    public class DataServiceTests
    {
        private static SamplesBrowserFactory _factory;

        [ClassInitialize]
        public static void Start(TestContext context)
        {
            _factory = new SamplesBrowserFactory();
        }

        [ClassCleanup]
        public static void Stop()
        {
            _factory.Dispose();
        }

        [TestMethod]
        public async Task ProductsPageWithInlineCount()
        {
            using HttpClient client = _factory.CreateClient();
            HttpResponseMessage response = await client.GetAsync("/api/products?$top=2&$skip=1&$inlinecount=allpages");
            Assert.AreEqual(HttpStatusCode.OK, response.StatusCode);
            Assert.AreEqual("application/json", response.Content.Headers.ContentType.MediaType);
            JObject json = JObject.Parse(await response.Content.ReadAsStringAsync());
            Assert.AreEqual(77, (int)json["Count"]);
            Assert.AreEqual(2, json["Results"].Count());
            Assert.AreEqual("Chang", (string)json["Results"][0]["ProductName"]);
        }

        [TestMethod]
        public async Task JsonpWrapsTheAnswerInDResults()
        {
            using HttpClient client = _factory.CreateClient();
            HttpResponseMessage response = await client.GetAsync("/api/employees?$top=1&callback=jQuery123_456");
            string body = await response.Content.ReadAsStringAsync();
            Assert.AreEqual("application/javascript", response.Content.Headers.ContentType.MediaType);
            StringAssert.StartsWith(body, "jQuery123_456({ \"d\" : { \"results\": [");
            StringAssert.EndsWith(body, "}})");
            JArray results = JArray.Parse(body.Substring("jQuery123_456({ \"d\" : { \"results\": ".Length, body.Length - "jQuery123_456({ \"d\" : { \"results\": ".Length - 3));
            Assert.AreEqual("Nancy Davolio", (string)results[0]["Name"]);
        }

        [TestMethod]
        public async Task BadRequestsAreAnsweredWithAMessage()
        {
            using HttpClient client = _factory.CreateClient();
            foreach (string url in new[] { "/api/products?$filter=Foo%20eq%201", "/api/products?callback=alert(1)//", "/api/gridperformance?rowsCount=100000&databind=true&colscount=3" })
            {
                HttpResponseMessage response = await client.GetAsync(url);
                Assert.AreEqual(HttpStatusCode.BadRequest, response.StatusCode, url);
                Assert.IsNotNull(JObject.Parse(await response.Content.ReadAsStringAsync())["Message"], url);
            }
        }

        [TestMethod]
        public async Task GridPerformanceReturnsTheRequestedColumns()
        {
            using HttpClient client = _factory.CreateClient();
            JObject json = JObject.Parse(await client.GetStringAsync("/api/gridperformance?rowsCount=50&databind=true&colscount=2&page=1&pageSize=10"));
            Assert.AreEqual(50, (int)json["TotalRecordsCount"]);
            Assert.AreEqual(10, json["Records"].Count());
            CollectionAssert.AreEqual(new[] { "ID", "FirstName" }, ((JObject)json["Records"][0]).Properties().Select(p => p.Name).ToArray());
            Assert.AreEqual(11, (int)json["Records"][0]["ID"]);
        }

        /// <summary>grid/rest-editing: a visitor's PUT, POST (to "orders/", with the slash) and DELETE are kept.</summary>
        [TestMethod]
        public async Task OrdersCanBeChangedByTheVisitor()
        {
            using HttpClient client = _factory.CreateClient();
            string Order(string filter) => "/api/orders?$filter=" + WebUtility.UrlEncode(filter) + "&$select=OrderID,ShipName";
            await client.GetStringAsync(Order("OrderID eq 10248"));

            HttpResponseMessage put = await client.PutAsync("/api/orders/10248", Json("{\"OrderID\":10248,\"ShipName\":\"Changed\"}"));
            Assert.AreEqual(HttpStatusCode.OK, put.StatusCode);
            HttpResponseMessage post = await client.PostAsync("/api/orders/", Json("{\"OrderID\":99999,\"ShipName\":\"Added\"}"));
            Assert.AreEqual(HttpStatusCode.Created, post.StatusCode);
            HttpResponseMessage delete = await client.DeleteAsync("/api/orders/10249");
            Assert.AreEqual(HttpStatusCode.OK, delete.StatusCode);

            JArray changed = JArray.Parse(await client.GetStringAsync(Order("OrderID eq 10248 or OrderID eq 10249 or OrderID eq 99999")));
            CollectionAssert.AreEqual(new[] { "10248 Changed", "99999 Added" }, changed.Select(o => o["OrderID"] + " " + o["ShipName"]).ToArray());

            // Another visitor still has the original orders.
            using HttpClient other = _factory.CreateClient();
            JArray original = JArray.Parse(await other.GetStringAsync(Order("OrderID eq 10248 or OrderID eq 10249 or OrderID eq 99999")));
            Assert.AreEqual(2, original.Count);
            Assert.AreEqual("Vins et alcools Chevalier", (string)original[0]["ShipName"]);

            Assert.AreEqual(HttpStatusCode.NotFound, (await client.DeleteAsync("/api/orders/10249")).StatusCode);
        }

        private static StringContent Json(string json)
        {
            return new StringContent(json, Encoding.UTF8, "application/json");
        }
    }
}
