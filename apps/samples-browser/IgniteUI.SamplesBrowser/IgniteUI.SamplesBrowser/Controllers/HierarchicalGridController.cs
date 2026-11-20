using System.Data;
using System.Linq;
using System.Threading.Tasks;
using IgniteUI.SamplesBrowser.Application;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Infragistics.Web.Mvc;
using IgniteUI.SamplesBrowser.Models.Repositories;
using IgniteUI.SamplesBrowser.Application.Data;
using System.Collections.Generic;
using IgniteUI.SamplesBrowser.Models.Northwind;
using System;

namespace IgniteUI.SamplesBrowser.Controllers
{
    public class HierarchicalGridController : Controller
    {      
        [ActionName("aspnet-mvc-helper")]
        public ActionResult AspMvcHelper()
        {
            GridModel gridModel = GetGridModel();
            return View("aspnet-mvc-helper", gridModel);
        }
        
        [GridDataSourceAction]
        [ActionName("dataset-binding")]
        public ActionResult DataSetMvcHelper()
        {
            var categoriesProducts = this.CategoriesProducts;
            return View("dataset-binding", categoriesProducts);
        }

        [GridDataSourceAction]
        [ActionName("editing-dataset")]
        public ActionResult EditingDataSetMvcHelper()
        {
            var categoriesProducts = this.CategoriesProducts;
            return View("editing-dataset", categoriesProducts);
        }

        [ActionName("EditingSaveChanges")]
        public async Task<ActionResult> EditingSaveChanges()
        {
            ViewData["GenerateCompactJSONResponse"] = false;
            IFormCollection form = await Request.ReadFormAsync();
            GridModel m = new GridModel(HttpContext);
            List<Transaction<Category>> categoryTransactions = m.LoadTransactions<Category>(form["ig_transactions"]);
            foreach (Transaction<Category> t in categoryTransactions)
            {
                DataRow dr = this.CategoriesProducts.Tables["Categories"].Rows.Find(Int32.Parse(t.rowId));
                if ((t.layoutKey == null) && (dr != null))
                {
                    if (t.type == "row")
                    {
                        Category categoryRow = (Category)t.row;
                        if (categoryRow.CategoryName != null) {
                            dr["CategoryName"] = categoryRow.CategoryName;
                        }
                        if (categoryRow.Description != null){
                            dr["Description"] = categoryRow.Description;
                        }
                    } else if (t.type == "deleterow")
                    {
                        this.CategoriesProducts.Tables["Categories"].Rows.Remove(dr);
                    }
                }
            }
            List<Transaction<Product>> productTransactions = m.LoadTransactions<Product>(form["ig_transactions"]);
            foreach (Transaction<Product> t in productTransactions)
            {
                DataRow dr = this.CategoriesProducts.Tables["Products"].Rows.Find(Int32.Parse(t.rowId));
                if ((t.layoutKey == "Products") && (dr != null))
                {
                    if (t.type == "deleterow")
                    {
                        this.CategoriesProducts.Tables["Products"].Rows.Remove(dr);
                    }
                    else if (t.type == "row")
                    {
                        Product productRow = (Product)t.row;
                        if (productRow.ProductName != null)
                        {
                            dr["ProductName"] = productRow.ProductName;
                        }
                        if (productRow.CategoryID != null)
                        {
                            dr["CategoryID"] = productRow.CategoryID;
                        }
                        if (productRow.UnitPrice != null)
                        {
                            dr["UnitPrice"] = productRow.UnitPrice;
                        }
                        if (productRow.UnitsInStock != null)
                        {
                            dr["UnitsInStock"] = productRow.UnitsInStock;
                        }
                        dr["Discontinued"] = productRow.Discontinued;
                    }
                }
            }
            Dictionary<string, bool> response = new Dictionary<string, bool>();
            response.Add("Success", true);
            return Json(response);
        }

        [ActionName("load-on-demand")]
        public ActionResult DataSetWithLoadOnDemand()
        {
            GridModel grid = GridLoadOnDemandModel();
            grid.ID = "gridLoadOnDemand";
            grid.LoadOnDemand = true;
            grid.DataSourceUrl = this.Url.Action("BindParent");
            grid.ColumnLayouts[0].DataSourceUrl = this.Url.Action("BindChild");
            return View("load-on-demand", grid);
        }

        #region Grid Models
        private GridModel GetGridModel()
        {
            // ASP.NET Core: the model is given the request, from which it reads the remote paging, sorting and
            // filtering parameters (MVC 5's model read HttpContext.Current).
            GridModel gridModel = new GridModel(HttpContext);
            gridModel.ID = "gridModel";
            gridModel.AutoGenerateColumns = false;
            gridModel.AutoGenerateLayouts = false;
            gridModel.PrimaryKey = "ID";
            gridModel.LoadOnDemand = false;
            gridModel.Width = "100%";
            gridModel.AutoFormat = GridAutoFormat.DateAndNumber;
            gridModel.Columns = new List<GridColumn>();
			gridModel.Columns.Add(new GridColumn() { HeaderText = "$$(Northwind_Category_CategoryID)", Key = "ID", DataType = "number", Width = "15%", Hidden = true });
            gridModel.Columns.Add(new GridColumn() { HeaderText = "$$(Northwind_Category_CategoryName)", Key = "CategoryName", DataType = "string", Width = "30%" });
            gridModel.Columns.Add(new GridColumn() { HeaderText = "$$(Northwind_Category_Description)", Key = "Description", DataType = "string", Width = "40%" });
            gridModel.Columns.Add(new GridColumn() { HeaderText = "$$(Northwind_Category_ProductsCount)", Key = "ProductCount", DataType = "number", Width = "15%" });
        
            gridModel.DataSourceUrl = this.Url.Action("GetCategoriesData");
            gridModel.DataSource = RepositoryFactory.GetCategoryRepository().Get().AsQueryable();

            GridColumnLayoutModel productsModel = GetProductsLayout();
            productsModel.AutoFormat = GridAutoFormat.DateAndNumber;
            gridModel.ColumnLayouts.Add(productsModel);

            gridModel.Features.Add(new GridFiltering() { Type = OpType.Remote, Inherit = true, Persist = false });
            gridModel.Features.Add(new GridSorting() { Type = OpType.Remote, Inherit = true, Persist = false });
            gridModel.Features.Add(new GridSummaries() { Type = OpType.Remote, Inherit = true });
            gridModel.Features.Add(new GridPaging() { Type = OpType.Remote, Inherit = true , PageSize = 5});
            gridModel.Features.Add(new GridResponsive() { 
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
            GridModel grid = new GridModel(HttpContext);
            grid.AutoGenerateLayouts = false;
            grid.AutoGenerateColumns = false;
            grid.PrimaryKey = "ID";
            grid.Width = "100%";
            grid.Columns.Add(new GridColumn() { HeaderText = "$$(Northwind_Category_CategoryID)", Key = "ID", DataType = "number", Width = "0%", Hidden = true});
            grid.Columns.Add(new GridColumn() { HeaderText = "$$(Northwind_Category_CategoryName)", Key = "CategoryName", DataType = "string", Width = "30%" });
            grid.Columns.Add(new GridColumn() { HeaderText = "$$(Northwind_Category_Description)", Key = "Description", DataType = "string", Width = "50%" });
            grid.Columns.Add(new GridColumn() { HeaderText = "$$(Northwind_Category_ProductsCount)", Key = "ProductCount", DataType = "number", Width = "20%" });

            // Define the Products layout
            GridColumnLayoutModel layout = new GridColumnLayoutModel();
            layout.Key = "Products";
            layout.ForeignKey = "CategoryID";
            layout.PrimaryKey = "ID";
            layout.AutoGenerateColumns = false;
            layout.Columns.Add(new GridColumn() { HeaderText = "$$(Northwind_Products_ProductID)", Key = "ID", DataType = "number", Width = "0%", Hidden = true });
            layout.Columns.Add(new GridColumn() { HeaderText = "$$(Northwind_Category_CategoryID)", Key = "CategoryID", DataType = "number",Width = "0%", Hidden = true});
            layout.Columns.Add(new GridColumn() { HeaderText = "$$(Northwind_Products_ProductName)", Key = "ProductName", DataType = "string",Width = "40%"});
            layout.Columns.Add(new GridColumn() { HeaderText = "$$(Northwind_Products_UnitPrice)", Key = "UnitPrice", DataType = "number", Width = "30%" });
            layout.Columns.Add(new GridColumn() { HeaderText = "$$(Northwind_Products_UnitsInStock)", Key = "UnitsInStock", DataType = "number", Width = "30%" });
            
            layout.Width = "100%";
            grid.ColumnLayouts.Add(layout);

            GridPaging paging = new GridPaging();
            paging.Type = OpType.Remote;
            paging.Inherit = true;
            paging.PageSize = 5;
            grid.Features.Add(paging);

            return grid;
        }
        #endregion // Grid Models

        #region Layouts

        private GridColumnLayoutModel GetProductsLayout()
        {
            GridColumnLayoutModel layout = new GridColumnLayoutModel();
            layout.Key = "Products";
            layout.PrimaryKey = "ID";
            layout.ForeignKey = "CategoryID";
            layout.Width = "100%";
            layout.AutoGenerateColumns = false;
            //layout.AutofitLastColumn = false;
            layout.Columns = new List<GridColumn>();
			layout.Columns.Add(new GridColumn() { HeaderText = "$$(Northwind_Products_ProductID)", Key = "ID", DataType = "number", Width = "15%" });
            layout.Columns.Add(new GridColumn() { HeaderText = "$$(Northwind_Products_ProductName)", Key = "ProductName", DataType = "string", Width = "20%"});
            layout.Columns.Add(new GridColumn() { HeaderText = "$$(Northwind_Products_UnitPrice)", Key = "UnitPrice", DataType = "number", Width = "15%"});
            layout.Columns.Add(new GridColumn() { HeaderText = "$$(Northwind_Products_UnitsInStock)", Key = "UnitsInStock", DataType = "number", Width = "15%"});
            layout.Columns.Add(new GridColumn() { HeaderText = "$$(Northwind_Category_CategoryID)", Key = "CategoryID", DataType = "number", Width = "0%", Hidden = true });
            layout.Columns.Add(new GridColumn() { HeaderText = "$$(Northwind_Products_Discontinued)", Key = "Discontinued", DataType = "bool", Width = "15%" });
            layout.DataSourceUrl = this.Url.Action("GetProductsData");
            layout.Features.Add(new GridResponsive()
            {
                EnableVerticalRendering = false,
                ColumnSettings = new List<ResponsiveColumnSetting>() { 
                    new ResponsiveColumnSetting() { ColumnKey = "ID", Classes = "ui-hidden-phone ui-hidden-tablet" },
                    new ResponsiveColumnSetting() { ColumnKey = "UnitsInStock", Classes = "ui-hidden-phone ui-hidden-tablet" },
                    new ResponsiveColumnSetting() { ColumnKey = "UnitPrice", Classes = "ui-hidden-phone ui-hidden-tablet" }
                }
            });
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
            gridModel.DataSource = RepositoryFactory.GetProductRepository().Get();
            return gridModel.GetData(path, layout);
        }

        public JsonResult BindParent()
        {
            GridModel model = GridLoadOnDemandModel();
            model.DataSource = RepositoryFactory.GetCategoryRepository().Get();
            return model.GetData();
        }

        public JsonResult BindChild(string path, string layout)
        {
            GridModel model = GridLoadOnDemandModel();
            model.DataSource = RepositoryFactory.GetProductRepository().Get();
            return model.GetData(path, layout);
        }

        #endregion // DataSourceUrls

        #region SampleData

        private DataSet CategoriesProducts
        {
            get
            {
                DataSet categoriesProducts = SamplesBrowserContext.GetSessionObject("CategoriesProducts") as DataSet;
                if (categoriesProducts == null)
                {
                    categoriesProducts = GetCategoriesProductDataSet();
                    SamplesBrowserContext.SetSessionObject("CategoriesProducts", categoriesProducts);
                }
                return categoriesProducts;
            }
        }

        private DataSet GetCategoriesProductDataSet()
        {
            DataSet ds = new DataSet("CategoriesProductRecords");

            // Get the tables to use in the DataSet
            DataTable categories = this.GetCategoriesDataTable();
            DataTable products = this.GetProductsDataTable();

            // Add the tables to the DataSet
            ds.Tables.Add(categories);
            ds.Tables.Add(products);

            // Create the relationship between the tables.
            ds.Relations.Add("CategoryProductRel", categories.Columns["ID"], products.Columns["CategoryID"]);
            return ds;
        }

        // Were SELECTs through ADO.NET against the SQL Server database; now from the in-memory Northwind data, same columns.
        private DataTable GetCategoriesDataTable()
        {
            DataTable dtData = new DataTable("Categories");
            dtData.Columns.Add("ID", typeof(int));
            dtData.Columns.Add("CategoryName", typeof(string));
            dtData.Columns.Add("Description", typeof(string));
            foreach (CategoryEntity c in new NorthwindContext().Categories)
            {
                dtData.Rows.Add(c.CategoryID, c.CategoryName, c.Description);
            }

            dtData.PrimaryKey = new DataColumn[] { dtData.Columns["ID"] };
            return dtData;
        }

        private DataTable GetProductsDataTable()
        {
            DataTable dtData = new DataTable("Products");
            dtData.Columns.Add("ID", typeof(int));
            dtData.Columns.Add("ProductName", typeof(string));
            dtData.Columns.Add("CategoryID", typeof(int));
            dtData.Columns.Add("UnitPrice", typeof(decimal));
            dtData.Columns.Add("UnitsInStock", typeof(short));
            dtData.Columns.Add("Discontinued", typeof(bool));
            foreach (ProductEntity p in new NorthwindContext().Products)
            {
                dtData.Rows.Add(p.ProductID, p.ProductName, (object)p.CategoryID ?? DBNull.Value, (object)p.UnitPrice ?? DBNull.Value,
                    (object)p.UnitsInStock ?? DBNull.Value, p.Discontinued);
            }

            dtData.PrimaryKey = new DataColumn[] { dtData.Columns["ID"] };
            return dtData;
        }

        #endregion SampleData
    }

}
