using IgniteUI.DevSamples.Hosting;
using IgniteUI.DevSamples.Models;
using Infragistics.Web.Mvc;
using Microsoft.AspNetCore.Mvc;

namespace IgniteUI.DevSamples.Controllers;

/// <summary>
/// The grid's wrapper samples, ported from the MVC 5 projects samples/grid/mvcsamples/UnboundColumns (the
/// DefinedColumns page) and samples/treegrid/MVC (its flat grid page).
/// </summary>
public sealed class GridController : Controller
{
    [Sample("grid", "Remote paging (GridDataSourceAction)")]
    public IActionResult RemotePaging() => View(new CustomersViewModel { Customers = CustomerData.Large() });

    [GridDataSourceAction]
    public IActionResult RemotePagingData() => View(CustomerData.Large().AsQueryable());

    [Sample("grid", "Unbound columns in a hierarchical grid with multi-column headers")]
    public IActionResult UnboundColumns() => View(new GridViewModel { Grid = ProjectsGrid() });

    public IActionResult BindProjects() => ProjectsGrid().GetData(HttpContext);

    public IActionResult BindDevelopers(string path, string layout)
    {
        GridModel grid = ProjectsGrid();
        grid.DataSource = ProjectData.Developers();
        return grid.GetData(HttpContext, path, layout);
    }

    public IActionResult BindVirtualMachines(string path, string layout)
    {
        GridModel grid = ProjectsGrid();
        grid.DataSource = ProjectData.VirtualMachines();
        return grid.GetData(HttpContext, path, layout);
    }

    private GridModel ProjectsGrid()
    {
        var grid = new GridModel
        {
            AutoGenerateColumns = false,
            MergeUnboundColumns = false,
            LoadOnDemand = false,
            PrimaryKey = "ProjectId",
            Width = "1300px",
            DataSource = ProjectData.Projects(),
            DataSourceUrl = Url.Action(nameof(BindProjects)),
        };

        var level1child1 = new GridColumn { HeaderText = "level1child1" };
        level1child1.Group.Add(new GridColumn("Project Id", "ProjectId", "number", "200px"));
        level1child1.Group.Add(new GridColumn("Name", "Name", "string", "100px"));
        var level2child1 = new GridColumn { HeaderText = "level2child1" };
        level2child1.Group.Add(level1child1);
        level2child1.Group.Add(new GridColumn("Start Date", "StartDate", "date", "200px"));
        var level2child2 = new GridColumn { HeaderText = "level2child2" };
        level2child2.Group.Add(new GridColumn("End Date", "EndDate", "date", "200px"));
        var root = new GridColumn { HeaderText = "root" };
        root.Group.Add(level2child1);
        root.Group.Add(level2child2);
        grid.Columns =
        [
            root,
            new GridColumn("Is Postponed", "IsPostponed", "bool", "200px"),
            new UnboundColumn { HeaderText = "test", Key = "test" },
            new UnboundColumn { HeaderText = "test2", Key = "test2" },
        ];
        grid.ColumnLayouts.Add(DevelopersLayout());
        grid.SetUnboundValues("test", new Dictionary<object, object> { [1] = 1001234, [2] = 200, [3] = 300 });
        grid.SetUnboundValues("test2", new List<object> { 10, 20, 30, 40, 50 });

        grid.Features.Add(new GridSorting { Type = OpType.Remote, Mode = SortingMode.Multiple, Inherit = false });
        grid.Features.Add(new GridMultiColumnHeaders { Inherit = true });
        var filtering = new GridFiltering { Inherit = true };
        filtering.ColumnSettings.Add(new ColumnFilteringSetting { ColumnKey = "IsPostponed", AllowFiltering = false });
        grid.Features.Add(filtering);
        grid.Features.Add(new GridPaging { PageSize = 2, Type = OpType.Remote });
        grid.Features.Add(new GridSorting { Inherit = true, Type = OpType.Remote });
        grid.Features.Add(new GridGroupBy { Inherit = true, Type = OpType.Remote });
        grid.Features.Add(new GridUpdating { Inherit = true });
        return grid;
    }

    private GridColumnLayoutModel DevelopersLayout()
    {
        var root = new GridColumn
        {
            HeaderText = "root",
            Group = [new GridColumn("Developer Id", "DeveloperId", "number", "200px"), new GridColumn("Project Id", "ProjectId", "number", "200px")],
        };
        var layout = new GridColumnLayoutModel
        {
            Key = "Developers",
            PrimaryKey = "DeveloperId",
            ForeignKey = "ProjectId",
            Caption = "Developers",
            MergeUnboundColumns = false,
            DataSourceUrl = Url.Action(nameof(BindDevelopers)),
            Columns =
            [
                root,
                new GridColumn("Name", "Name", "string", "100px"),
                new GridColumn("Positon", "Position", "string", "100px"),
                new GridColumn("Hire Date", "HireDate", "date", "100px"),
                new GridColumn("Salary", "Salary", "number", "100px"),
                new UnboundColumn("test3", "test3", "number", "200px"),
            ],
        };
        layout.SetUnboundValues("test3", new List<object> { 1, 2, 3 });
        layout.ColumnLayouts.Add(VirtualMachinesLayout());
        return layout;
    }

    private GridColumnLayoutModel VirtualMachinesLayout()
    {
        var layout = new GridColumnLayoutModel
        {
            Key = "VirtualMachines",
            PrimaryKey = "VirtualMachineId",
            ForeignKey = "DeveloperId",
            Caption = "Virtual Machines",
            DataSourceUrl = Url.Action(nameof(BindVirtualMachines)),
            Columns =
            [
                new GridColumn("Virtual Machine Id", "VirtualMachineId", "string", "100px"),
                new GridColumn("Developer Id", "DeveloperId", "number", "100px"),
                new GridColumn("Operating System", "OperatingSystem", "string", "100px"),
                new GridColumn("Delegated Space", "DelegatedSpace", "number", "100px"),
                new GridColumn("Expiration Date", "ExpirationDate", "date", "100px"),
                new UnboundColumn("test3", "test3", "number", "300px"),
            ],
        };
        layout.SetUnboundValues("test3", new Dictionary<object, object> { ["vm:1"] = 1 });
        return layout;
    }
}
