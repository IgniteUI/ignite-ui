using System;
using System.Collections.Generic;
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
    public class Assignment
    {
        public int ID { get; set; }
        public int EmployeeID { get; set; }
        public string Name { get; set; }
    }

    /// <summary>Controller actions that answer a grid's requests for data with GridModel.GetData, as the documentation shows.</summary>
    public class GridDataController : Controller
    {
        // Ann, Bob, Cid, Dan, Eve, Fay.
        internal static IQueryable<Employee> Employees()
        {
            return Employee.Hierarchy().SelectMany(e => new[] { e }.Concat(e.Employees ?? new List<Employee>()))
                .Select(e => new Employee { ID = e.ID, Name = e.Name }).OrderBy(e => e.Name).ToList().AsQueryable();
        }

        // Ann's assignments A1 to A5, and Bob's B1.
        internal static IQueryable<Assignment> Assignments()
        {
            return Enumerable.Range(1, 5).Select(i => new Assignment { ID = i, EmployeeID = 1, Name = "A" + i })
                .Concat(new[] { new Assignment { ID = 6, EmployeeID = 2, Name = "B1" } }).AsQueryable();
        }

        private static GridModel Paged(GridModel model)
        {
            model.PrimaryKey = "ID";
            model.DataSource = Employees();
            model.Features.Add(new GridSorting { Type = OpType.Remote });
            model.Features.Add(new GridPaging { Type = OpType.Remote, PageSize = 2 });
            return model;
        }

        private static GridModel Hierarchical(GridModel model)
        {
            model.PrimaryKey = "ID";
            model.AutoGenerateColumns = false;
            model.Columns.Add(new GridColumn { Key = "ID", DataType = "number" });
            model.Columns.Add(new GridColumn { Key = "Name", DataType = "string" });
            var assignments = new GridColumnLayoutModel { Key = "Assignments", PrimaryKey = "ID", ForeignKey = "EmployeeID", AutoGenerateColumns = false };
            assignments.Columns.Add(new GridColumn { Key = "ID", DataType = "number" });
            assignments.Columns.Add(new GridColumn { Key = "EmployeeID", DataType = "number" });
            assignments.Columns.Add(new GridColumn { Key = "Name", DataType = "string" });
            model.ColumnLayouts.Add(assignments);
            model.Features.Add(new GridPaging { Type = OpType.Remote, Inherit = true, PageSize = 2 });
            model.DataSource = Assignments();
            return model;
        }

        [HttpGet("grid/created-with-the-request")]
        public LargeJsonResult CreatedWithTheRequest() => Paged(new GridModel(HttpContext)).GetData();

        [HttpGet("grid/given-the-request")]
        public LargeJsonResult GivenTheRequest() => Paged(new GridModel()).GetData(HttpContext);

        [HttpGet("grid/without-the-request")]
        public LargeJsonResult WithoutTheRequest() => Paged(new GridModel()).GetData();

        [HttpGet("grid/local")]
        public LargeJsonResult Local() => new GridModel { PrimaryKey = "ID", DataSource = Employees() }.GetData();

        [HttpGet("grid/children-given-the-request")]
        public LargeJsonResult ChildrenGivenTheRequest(string path, string layout) => Hierarchical(new GridModel()).GetData(HttpContext, path, layout);

        [HttpGet("grid/children-without-the-request")]
        public LargeJsonResult ChildrenWithoutTheRequest(string path, string layout) => Hierarchical(new GridModel()).GetData(path, layout);
    }

    /// <summary>GridModel.GetData and the request's remote paging, sorting and filtering (IgniteUI/igniteui-jquery#65).</summary>
    public class GridModelRequestTests
    {
        private const string SecondPageSortedDescending = "?page=1&pageSize=2&sort(Name)=desc";

        private static async Task<string[]> NamesAsync(HttpResponseMessage response)
        {
            Assert.Equal(HttpStatusCode.OK, response.StatusCode);
            JObject json = JObject.Parse(await response.Content.ReadAsStringAsync());
            return ((JArray)json["Records"]).Select(r => (string)r["Name"]).ToArray();
        }

        [Theory]
        [InlineData("/grid/created-with-the-request")]
        [InlineData("/grid/given-the-request")]
        public async Task AppliesTheRequestsPagingAndSorting(string action)
        {
            await using TestSite site = await TestSite.StartAsync();
            // Fay, Eve | Dan, Cid | Bob, Ann
            Assert.Equal(new[] { "Dan", "Cid" }, await NamesAsync(await site.CreateClient().GetAsync(action + SecondPageSortedDescending)));
        }

        [Fact]
        public async Task FailsWithoutTheRequestInsteadOfIgnoringRemoteFeatures()
        {
            await using TestSite site = await TestSite.StartAsync();
            InvalidOperationException error = await Assert.ThrowsAsync<InvalidOperationException>(
                () => site.CreateClient().GetAsync("/grid/without-the-request" + SecondPageSortedDescending));
            Assert.Contains("GridModel(HttpContext)", error.Message);
            Assert.Contains("GetData(HttpContext)", error.Message);
        }

        [Fact]
        public async Task AnswersWithoutTheRequestWhenNothingIsRemote()
        {
            await using TestSite site = await TestSite.StartAsync();
            Assert.Equal(new[] { "Ann", "Bob", "Cid", "Dan", "Eve", "Fay" }, await NamesAsync(await site.CreateClient().GetAsync("/grid/local")));
        }

        [Fact]
        public async Task AppliesTheRequestsPagingToAChildLayout()
        {
            await using TestSite site = await TestSite.StartAsync();
            HttpResponseMessage response = await site.CreateClient().GetAsync("/grid/children-given-the-request?path=ID:1&layout=Assignments&page=1&pageSize=2");
            Assert.Equal(new[] { "A3", "A4" }, await NamesAsync(response));

            await Assert.ThrowsAsync<InvalidOperationException>(
                () => site.CreateClient().GetAsync("/grid/children-without-the-request?path=ID:1&layout=Assignments&page=1&pageSize=2"));
        }
    }
}
