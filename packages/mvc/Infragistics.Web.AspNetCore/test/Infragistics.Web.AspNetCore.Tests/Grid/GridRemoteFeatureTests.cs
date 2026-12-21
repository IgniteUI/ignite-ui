using System;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Threading.Tasks;
using Infragistics.Web.AspNetCore.Tests.Infrastructure;
using Infragistics.Web.Mvc;
using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json.Linq;
using Xunit;

namespace Infragistics.Web.AspNetCore.Tests.Grid
{
    /// <summary>A grid whose remote features have no Type, as code often leaves them: remote because of DataSourceUrl.</summary>
    public class DefaultTypeGridController : Controller
    {
        private static GridModel DefaultTypes(GridModel model)
        {
            model.PrimaryKey = "ID";
            model.DataSource = GridDataController.Employees();
            model.DataSourceUrl = "/grid/default-types";
            model.Features.Add(new GridSorting());
            model.Features.Add(new GridPaging { PageSize = 2 });
            return model;
        }

        [HttpGet("grid/default-types-given-the-request")]
        public LargeJsonResult GivenTheRequest() => DefaultTypes(new GridModel()).GetData(HttpContext);

        [HttpGet("grid/default-types-without-the-request")]
        public LargeJsonResult WithoutTheRequest() => DefaultTypes(new GridModel()).GetData();
    }

    /// <summary>
    /// The features that make GridModel.GetData() fail without the request (IgniteUI/igniteui-jquery#65): those whose TransformDataSource reads
    /// the request's parameters, by each feature's own rule for its Type, also in child layouts (review of IgniteUI/igniteui-jquery#106).
    /// </summary>
    public class GridRemoteFeatureTests
    {
        private const string DataSourceUrl = "/grid/data";

        private static GridFeature Feature(string name, OpType? type)
        {
            switch (name)
            {
                case "paging": return type == null ? new GridPaging { PageSize = 2 } : new GridPaging { Type = type, PageSize = 2 };
                case "sorting": return type == null ? new GridSorting() : new GridSorting { Type = type };
                case "filtering": return type == null ? new GridFiltering() : new GridFiltering { Type = type };
                case "summaries": return type == null ? new GridSummaries() : new GridSummaries { Type = type };
                case "group by": return type == null ? new GridGroupBy() : new GridGroupBy { Type = type };
                case "append rows on demand": return type == null ? new GridAppendRowsOnDemand { ChunkSize = 2 } : new GridAppendRowsOnDemand { Type = type, ChunkSize = 2 };
                case "tree grid paging": return type == null ? new TreeGridPaging { PageSize = 2 } : new TreeGridPaging { Type = type, PageSize = 2 };
                case "tree grid sorting": return type == null ? new TreeGridSorting() : new TreeGridSorting { Type = type };
                case "tree grid filtering": return type == null ? new TreeGridFiltering() : new TreeGridFiltering { Type = type };
                default: throw new ArgumentException(name);
            }
        }

        private static GridModel Model(string feature, OpType? type, string dataSourceUrl)
        {
            GridModel model;
            if (feature.StartsWith("tree grid"))
            {
                model = new TreeGridModel { ChildDataKey = "Employees", DataSource = Employee.Hierarchy().AsQueryable() };
            }
            else
            {
                model = new GridModel { DataSource = GridDataController.Employees() };
            }
            model.PrimaryKey = "ID";
            model.DataSourceUrl = dataSourceUrl;
            model.Features.Add(Feature(feature, type));
            return model;
        }

        [Theory]
        // Paging and append rows on demand page an unset Type when the grid has a data source URL (as the client
        // makes an unset Type remote for a remote data source); sorting, filtering and summaries apply the request's
        // expressions whatever their Type, which the client sends in the same case.
        [InlineData("paging", null, DataSourceUrl)]
        [InlineData("sorting", null, DataSourceUrl)]
        [InlineData("filtering", null, DataSourceUrl)]
        [InlineData("summaries", null, DataSourceUrl)]
        [InlineData("append rows on demand", null, DataSourceUrl)]
        [InlineData("tree grid paging", null, DataSourceUrl)]
        [InlineData("tree grid sorting", null, DataSourceUrl)]
        [InlineData("tree grid filtering", null, DataSourceUrl)]
        // Group by groups on the server unless its Type is Local.
        [InlineData("group by", null, null)]
        [InlineData("group by", null, DataSourceUrl)]
        // Remote, as before.
        [InlineData("paging", OpType.Remote, null)]
        [InlineData("sorting", OpType.Remote, null)]
        [InlineData("group by", OpType.Remote, null)]
        public void FailsWithoutTheRequestForARemoteFeature(string feature, OpType? type, string dataSourceUrl)
        {
            GridModel model = Model(feature, type, dataSourceUrl);
            InvalidOperationException error = Assert.Throws<InvalidOperationException>(() => model.GetData());
            Assert.Contains("(HttpContext)", error.Message);
        }

        [Theory]
        [InlineData("paging", OpType.Local, DataSourceUrl)]
        [InlineData("sorting", OpType.Local, DataSourceUrl)]
        [InlineData("filtering", OpType.Local, DataSourceUrl)]
        [InlineData("summaries", OpType.Local, DataSourceUrl)]
        [InlineData("group by", OpType.Local, DataSourceUrl)]
        [InlineData("tree grid sorting", OpType.Local, DataSourceUrl)]
        [InlineData("tree grid filtering", OpType.Local, DataSourceUrl)]
        // Without a data source URL, an unset Type is local for these.
        [InlineData("paging", null, null)]
        [InlineData("sorting", null, null)]
        [InlineData("filtering", null, null)]
        [InlineData("summaries", null, null)]
        public void AnswersWithoutTheRequestForALocalFeature(string feature, OpType? type, string dataSourceUrl)
        {
            GridModel model = Model(feature, type, dataSourceUrl);
            JObject json = JObject.FromObject(model.GetData().Value);
            Assert.NotEmpty((JArray)json["Records"]);
        }

        // Ann's assignments, for GetData(path, layout) as a hierarchical grid's controller answers a child layout's rows.
        private static GridModel Hierarchical(string dataSourceUrl, string layoutDataSourceUrl, GridFeature childFeature)
        {
            var model = new GridModel { PrimaryKey = "ID", AutoGenerateColumns = false, DataSource = GridDataController.Assignments(), DataSourceUrl = dataSourceUrl };
            model.Columns.Add(new GridColumn { Key = "ID", DataType = "number" });
            model.Columns.Add(new GridColumn { Key = "Name", DataType = "string" });
            var assignments = new GridColumnLayoutModel
            {
                Key = "Assignments", PrimaryKey = "ID", ForeignKey = "EmployeeID", AutoGenerateColumns = false, DataSourceUrl = layoutDataSourceUrl,
            };
            assignments.Columns.Add(new GridColumn { Key = "ID", DataType = "number" });
            assignments.Columns.Add(new GridColumn { Key = "EmployeeID", DataType = "number" });
            assignments.Columns.Add(new GridColumn { Key = "Name", DataType = "string" });
            assignments.Features.Add(childFeature);
            model.ColumnLayouts.Add(assignments);
            return model;
        }

        [Fact]
        public void FailsWithoutTheRequestForARemoteFeatureOfAChildLayout()
        {
            // A layout without a data source URL of its own gets its rows through the model's.
            Assert.Throws<InvalidOperationException>(() => Hierarchical(DataSourceUrl, null, new GridPaging { PageSize = 2 }).GetData("ID:1", "Assignments"));
            Assert.Throws<InvalidOperationException>(() => Hierarchical(null, DataSourceUrl, new GridSorting()).GetData("ID:1", "Assignments"));
            Assert.Throws<InvalidOperationException>(() => Hierarchical(null, null, new GridGroupBy()).GetData("ID:1", "Assignments"));
        }

        [Fact]
        public void AnswersWithoutTheRequestForALocalFeatureOfAChildLayout()
        {
            Assert.Equal(5, ((JArray)JObject.FromObject(Hierarchical(null, null, new GridPaging { PageSize = 2 }).GetData("ID:1", "Assignments").Value)["Records"]).Count);
            Assert.Equal(5, ((JArray)JObject.FromObject(Hierarchical(DataSourceUrl, null, new GridPaging { Type = OpType.Local, PageSize = 2 })
                .GetData("ID:1", "Assignments").Value)["Records"]).Count);
        }

        [Fact]
        public async Task AppliesOrRequiresTheRequestForFeaturesWithoutAType()
        {
            // The review's case: an unset Type with a data source URL is remote, so without the request GetData()
            // answered the first page, unsorted, whatever the request asked for.
            await using TestSite site = await TestSite.StartAsync();
            HttpResponseMessage response = await site.CreateClient().GetAsync("/grid/default-types-given-the-request?page=1&pageSize=2&sort(Name)=desc");
            Assert.Equal(HttpStatusCode.OK, response.StatusCode);
            JObject json = JObject.Parse(await response.Content.ReadAsStringAsync());
            Assert.Equal(new[] { "Dan", "Cid" }, ((JArray)json["Records"]).Select(r => (string)r["Name"]).ToArray());

            await Assert.ThrowsAsync<InvalidOperationException>(
                () => site.CreateClient().GetAsync("/grid/default-types-without-the-request?page=1&pageSize=2&sort(Name)=desc"));
        }
    }
}
