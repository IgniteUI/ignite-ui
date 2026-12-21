using System.Linq;
using System.Net;
using System.Net.Http;
using System.Threading.Tasks;
using Infragistics.Web.AspNetCore.Tests.Infrastructure;
using Infragistics.Web.Mvc;
using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json.Linq;
using Xunit;

namespace Infragistics.Web.AspNetCore.Tests.TreeGrid
{
    public class TreeGridDataController : Controller
    {
        [TreeGridDataSourceAction]
        [HttpGet("treegrid/data")]
        public ActionResult Data()
        {
            return View(Employee.Hierarchy().AsQueryable());
        }
    }

    /// <summary>[TreeGridDataSourceAction] on the tree grid's AJAX requests (IgniteUI/igniteui-jquery#58).</summary>
    public class TreeGridDataSourceActionTests
    {
        private const string TreeGridRequest = "/treegrid/data?pk=ID&childDataKey=Employees&initialExpandDepth=-1";

        [Fact]
        public async Task AnswersAnAjaxRequestWithTheRecords()
        {
            await using TestSite site = await TestSite.StartAsync();
            HttpResponseMessage response = await site.CreateAjaxClient().GetAsync(TreeGridRequest);

            Assert.Equal(HttpStatusCode.OK, response.StatusCode);
            JObject json = JObject.Parse(await response.Content.ReadAsStringAsync());
            JArray records = (JArray)json["Records"];
            Assert.Equal(new[] { "Ann", "Bob", "Cid" }, records.Select(r => (string)r["Name"]));
            Assert.Equal(new[] { "Dan", "Eve" }, records[0]["Employees"].Select(r => (string)r["Name"]));
        }

        [Fact]
        public async Task AppliesTheRequestsSortingAndPaging()
        {
            await using TestSite site = await TestSite.StartAsync();
            HttpResponseMessage response = await site.CreateAjaxClient().GetAsync(TreeGridRequest + "&sort(Name)=desc&page=0&pageSize=2");

            Assert.Equal(HttpStatusCode.OK, response.StatusCode);
            JObject json = JObject.Parse(await response.Content.ReadAsStringAsync());
            Assert.Equal(new[] { "Cid", "Bob" }, ((JArray)json["Records"]).Select(r => (string)r["Name"]));
            Assert.Equal(3, (int)json["TotalRecordsCount"]);
        }

        [Fact]
        public async Task AnswersFilteringThatShowsAncestorsWithTheExpansionState()
        {
            // The parameters igTreeGrid sends for remote filtering with displayMode showWithAncestors.
            await using TestSite site = await TestSite.StartAsync();
            HttpResponseMessage response = await site.CreateAjaxClient().GetAsync(TreeGridRequest
                + "&dataLevelKey=__ig_options.dataLevel&expandedKey=__ig_options.expanded&filter(Name%3Astring)=startsWith(Da)"
                + "&filtering.fromLevel=0&filtering.toLevel=-1&__matchFiltering=__matchFiltering&filtering.displayMode=showWithAncestors");

            Assert.Equal(HttpStatusCode.OK, response.StatusCode);
            JObject json = JObject.Parse(await response.Content.ReadAsStringAsync());
            JToken ann = Assert.Single((JArray)json["Records"]);
            Assert.Equal("Ann", (string)ann["Name"]);
            Assert.True((bool)ann["__ig_options.expanded"]);
            JToken dan = Assert.Single((JArray)ann["Employees"]);
            Assert.Equal("Dan", (string)dan["Name"]);
            Assert.True((bool)dan["__matchFiltering"]);
        }

        [Fact]
        public async Task AnswersPagingOfAllLevelsWithTheDataLevels()
        {
            // The parameters igTreeGrid sends for remote paging with mode allLevels (tree-grid/editing-knockout).
            await using TestSite site = await TestSite.StartAsync();
            HttpResponseMessage response = await site.CreateAjaxClient().GetAsync("/treegrid/data?pk=ID&childDataKey=Employees&initialExpandDepth=0"
                + "&page=0&pageSize=2&paging.mode=allLevels&paging.contextRowMode=breadcrumb&dataLevelKey=__ig_options.dataLevel&expandedKey=__ig_options.expanded");

            Assert.Equal(HttpStatusCode.OK, response.StatusCode);
            JObject json = JObject.Parse(await response.Content.ReadAsStringAsync());
            JArray records = (JArray)json["Records"];
            Assert.Equal(new[] { "Ann", "Bob" }, records.Select(r => (string)r["Name"]));
            Assert.All(records, r => Assert.Equal(0, (int)r["__ig_options.dataLevel"]));
            Assert.Equal(3, (int)json["TotalRecordsCount"]);
        }
    }
}
