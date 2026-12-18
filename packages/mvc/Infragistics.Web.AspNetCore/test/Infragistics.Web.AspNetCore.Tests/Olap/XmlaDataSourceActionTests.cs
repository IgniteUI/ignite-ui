using System;
using System.Collections.Concurrent;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Text;
using System.Threading.Tasks;
using System.Xml.Linq;
using Infragistics.Olap;
using Infragistics.Web.AspNetCore.Tests.Infrastructure;
using Infragistics.Web.Mvc;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json.Linq;
using Xunit;

namespace Infragistics.Web.AspNetCore.Tests.Olap
{
    public class XmlaController : Controller
    {
        [XmlaDataSourceAction]
        [Route("xmla")]
        public ActionResult Data(string server)
        {
            return View(new XmlaDataSourceModel { ServerUrl = server });
        }

        [XmlaDataSourceAction]
        [Route("xmla/credentials/{password=secret}")]
        public ActionResult DataWithCredentials(string server, string password)
        {
            return View(new XmlaDataSourceModel { ServerUrl = server, ServerCredentials = new NetworkCredential("ann", password) });
        }

        [XmlaDataSourceAction]
        [Route("xmla/serializers")]
        public ActionResult DataWithSerializers(string server)
        {
            return View(new XmlaDataSourceModel
            {
                ServerUrl = server,
                RequestSerializer = new CubesRequestSerializer(),
                ResponseSerializer = new TypeResponseSerializer()
            });
        }

        [XmlaDataSourceAction]
        [Route("xmla/failing")]
        public ActionResult Failing()
        {
            throw new InvalidOperationException("The action failed.");
        }

        private class CubesRequestSerializer : IRemoteRequestSerializer
        {
            public string SerializeRequest(RemoteRequest request) => throw new NotSupportedException();

            public RemoteRequest DeserializeRequest(string request) => new RemoteRequest { Type = RemoteRequestType.DiscoverCubes };
        }

        private class TypeResponseSerializer : IRemoteResponseSerializer
        {
            public string SerializeResponse(object response, RemoteRequestType type) => $"\"{type}\"";

            public object DeserializeResponse(string response, RemoteRequestType type) => throw new NotSupportedException();
        }
    }

    /// <summary>
    /// [XmlaDataSourceAction] on the requests of an igOlapXmlaDataSource with the isRemote option. The requests are those it
    /// sends and the names in the answers those it reads (the JSON type serializers in infragistics.olapxmladatasource.js).
    /// </summary>
    public class XmlaDataSourceActionTests
    {
        private const string CatalogsRequest = "{\"t\":{\"_v\":0},\"p\":{},\"r\":null,\"par\":null,\"s\":null}";
        private const string CubesRequest = "{\"t\":{\"_v\":1},\"p\":{\"Catalog\":\"Sales\"},\"r\":{\"CATALOG_NAME\":\"Sales\"},\"par\":null,\"s\":null}";
        private const string StatementRequest = "{\"t\":{\"_v\":10},\"p\":{\"Catalog\":\"Sales\"},\"r\":null,\"par\":null,\"s\":\"SELECT FROM [Orders]\"}";

        private static readonly XNamespace Analysis = "urn:schemas-microsoft-com:xml-analysis";

        [Fact]
        public async Task AnswersADiscoverRequestWithTheNamesTheClientReads()
        {
            await using FakeXmlaServer server = await FakeXmlaServer.StartAsync(FakeXmlaServer.Result("Discover", FakeXmlaServer.Rowset,
                "<row><CATALOG_NAME>Sales</CATALOG_NAME><DESCRIPTION>All sales</DESCRIPTION></row><row><CATALOG_NAME>Stock</CATALOG_NAME></row>"));
            await using TestSite site = await TestSite.StartAsync();

            JToken json = await ReadAsync(await PostAsync(site, "/xmla", server, CatalogsRequest));

            Assert.Equal(new[] { "Sales", "Stock" }, json.Select(catalog => (string)catalog["n"]));
            Assert.Equal("All sales", (string)json[0]["d"]);
        }

        [Fact]
        public async Task SendsTheRestrictionsAndPropertiesToTheServer()
        {
            await using FakeXmlaServer server = await FakeXmlaServer.StartAsync(FakeXmlaServer.Result("Discover", FakeXmlaServer.Rowset,
                "<row><CATALOG_NAME>Sales</CATALOG_NAME><CUBE_NAME>Orders</CUBE_NAME><CUBE_TYPE>CUBE</CUBE_TYPE><CUBE_CAPTION>All orders</CUBE_CAPTION>"
                + "<LAST_SCHEMA_UPDATE>2026-01-02T03:04:05</LAST_SCHEMA_UPDATE><LAST_DATA_UPDATE>2026-01-02T03:04:05</LAST_DATA_UPDATE></row>"));
            await using TestSite site = await TestSite.StartAsync();

            JToken cube = Assert.Single(await ReadAsync(await PostAsync(site, "/xmla", server, CubesRequest)));

            Assert.Equal("Orders", (string)cube["n"]);
            Assert.Equal("All orders", (string)cube["c"]);
            var (body, contentType) = Assert.Single(server.Requests);
            XElement discover = XDocument.Parse(body).Descendants(Analysis + "Discover").Single();
            Assert.Equal("MDSCHEMA_CUBES", discover.Element(Analysis + "RequestType").Value);
            Assert.Equal("Sales", discover.Descendants().Single(e => e.Name.LocalName == "CATALOG_NAME").Value);
            Assert.Equal("Sales", discover.Descendants().Single(e => e.Name.LocalName == "Catalog").Value);
            Assert.Equal("text/xml", contentType);
        }

        [Fact]
        public async Task AnswersAStatementWithTheAxesAndCells()
        {
            await using FakeXmlaServer server = await FakeXmlaServer.StartAsync(FakeXmlaServer.Result("Execute", FakeXmlaServer.MdDataset,
                "<Axes><Axis name='Axis0'><Tuples><Tuple><Member Hierarchy='[Date]'><UName>[Date].[2026]</UName><Caption>2026</Caption>"
                + "<LName>[Date].[Year]</LName><LNum>1</LNum><DisplayInfo>65540</DisplayInfo><CHILDREN_CARDINALITY>4</CHILDREN_CARDINALITY>"
                + "</Member></Tuple></Tuples></Axis></Axes>"
                + "<CellData><Cell CellOrdinal='0'><Value>12.5</Value><FmtValue>$12.50</FmtValue></Cell></CellData>"));
            await using TestSite site = await TestSite.StartAsync();

            JToken json = await ReadAsync(await PostAsync(site, "/xmla", server, StatementRequest));

            Assert.False((bool)json["ie"]);
            JToken axis = Assert.Single(json["a"]);
            Assert.Equal("Axis0", (string)axis["n"]);
            JToken member = Assert.Single(Assert.Single(axis["t"])["m"]);
            Assert.Equal("[Date].[2026]", (string)member["un"]);
            Assert.Equal("2026", (string)member["c"]);
            Assert.Equal("4", (string)member["p"]["CHILDREN_CARDINALITY"]);
            JToken cell = Assert.Single(json["c"]);
            Assert.Equal(0, (int)cell["co"]);
            Assert.Equal("$12.50", (string)cell["p"]["FmtValue"]);
            string statement = XDocument.Parse(Assert.Single(server.Requests).Body).Descendants(Analysis + "Statement").Single().Value;
            Assert.Equal("SELECT FROM [Orders]", statement);
        }

        [Fact]
        public async Task AnswersAStatementWithoutAResultAsEmpty()
        {
            await using FakeXmlaServer server = await FakeXmlaServer.StartAsync(FakeXmlaServer.Result("Execute", FakeXmlaServer.Empty, ""));
            await using TestSite site = await TestSite.StartAsync();

            JToken json = await ReadAsync(await PostAsync(site, "/xmla", server, StatementRequest));

            Assert.True((bool)json["ie"]);
        }

        [Fact]
        public async Task AuthenticatesWithTheCredentialsOfTheModel()
        {
            string expected = "Basic " + Convert.ToBase64String(Encoding.UTF8.GetBytes("ann:secret"));
            await using FakeXmlaServer server = await FakeXmlaServer.StartAsync(context =>
            {
                if (context.Request.Headers.Authorization == expected)
                {
                    return FakeXmlaServer.Result("Discover", FakeXmlaServer.Rowset, "<row><CATALOG_NAME>Sales</CATALOG_NAME></row>")(context);
                }

                context.Response.StatusCode = StatusCodes.Status401Unauthorized;
                context.Response.Headers.WWWAuthenticate = "Basic realm=\"olap\"";
                return Task.CompletedTask;
            });
            await using TestSite site = await TestSite.StartAsync();

            Assert.Single(await ReadAsync(await PostAsync(site, "/xmla/credentials", server, CatalogsRequest)));
        }

        [Fact]
        public async Task ReusesTheConnectionForRequestsWithTheSameCredentials()
        {
            ConcurrentQueue<string> connections = new ConcurrentQueue<string>();
            await using FakeXmlaServer server = await StartServerWithSignInAsync(connections);
            await using TestSite site = await TestSite.StartAsync();

            for (int i = 0; i < 3; i++)
            {
                await ReadAsync(await PostAsync(site, "/xmla/credentials", server, CatalogsRequest));
            }

            Assert.Single(connections.Distinct());
        }

        // A server can keep a connection signed in, as with NTLM, so it must not get a request with other credentials.
        [Fact]
        public async Task DoesNotShareTheConnectionWithOtherCredentials()
        {
            ConcurrentQueue<string> connections = new ConcurrentQueue<string>();
            await using FakeXmlaServer server = await StartServerWithSignInAsync(connections);
            await using TestSite site = await TestSite.StartAsync();

            await ReadAsync(await PostAsync(site, "/xmla/credentials", server, CatalogsRequest));
            string[] first = connections.ToArray();
            connections.Clear();
            await ReadAsync(await PostAsync(site, "/xmla/credentials/other", server, CatalogsRequest));

            Assert.NotEmpty(connections);
            Assert.Empty(connections.Intersect(first));
        }

        [Fact]
        public async Task UsesTheSerializersOfTheModel()
        {
            await using FakeXmlaServer server = await FakeXmlaServer.StartAsync(FakeXmlaServer.Result("Discover", FakeXmlaServer.Rowset, ""));
            await using TestSite site = await TestSite.StartAsync();

            JToken json = await ReadAsync(await PostAsync(site, "/xmla/serializers", server, "any request"));

            Assert.Equal("DiscoverCubes", (string)json);
        }

        [Fact]
        public async Task AnswersAnUnknownRequestTypeWithBadRequest()
        {
            await using FakeXmlaServer server = await FakeXmlaServer.StartAsync(FakeXmlaServer.Result("Discover", FakeXmlaServer.Rowset, ""));
            await using TestSite site = await TestSite.StartAsync();

            HttpResponseMessage response = await PostAsync(site, "/xmla", server, CatalogsRequest.Replace("\"_v\":0", "\"_v\":99"));

            Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
            Assert.Empty(server.Requests);
        }

        [Fact]
        public async Task FailsWithTheMessageOfASoapFault()
        {
            await using FakeXmlaServer server = await FakeXmlaServer.StartAsync(FakeXmlaServer.Soap(
                "<soap:Fault><faultcode>XMLAnalysisError.0xc10f0014</faultcode><faultstring>The Orders cube does not exist.</faultstring></soap:Fault>"));
            await using TestSite site = await TestSite.StartAsync();

            Exception error = await Assert.ThrowsAnyAsync<Exception>(() => PostAsync(site, "/xmla", server, StatementRequest));

            Assert.Equal("The Orders cube does not exist.", error.Message);
        }

        [Theory]
        [InlineData(StatusCodes.Status500InternalServerError, "")]
        [InlineData(StatusCodes.Status200OK, "<html>Not XMLA</html>")]
        [InlineData(StatusCodes.Status200OK, "not XML")]
        public async Task FailsWhenTheServersResponseCannotBeRead(int status, string body)
        {
            await using FakeXmlaServer server = await FakeXmlaServer.StartAsync(context =>
            {
                context.Response.StatusCode = status;
                return context.Response.WriteAsync(body);
            });
            await using TestSite site = await TestSite.StartAsync();

            Task request = PostAsync(site, "/xmla", server, CatalogsRequest);

            // It fails, and does not wait for a result that never comes.
            Assert.Same(request, await Task.WhenAny(request, Task.Delay(TimeSpan.FromSeconds(30))));
            Assert.True(request.IsFaulted);
        }

        [Fact]
        public async Task PassesOnTheExceptionOfTheAction()
        {
            await using FakeXmlaServer server = await FakeXmlaServer.StartAsync(FakeXmlaServer.Soap(""));
            await using TestSite site = await TestSite.StartAsync();

            InvalidOperationException error =
                await Assert.ThrowsAsync<InvalidOperationException>(() => PostAsync(site, "/xmla/failing", server, CatalogsRequest));

            Assert.Equal("The action failed.", error.Message);
        }

        /// <summary>Starts a server that takes any user with Basic authentication and notes the connection of each request.</summary>
        private static Task<FakeXmlaServer> StartServerWithSignInAsync(ConcurrentQueue<string> connections)
        {
            return FakeXmlaServer.StartAsync(context =>
            {
                connections.Enqueue(context.Connection.Id);
                if (context.Request.Headers.Authorization.Count > 0)
                {
                    return FakeXmlaServer.Result("Discover", FakeXmlaServer.Rowset, "<row><CATALOG_NAME>Sales</CATALOG_NAME></row>")(context);
                }

                context.Response.StatusCode = StatusCodes.Status401Unauthorized;
                context.Response.Headers.WWWAuthenticate = "Basic realm=\"olap\"";
                return Task.CompletedTask;
            });
        }

        private static Task<HttpResponseMessage> PostAsync(TestSite site, string path, FakeXmlaServer server, string request)
        {
            return site.CreateAjaxClient().PostAsync(path + "?server=" + Uri.EscapeDataString(server.Url),
                new StringContent(request, Encoding.UTF8, "application/json"));
        }

        private static async Task<JToken> ReadAsync(HttpResponseMessage response)
        {
            Assert.Equal(HttpStatusCode.OK, response.StatusCode);
            Assert.Equal("application/json", response.Content.Headers.ContentType.MediaType);
            return JToken.Parse(await response.Content.ReadAsStringAsync());
        }
    }
}
