using System.IO;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Text;
using System.Threading.Tasks;
using Infragistics.Web.AspNetCore.Tests.Infrastructure;
using Infragistics.Web.Mvc;
using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json.Linq;
using Xunit;

namespace Infragistics.Web.AspNetCore.Tests.Grid
{
    /// <summary>Grid data requests sent with POST (requestType "POST"), whose parameters are in the body.</summary>
    public class GridPostController : Controller
    {
        private static GridModel Paged(GridModel model)
        {
            model.PrimaryKey = "ID";
            model.DataSource = GridDataController.Employees();
            model.Features.Add(new GridSorting { Type = OpType.Remote });
            model.Features.Add(new GridPaging { Type = OpType.Remote, PageSize = 2 });
            return model;
        }

        [GridDataSourceAction]
        [HttpPost("grid-post/attribute")]
        public ActionResult Attribute()
        {
            return View(GridDataController.Employees());
        }

        [HttpPost("grid-post/get-data")]
        public LargeJsonResult GetData()
        {
            return Paged(new GridModel(HttpContext)).GetData();
        }

        [HttpPost("grid-post/get-data-async")]
        public Task<LargeJsonResult> GetDataAsync()
        {
            return Paged(new GridModel(HttpContext)).GetDataAsync();
        }
    }

    /// <summary>
    /// The paging and sorting of grid data requests sent with POST (IgniteUI/igniteui-jquery#66): the model applies them although it reads them
    /// from the body asynchronously.
    /// </summary>
    public class GridPostRequestTests
    {
        // What igDataSource sends with requestType "POST": the parameters as a JSON string, with jQuery's default content type.
        private const string Parameters = "{\"page\":\"1\",\"pageSize\":\"2\",\"sort(Name)\":\"desc\"}";

        /// <summary>A body that arrives after a while, so that the server's read of it does not complete at once.</summary>
        private sealed class SlowContent : HttpContent
        {
            private readonly byte[] _body = Encoding.UTF8.GetBytes(Parameters);

            public SlowContent()
            {
                Headers.TryAddWithoutValidation("Content-Type", "application/x-www-form-urlencoded; charset=UTF-8");
            }

            protected override async Task SerializeToStreamAsync(Stream stream, TransportContext context)
            {
                await Task.Delay(200);
                await stream.WriteAsync(_body, 0, _body.Length);
            }

            protected override bool TryComputeLength(out long length)
            {
                length = _body.Length;
                return true;
            }
        }

        private static async Task<string[]> PostAsync(TestSite site, string url)
        {
            HttpResponseMessage response = await site.CreateAjaxClient().PostAsync(url, new SlowContent());
            Assert.Equal(HttpStatusCode.OK, response.StatusCode);
            JObject json = JObject.Parse(await response.Content.ReadAsStringAsync());
            Assert.Equal(6, (int)json["TotalRecordsCount"]);
            return ((JArray)json["Records"]).Select(r => (string)r["Name"]).ToArray();
        }

        [Theory]
        [InlineData("/grid-post/attribute")]
        [InlineData("/grid-post/get-data")]
        [InlineData("/grid-post/get-data-async")]
        public async Task AppliesThePagingAndSortingOfThePostedParameters(string url)
        {
            await using TestSite site = await TestSite.StartAsync();
            for (int i = 0; i < 3; i++)
            {
                // Fay, Eve | Dan, Cid | Bob, Ann
                Assert.Equal(new[] { "Dan", "Cid" }, await PostAsync(site, url));
            }
        }
    }
}
