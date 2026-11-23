using IgniteUI.DevSamples.Hosting;
using IgniteUI.DevSamples.Models;
using Infragistics.Web.Mvc;
using Microsoft.AspNetCore.Mvc;

namespace IgniteUI.DevSamples.Controllers;

/// <summary>The tree grid's wrapper samples, ported from the MVC 5 project samples/treegrid/MVC.</summary>
public sealed class TreeGridController : Controller
{
    [Sample("tree-grid", "Remote data with sorting (GridDataSourceAction)")]
    public IActionResult RemoteData() => View(new CustomersViewModel { Customers = CustomerData.Small() });

    /// <summary>The data of <see cref="RemoteData"/>: GridDataSourceAction answers the grid's Ajax request with JSON.</summary>
    [GridDataSourceAction]
    public IActionResult RemoteDataSource() => View(CustomerData.Small().AsQueryable());

    [Sample("tree-grid", "Load on demand with sorting and filtering")]
    public IActionResult LoadOnDemand() => View(new CustomersViewModel { Customers = CustomerData.ByPath(null) });

    [ActionName("data-on-demand")]
    public IActionResult DataOnDemand(string? path)
    {
        var model = new TreeGridModel();
        model.Features.Add(new GridSorting());
        model.Features.Add(new GridFiltering());
        model.DataSource = CustomerData.ByPath(path).AsQueryable();
        return model.GetData(HttpContext);
    }

    [Sample("tree-grid", "Remote paging of all levels")]
    public IActionResult RemotePaging() => View(new CustomersViewModel { Customers = CustomerData.Large() });

    [ActionName("remote-paging")]
    public IActionResult RemotePagingData()
    {
        var model = new TreeGridModel
        {
            InitialExpandDepth = 2,
            ChildDataKey = "MyCustomers",
            PrimaryKey = "ID",
            DataSourceSettings = new TreeGridDataSourceSettings
            {
                PropertyDataLevel = "level",
                PropertyExpanded = "expansionState",
                InitialFlatDataView = true,
            },
            DataSource = CustomerData.Large().AsQueryable(),
        };
        model.Features.Add(new TreeGridPaging
        {
            Type = OpType.Remote,
            Mode = TreeGridPagingMode.AllLevels,
            ContextRowMode = TreeGridPagingContextRowMode.Breadcrumb,
        });
        return model.GetData(HttpContext);
    }
}
