using System.Linq;
using Microsoft.AspNet.Mvc;
using Infragistics.Web.Mvc;
using SampleData;
using System.Collections.Generic;

// For more information on enabling MVC for empty projects, visit http://go.microsoft.com/fwlink/?LinkID=397860

namespace Mvc6_sample.Controllers
{
    public class HierarchicalGridController : Controller
    {
        static DataUtil data = new DataUtil();

        // GET: /<controller>/
        public IActionResult Index(bool lod = false)
        {
            if (lod)
            {
                GridModel grid = GridLoadOnDemandModel();
                grid.ID = "gridLoadOnDemand";
                grid.LoadOnDemand = true;
                grid.DataSourceUrl = Url.Action("BindParent");
                grid.ColumnLayouts[0].DataSourceUrl = Url.Action("BindChild");
                return View(grid);
            }
            else
            {
                GridModel gridModel = GetGridModel();
                return View(gridModel);
            }
        }

        #region Grid Models

        private GridModel GetGridModel()
        {
            GridModel gridModel = new GridModel(this.Context);
            gridModel.ID = "gridModel";
            gridModel.AutoGenerateColumns = false;
            gridModel.AutoGenerateLayouts = false;
            gridModel.PrimaryKey = "CategoryID";
            gridModel.LoadOnDemand = false;
            gridModel.Width = "100%";
            gridModel.Columns = new List<GridColumn>();
            gridModel.Columns.Add(new GridColumn() { HeaderText = "CategoryID", Key = "CategoryID", DataType = "number", Width = "0%", Hidden = true });
            gridModel.Columns.Add(new GridColumn() { HeaderText = "CategoryName", Key = "CategoryName", DataType = "string", Width = "40%" });
            gridModel.Columns.Add(new GridColumn() { HeaderText = "Description", Key = "Description", DataType = "string", Width = "60%" });

            gridModel.DataSourceUrl = Url.Action("GetCategoriesData");
            gridModel.DataSource = data.CategoriesAndProducts.AsQueryable();

            GridColumnLayoutModel productsModel = GetProductsLayout();
            gridModel.ColumnLayouts.Add(productsModel);

            gridModel.Features.Add(new GridFiltering() { Type = OpType.Remote, Inherit = true, Persist = false });
            gridModel.Features.Add(new GridSorting() { Type = OpType.Remote, Inherit = true, Persist = false });
            gridModel.Features.Add(new GridSummaries() { Type = OpType.Remote, Inherit = true });
            gridModel.Features.Add(new GridPaging() { Type = OpType.Remote, Inherit = true, PageSize = 5 });
            gridModel.Features.Add(new GridResponsive()
            {
                EnableVerticalRendering = false,
                ColumnSettings = new List<ResponsiveColumnSetting>() {
                    new ResponsiveColumnSetting() { ColumnKey = "ID", Classes = "ui-hidden-phone" },
                    new ResponsiveColumnSetting() { ColumnKey = "Description", Classes = "ui-hidden-phone" }
                }
            });

            return gridModel;
        }

        private GridModel GridLoadOnDemandModel()
        {
            // Define the Categories layout
            GridModel grid = new GridModel(this.Context);
            grid.AutoGenerateLayouts = false;
            grid.AutoGenerateColumns = false;
            grid.PrimaryKey = "CategoryID";
            grid.Width = "100%";
            grid.Columns.Add(new GridColumn() { HeaderText = "CategoryID", Key = "CategoryID", DataType = "number", Width = "0%", Hidden = true });
            grid.Columns.Add(new GridColumn() { HeaderText = "CategoryName", Key = "CategoryName", DataType = "string", Width = "40%" });
            grid.Columns.Add(new GridColumn() { HeaderText = "Description", Key = "Description", DataType = "string", Width = "60%" });

            // Define the Products layout
            GridColumnLayoutModel layout = new GridColumnLayoutModel(null);
            layout.Key = "Products";
            layout.ForeignKey = "CategoryID";
            layout.PrimaryKey = "ProductID";
            layout.AutoGenerateColumns = false;
            layout.Columns.Add(new GridColumn() { HeaderText = "ProductID", Key = "ProductID", DataType = "number", Width = "0%", Hidden = true });
            layout.Columns.Add(new GridColumn() { HeaderText = "CategoryID", Key = "CategoryID", DataType = "number", Width = "0%", Hidden = true });
            layout.Columns.Add(new GridColumn() { HeaderText = "ProductName", Key = "ProductName", DataType = "string", Width = "40%" });
            layout.Columns.Add(new GridColumn() { HeaderText = "UnitPrice", Key = "UnitPrice", DataType = "number", Width = "30%" });
            layout.Columns.Add(new GridColumn() { HeaderText = "UnitsInStock", Key = "UnitsInStock", DataType = "number", Width = "30%" });

            layout.Width = "100%";
            grid.ColumnLayouts.Add(layout);

            GridPaging paging = new GridPaging();
            paging.Type = OpType.Remote;
            paging.Inherit = true;
            paging.PageSize = 5;
            grid.Features.Add(paging);

            GridSorting sorting = new GridSorting();
            sorting.Type = OpType.Remote;
            sorting.Inherit = true;
            grid.Features.Add(sorting);

            GridFiltering filtering = new GridFiltering();
            filtering.Type = OpType.Remote;
            filtering.Inherit = true;
            grid.Features.Add(filtering);

            return grid;
        }
        #endregion // Grid Models

        #region Layouts

        private GridColumnLayoutModel GetProductsLayout()
        {
            GridColumnLayoutModel layout = new GridColumnLayoutModel(null);
            layout.Key = "Products";
            layout.PrimaryKey = "ProductID";
            layout.ForeignKey = "CategoryID";
            layout.Width = "100%";
            layout.AutoGenerateColumns = false;
            //layout.AutofitLastColumn = false;
            layout.Columns = new List<GridColumn>();
            layout.Columns.Add(new GridColumn() { HeaderText = "ProductID", Key = "ProductID", DataType = "number", Width = "0%", Hidden = true });
            layout.Columns.Add(new GridColumn() { HeaderText = "CategoryID", Key = "CategoryID", DataType = "number", Width = "0%", Hidden = true });
            layout.Columns.Add(new GridColumn() { HeaderText = "ProductName", Key = "ProductName", DataType = "string", Width = "40%" });
            layout.Columns.Add(new GridColumn() { HeaderText = "UnitPrice", Key = "UnitPrice", DataType = "number", Width = "30%" });
            layout.Columns.Add(new GridColumn() { HeaderText = "UnitsInStock", Key = "UnitsInStock", DataType = "number", Width = "30%" });
            layout.DataSourceUrl = Url.Action("GetProductsData");
            /*layout.Features.Add(new GridResponsive()
            {
                EnableVerticalRendering = false,
                ColumnSettings = new List<ResponsiveColumnSetting>() {
                    new ResponsiveColumnSetting() { ColumnKey = "ID", Classes = "ui-hidden-phone ui-hidden-tablet" },
                    new ResponsiveColumnSetting() { ColumnKey = "UnitsInStock", Classes = "ui-hidden-phone ui-hidden-tablet" },
                    new ResponsiveColumnSetting() { ColumnKey = "UnitPrice", Classes = "ui-hidden-phone ui-hidden-tablet" }
                }
            });*/
            return layout;
        }

        #endregion // Layouts

        #region DataSourceUrls

        public JsonResult GetCategoriesData()
        {
            GridModel model = GetGridModel();
            return model.GetData();
        }

        public JsonResult GetProductsData(string path, string layout)
        {
            GridModel gridModel = GetGridModel();
            gridModel.DataSource = data.Products.AsQueryable();
            return gridModel.GetData(path, layout);
        }

        public JsonResult BindParent()
        {
            GridModel model = GridLoadOnDemandModel();
            model.DataSource = data.Categories.AsQueryable();
            return model.GetData();
        }

        public JsonResult BindChild(string path, string layout)
        {
            GridModel model = GridLoadOnDemandModel();
            model.DataSource = data.Products.AsQueryable();
            return model.GetData(path, layout);
        }

        #endregion // DataSourceUrls
    }
}
