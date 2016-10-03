using Infragistics.Web.Mvc;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using System;
using System.Linq;
using System.Linq.Expressions;
using System.Web.Mvc;
using System.Web;

using System.Collections.Generic;
using System.Web.Script.Serialization;

namespace Infragistics.Web.Mvc3.Test
{
    [TestClass]
    public class GridFrameworkTests
    {

        // {0} - file upload ID
        // {1} - file upload options object
        private const string GRID_TEMPLATE = "<table id=\"{0}\"></table>\r\n<script type=\"text/javascript\">$(function () {{$('#{0}').igGrid({1});}});</script>";

        private const string GRID_COLUMNS_TEMPLATE2 = "<table id=\"id1\"></table>\r\n<script type=\"text/javascript\">$(function () {$('#id1').igGrid({ autoGenerateColumns: false,autoGenerateLayouts: false,mergeUnboundColumns: false, responseDataKey: 'Records', generateCompactJSONResponse: false, enableUTCDates: true, columns: [ { headerText: 'someHeader text', key: 'someKey', dataType: 'someType', width: 'someWidth' }, { headerText: 'some header text', key: 'some key', dataType: 'some Type', width: 'some formatter' }, { key: 'key', dataType: 'type', formatter: formatter, headerText: 'headerText', width: '200px' } ], localSchemaTransform: false });});</script>";

        private const string GRID_COLUMNS_TEMPLATE = "<table id=\"id1\"></table>\r\n<script type=\"text/javascript\">$(function () {$('#id1').igGrid({ autoGenerateColumns: false,autoGenerateLayouts: false,mergeUnboundColumns: false, responseDataKey: 'Records', generateCompactJSONResponse: false, enableUTCDates: true, columns: [ { key: 'ProductID', dataType: 'number', headerText: 'Product ID', width: '150' }, { key: 'Name', dataType: 'string', headerText: 'Product Name', width: '300px' }, { key: 'ProductNumber', dataType: 'numeric', headerText: 'Product Number', width: '250px' }, { key: 'StandardCost', dataType: 'string', headerText: 'Standard Cost', width: '200px' } ], localSchemaTransform: false });});</script>";

        private const string GRID_ALL_OPTIONS_TEMPLATE = "<table id=\"g1\"></table>\r\n<script type=\"text/javascript\">$(function () {$('#g1').igGrid({ dataSource: 'http://someurl',autoGenerateColumns: false,autoGenerateLayouts: false,mergeUnboundColumns: false, responseDataKey: 'data1', generateCompactJSONResponse: false, enableUTCDates: true, width: 'widthValue', height: 'heightValue', accessibilityRendering: true, avgRowHeight: '40px', caption: 'some grid caption', columnVirtualization: true, defaultColumnWidth: '50px', fixedHeaders: true, jQueryTemplating: false, localSchemaTransform: true, primaryKey: 'Column1', rowTemplate: '<tr><td></td><td></td></tr>', rowVirtualization: true, showHeader: false, tabIndex: 1, updateUrl: 'someUpdateUrl', virtualization: true });});</script>";

      //  private const string GRID_COLUMNS_TEMPLATE = "";

        private IGrid<string> SetAllOptions(IGrid<string> grid)
        {
            return grid.Width("widthValue")
                .Height("heightValue")
                .AccessibilityRendering(true)
                .AutoGenerateColumns(true)
                .AvgRowHeight("40px")
                .Caption("some grid caption")
                .ClientDataSourceType(ClientDataSourceType.Array)
                .ColumnVirtualization(true)
                .DataSourceUrl("http://someurl")
                .DefaultColumnWidth("50px")
                .FixedHeaders(true)
                .GenerateCompactJSONResponse(false)
                .JQueryTemplating(false)
                .LocalSchemaTransform(true)
                .PrimaryKey("Column1")
                .ResponseDataKey("data1")
                .RowTemplate("<tr><td></td><td></td></tr>")
                .RowVirtualization(true)
                .ShowHeader(false)
                .TabIndex(1)
                .UpdateUrl("someUpdateUrl")
                .Virtualization(true);
        }

        private IGrid<MyProduct> SetColumns(IGrid<MyProduct> grid)
        {
            return grid.Columns(
                column =>
                {
                    column.For(x => x.ProductID).HeaderText("Product ID").Width("150");
                    column.For(x => x.Name).HeaderText("Product Name").Width("300px");
                    column.For(x => x.ProductNumber).HeaderText("Product Number").DataType("numeric").Width("250px");
                    column.For(x => x.StandardCost).HeaderText("Standard Cost").Width("200px");

                }
            );
        }

        [TestMethod()]
        public void GridNullIdFail()
        {
            //Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            //Act & Assert
            ExceptionHelper.ExpectException<ArgumentNullException>(
                () => helper.Infragistics().Grid(null, new GridModel()));
        }

        [TestMethod()]
        public void GridEmptyIdFail()
        {
            //Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            //Act & Assert
            ExceptionHelper.ExpectException<ArgumentException>(
                () => helper.Infragistics().Grid("", new GridModel()));
        }

        [TestMethod()]
        public void GridNullModelFail()
        {
            //Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            //Act & Assert
            ExceptionHelper.ExpectException<ArgumentNullException>(
                () => helper.Infragistics().Grid("id1", null));
			ExceptionHelper.ExpectException<ArgumentNullException>(
				() => helper.Infragistics().Grid(null));
        }

        [TestMethod()]
        public void GridEmptyModel()
        {
            //Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            //Act
            MvcHtmlString html = helper.Infragistics().Grid("id1", new GridModel());

            //Assert
            Assert.AreEqual(string.Format(GRID_TEMPLATE, "id1", "{ autoGenerateColumns: false,autoGenerateLayouts: false,mergeUnboundColumns: false, responseDataKey: 'Records', generateCompactJSONResponse: false, enableUTCDates: true, localSchemaTransform: false }"), html.ToHtmlString());
        }

        [TestMethod()]
        public void GridFluentNoOptions()
        {
            //Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            //Act
            MvcHtmlString html = helper.Infragistics().Grid<string>(new List<string>().AsQueryable<string>()).Render();

            //Assert
            Assert.AreEqual(string.Format(GRID_TEMPLATE, "Grid1", "{ autoGenerateColumns: false,autoGenerateLayouts: false,mergeUnboundColumns: false, responseDataKey: 'Records', generateCompactJSONResponse: false, enableUTCDates: true, localSchemaTransform: false }"), html.ToHtmlString());
        }

        [TestMethod()]
        public void GridFluentAll()
        {
            //Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            //Act
            MvcHtmlString html = SetAllOptions(helper.Infragistics().Grid<string>(new List<string>().AsQueryable<string>()).ID("g1")).Render();

            //Assert
            Assert.AreEqual(
                GRID_ALL_OPTIONS_TEMPLATE,
                html.ToHtmlString());
        }

        [TestMethod()]
        public void GridFluentColumns()
        {
            //Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            //Act
            MvcHtmlString html = SetColumns(helper.Infragistics().Grid<MyProduct>(new List<MyProduct>().AsQueryable<MyProduct>()).ID("id1")).Render();

            //Assert
            Assert.AreEqual(
                GRID_COLUMNS_TEMPLATE,
                html.ToHtmlString());
        }

        [TestMethod]
        public void GridDataBind()
        {
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();
            List<MyProduct> products = new List<MyProduct>();
            MyProduct p1 = new MyProduct();
            p1.Name = "Product 1";
            p1.ProductID = 2;
            p1.ProductNumber = "some number";
            p1.StandardCost = "$1000";

            MyProduct p2 = new MyProduct();
            p2.Name = "Product 2";
            p2.ProductID = 2;
            p2.ProductNumber = "some number";
            p2.StandardCost = "$1000";

            MyProduct p3 = new MyProduct();
            p3.Name = "Product 1";
            p3.ProductID = 3;
            p3.ProductNumber = "some number";
            p3.StandardCost = "$1000";

            MyProduct p4 = new MyProduct();
            p4.Name = "Product 1";
            p4.ProductID = 4;
            p4.ProductNumber = "some number";
            p4.StandardCost = "$1000";

            products.Add(p1);
            products.Add(p2);
            products.Add(p3);
            products.Add(p4);

            TimeZoneInfo tzi = TimeZoneInfo.Local;
            double ms = tzi.BaseUtcOffset.TotalMilliseconds;
            DateTime dt = DateTime.Now;
            if (tzi.SupportsDaylightSavingTime && tzi.IsDaylightSavingTime(dt))
            {
                TimeZoneInfo.AdjustmentRule[] rules = tzi.GetAdjustmentRules();
                foreach (TimeZoneInfo.AdjustmentRule rule in rules)
                {
                    if (dt >= rule.DateStart && dt <= rule.DateEnd)
                    {
                        ms += rule.DaylightDelta.TotalMilliseconds;
                    }
                }
            }

            JavaScriptSerializer serializer = new JavaScriptSerializer() { MaxJsonLength = Int32.MaxValue, RecursionLimit = 100 };
            IGrid<MyProduct> grid = helper.Infragistics().Grid<MyProduct>(products.AsQueryable()).ID("g1").AutoGenerateColumns(true).GenerateCompactJSONResponse(true).DataBind();
            // compare the JSON
            Assert.AreEqual(string.Format("{{\"Records\":[[2,\"Product 1\",\"some number\",\"$1000\"],[2,\"Product 2\",\"some number\",\"$1000\"],[3,\"Product 1\",\"some number\",\"$1000\"],[4,\"Product 1\",\"some number\",\"$1000\"]],\"TotalRecordsCount\":0,\"Metadata\":{{\"timezoneOffset\":{0}}}}}", ms), serializer.Serialize(grid.Model.DataView.Data));
        }

        [TestMethod]
        public void GridColumnsFromModel()
        {
            //Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            GridModel m = new GridModel();
            GridColumn c1 = new GridColumn("someHeader text", "someKey", "someType", "someWidth");
            GridColumn c2 = new GridColumn("some header text", "some key", "some Type", "some formatter");


            GridColumn c3 = new GridColumn();

            c3.Key = "key";
            c3.DataType = "type";
            c3.FormatterFunction = "formatter";
            c3.HeaderText = "headerText";
            c3.Width = "200px";

            m.Columns.Add(c1);
            m.Columns.Add(c2);
            m.Columns.Add(c3);

            //Act
            MvcHtmlString html = helper.Infragistics().Grid("id1", m);
            Assert.AreEqual(GRID_COLUMNS_TEMPLATE2, html.ToHtmlString());
        }

        [TestMethod]
        public void GridColumnGetters()
        {
            GridColumn c = new GridColumn();

            Assert.AreEqual(c.Key, null);
            c.Key = "key1";
            Assert.AreEqual(c.Key, "key1");

            Assert.AreEqual(c.DataType, null);
            c.DataType = "number";
            Assert.AreEqual(c.DataType, "number");

            Assert.AreEqual(c.FormatterFunction, null);
            c.FormatterFunction = "formatter";
            Assert.AreEqual(c.FormatterFunction, "formatter");

            Assert.AreEqual(c.HeaderText, null);
            c.HeaderText = "headerText";
            Assert.AreEqual(c.HeaderText, "headerText");

            Assert.AreEqual(c.Width, null);
            c.Width = "100px";
            Assert.AreEqual(c.Width, "100px");

        }

        [TestMethod]
        public void GridModelGetters()
        {
            GridModel m = new GridModel();

            Assert.AreEqual(m.AccessibilityRendering, null);
            m.AccessibilityRendering = true;
            Assert.AreEqual(m.AccessibilityRendering, true);

           // Assert.AreEqual(m.AutoGenerateColumns, null);
            m.AutoGenerateColumns = false;
            Assert.AreEqual(m.AutoGenerateColumns, false);

            Assert.AreEqual(m.AvgRowHeight, null);
            m.AvgRowHeight = "100px";
            Assert.AreEqual(m.AvgRowHeight, "100px");

            Assert.AreEqual(m.Caption, null);
            m.Caption = "some caption";
            Assert.AreEqual(m.Caption, "some caption");

           // Assert.AreEqual(m.ClientDataSourceType, null);
            m.ClientDataSourceType = ClientDataSourceType.Function;
            Assert.AreEqual(m.ClientDataSourceType, ClientDataSourceType.Function);

            Assert.AreEqual(m.ColumnVirtualization, null);
            m.ColumnVirtualization = true;
            Assert.AreEqual(m.ColumnVirtualization, true);


            Assert.AreEqual(m.DataSource, null);
            //m.DataSource = new object [] {1, 2 , 3};
            //Assert.AreEqual(m.DataSource, null);

            Assert.AreEqual(m.DataSourceUrl, null);
            m.DataSourceUrl = "some url";
            Assert.AreEqual(m.DataSourceUrl, "some url");

            Assert.AreEqual(m.DefaultColumnWidth, null);
            m.DefaultColumnWidth = "50px";
            Assert.AreEqual(m.DefaultColumnWidth, "50px");

            Assert.AreEqual(m.FixedHeaders, null);
            m.FixedHeaders = true;
            Assert.AreEqual(m.FixedHeaders, true);

            //Assert.AreEqual(m.GenerateCompactJSONResponse, null);
            m.GenerateCompactJSONResponse = false;
            Assert.AreEqual(m.GenerateCompactJSONResponse, false);

            Assert.AreEqual(m.Height, null);
            m.Height = "200px";
            Assert.AreEqual(m.Height, "200px");

            Assert.AreEqual(m.ID, null);
            m.ID = "id2";
            Assert.AreEqual(m.ID, "id2");

            Assert.AreEqual(m.JQueryTemplating, null);
            m.JQueryTemplating = false;
            Assert.AreEqual(m.JQueryTemplating, false);


            Assert.AreEqual(m.LocalSchemaTransform, null);
            m.LocalSchemaTransform = true;
            Assert.AreEqual(m.LocalSchemaTransform, true);

            Assert.AreEqual(m.PrimaryKey, null);
            m.PrimaryKey = "key1";
            Assert.AreEqual(m.PrimaryKey, "key1");

            Assert.AreEqual(m.ResponseDataKey, "Records");
            m.ResponseDataKey = "responseKey";
            Assert.AreEqual(m.ResponseDataKey, "responseKey");

            Assert.AreEqual(m.RowTemplate, null);
            m.RowTemplate = "someTemplate";
            Assert.AreEqual(m.RowTemplate, "someTemplate");

            Assert.AreEqual(m.RowVirtualization, null);
            m.RowVirtualization = true;
            Assert.AreEqual(m.RowVirtualization, true);

            Assert.AreEqual(m.ShowHeader, null);
            m.ShowHeader = false;
            Assert.AreEqual(m.ShowHeader, false);

            Assert.AreEqual(m.TabIndex, null);
            m.TabIndex = 2;
            Assert.AreEqual(m.TabIndex, 2);

            Assert.AreEqual(m.UpdateUrl, null);
            m.UpdateUrl = "someurl";
            Assert.AreEqual(m.UpdateUrl, "someurl");

            Assert.AreEqual(m.Virtualization, null);
            m.Virtualization = false;
            Assert.AreEqual(m.Virtualization, false);

            Assert.AreEqual(m.Width, null);
            m.Width = "200px";
            Assert.AreEqual(m.Width, "200px");

        }

		[TestMethod()]
		public void GridFluentSequentialIDs()
		{
			//Arrange
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

			//Act
			MvcHtmlString html1 = helper.Infragistics().Grid<string>(new List<string>().AsQueryable<string>()).Render();
			MvcHtmlString html2 = helper.Infragistics().Grid<string>(new List<string>().AsQueryable<string>()).Render();

			//Assert
			Assert.AreEqual(
				string.Format(
					GRID_TEMPLATE, 
					"Grid1",
                    "{ autoGenerateColumns: false,autoGenerateLayouts: false,mergeUnboundColumns: false, responseDataKey: 'Records', generateCompactJSONResponse: false, enableUTCDates: true, localSchemaTransform: false }"), 
				html1.ToHtmlString());
			Assert.AreEqual(
				string.Format(
					GRID_TEMPLATE,
					"Grid2",
                    "{ autoGenerateColumns: false,autoGenerateLayouts: false,mergeUnboundColumns: false, responseDataKey: 'Records', generateCompactJSONResponse: false, enableUTCDates: true, localSchemaTransform: false }"),
				html2.ToHtmlString());
		}
    }
}
