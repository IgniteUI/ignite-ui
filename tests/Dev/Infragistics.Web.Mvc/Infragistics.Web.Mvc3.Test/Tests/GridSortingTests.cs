using Infragistics.Web.Mvc;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using System;
using System.Web.Mvc;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Collections;
using System.Web.Script.Serialization;

namespace Infragistics.Web.Mvc3.Test
{
    [TestClass]
    public class GridSortingTests
    {
        private const string GRID_SORTING_TEMPLATE = "<table id=\"id1\"></table>\r\n<script type=\"text/javascript\">$(function () {$('#id1').igGrid({ autoGenerateColumns: false,autoGenerateLayouts: false,mergeUnboundColumns: false, responseDataKey: 'Records', generateCompactJSONResponse: false, enableUTCDates: true, features: [ { sortUrlKey: 'url1', sortUrlKeyAscValue: 'descval1', sortUrlKeyDescValue: 'descval2', name: 'Sorting', applySortedColumnCss: false, firstSortDirection: 'ascending', mode: 'single', sortedColumnTooltip: 'tooltip1', unsortedColumnTooltip: 'tooltip2', type: 'local' } ], localSchemaTransform: false });});</script>";

        private const string GRID_SORTING_SETTINGS_TEMPLATE = "<table id=\"id1\"></table>\r\n<script type=\"text/javascript\">$(function () {$('#id1').igGrid({ autoGenerateColumns: false,autoGenerateLayouts: false,mergeUnboundColumns: false, responseDataKey: 'Records', generateCompactJSONResponse: false, enableUTCDates: true, features: [ { sortUrlKey: 'sort', sortUrlKeyAscValue: 'asc', sortUrlKeyDescValue: 'desc', columnSettings: [ { columnIndex: 1, allowSorting: false, columnKey: 'key1', currentSortDirection: 'asc', firstSortDirection: 'desc' } ], name: 'Sorting' } ], localSchemaTransform: false });});</script>";

        private IGrid<MyProduct> SetOptions(IGrid<MyProduct> grid)
        {
            return grid.Features(features =>
            {
                features.Sorting().ApplyColumnCss(false).FirstSortDirection("ascending").Mode(SortingMode.Single)
                    .SortedColumnTooltip("tooltip1").SortUrlKey("url1").SortUrlAscValueKey("descval1").SortUrlKeyDescValue("descval2")
                    .UnsortedColumnTooltip("tooltip2").Type(OpType.Local);

            });
        }

        private IGrid<MyProduct> SetOptionsColumnSettings(IGrid<MyProduct> grid)
        {
            return grid.Features(features =>
            {
                features.Sorting().ColumnSettings(settings =>

                    settings.ColumnSetting().AllowSorting(false).ColumnIndex(1).ColumnKey("key1").CurrentSortDirection("asc")
                        .FirstSortDirection("desc")
                    );
            });
        }

        [TestMethod]
        public void GridSortingFromModel()
        {
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            GridSorting s = new GridSorting();
            s.ApplySortedColumnCss = false;
            s.FirstSortDirection = "ascending";
            s.Mode = SortingMode.Single;
            s.SortedColumnTooltip = "tooltip1";
            s.SortUrlKey = "url1";
            s.SortUrlKeyAscValue = "descval1";
            s.SortUrlKeyDescValue = "descval2";
            s.UnsortedColumnTooltip = "tooltip2";
            s.Type = OpType.Local;

            GridModel m = new GridModel();
            m.Features.Add(s);

            MvcHtmlString html = helper.Infragistics().Grid("id1", m);
            Assert.AreEqual(GRID_SORTING_TEMPLATE, html.ToHtmlString());
        }

        [TestMethod]
        public void GridSortingFluent()
        {
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();
            //Act
            MvcHtmlString html = SetOptions(helper.Infragistics().Grid<MyProduct>(new List<MyProduct>().AsQueryable<MyProduct>()).ID("id1")).Render();

            //Assert
            Assert.AreEqual(
                GRID_SORTING_TEMPLATE,
                html.ToHtmlString());
        }

        // K.D. November 15th, 2011 Commenting out this test as it is not applicable because sorting on the data
        // is done on the client and not by the MVC wrapper
        //[TestMethod]
        //public void GridSortingQueryStringAndDataBind()
        //{
        //    HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

        //    List<MyProduct> products = new List<MyProduct>();
        //    MyProduct p1 = new MyProduct();
        //    p1.Name = "Product 1";
        //    p1.ProductID = 1;
        //    p1.ProductNumber = "some number";
        //    p1.StandardCost = "$1000";

        //    MyProduct p2 = new MyProduct();
        //    p2.Name = "Product 2";
        //    p2.ProductID = 2;
        //    p2.ProductNumber = "some number";
        //    p2.StandardCost = "$1000";

        //    MyProduct p3 = new MyProduct();
        //    p3.Name = "Product 1";
        //    p3.ProductID = 3;
        //    p3.ProductNumber = "some number";
        //    p3.StandardCost = "$1000";

        //    MyProduct p4 = new MyProduct();
        //    p4.Name = "Product 1";
        //    p4.ProductID = 4;
        //    p4.ProductNumber = "some number";
        //    p4.StandardCost = "$1000";

        //    products.Add(p1);
        //    products.Add(p2);
        //    products.Add(p3);
        //    products.Add(p4);

        //    JavaScriptSerializer serializer = new JavaScriptSerializer() { MaxJsonLength = Int32.MaxValue, RecursionLimit = 100 };
        //    IGrid<MyProduct> grid = helper.Infragistics().Grid<MyProduct>(products.AsQueryable()).ID("g1").AutoGenerateColumns(true).Columns(

        //               column =>
        //               {
        //                   column.For(x => x.ProductID).HeaderText("Product ID").Width("150");
        //                   column.For(x => x.Name).HeaderText("Product Name").Width("300px");
        //                   column.For(x => x.ProductNumber).HeaderText("Product Number").DataType("numeric").Width("250px");
        //                   column.For(x => x.StandardCost).HeaderText("Standard Cost").Width("200px");

        //               }
        //        ).Features(features =>
        //      features.Sorting().Type(OpType.Local).ColumnSettings( settings =>

        //          settings.ColumnSetting().CurrentSortDirection("Descending").ColumnKey("ProductID")

        //      )
        //    ).GenerateCompactJSONResponse(true).DataBind();

        //    TimeZoneInfo tzi = TimeZoneInfo.Local;
        //    double ms = tzi.BaseUtcOffset.TotalMilliseconds;
        //    DateTime dt = DateTime.Now;
        //    if (tzi.SupportsDaylightSavingTime && tzi.IsDaylightSavingTime(dt))
        //    {
        //        TimeZoneInfo.AdjustmentRule[] rules = tzi.GetAdjustmentRules();
        //        foreach (TimeZoneInfo.AdjustmentRule rule in rules)
        //        {
        //            if (dt >= rule.DateStart && dt <= rule.DateEnd)
        //            {
        //                ms += rule.DaylightDelta.TotalMilliseconds;
        //            }
        //        }
        //    }

        //    Assert.AreEqual(string.Format("{{\"Records\":[[2,\"Product 1\",\"some number\",\"$1000\"],[2,\"Product 2\",\"some number\",\"$1000\"]],\"TotalRecordsCount\":4,\"Metadata\":{{\"timezoneOffset\":{0}}}}}", ms), serializer.Serialize(grid.Model.DataView.Data));
        //}

        [TestMethod]
        public void GridSortingColumnSettingsModel()
        {
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            GridSorting s = new GridSorting();
            ColumnSortingSetting setting = new ColumnSortingSetting();
            setting.AllowSorting = false;
            setting.ColumnIndex = 1;
            setting.ColumnKey = "key1";
            setting.CurrentSortDirection = "asc";
            setting.FirstSortDirection = "desc";
            s.ColumnSettings.Add(setting);

            GridModel m = new GridModel();
            m.Features.Add(s);

            MvcHtmlString html = helper.Infragistics().Grid("id1", m);
            Assert.AreEqual(GRID_SORTING_SETTINGS_TEMPLATE, html.ToHtmlString());
        }

        [TestMethod]
        public void GridSortingColumnSettingsFluent()
        {
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();
            //Act
            MvcHtmlString html = SetOptionsColumnSettings(helper.Infragistics().Grid<MyProduct>(new List<MyProduct>().AsQueryable<MyProduct>()).ID("id1")).Render();

            //Assert
            Assert.AreEqual(
                GRID_SORTING_SETTINGS_TEMPLATE,
                html.ToHtmlString());
        }

        [TestMethod]
        public void GridSortingQueryStringAscending()
        {

        }

        [TestMethod]
        public void GridSortingQueryStringDescending()
        {

        }

        [TestMethod]
        public void GridSortingColumnSettingGetters()
        {
            ColumnSortingSetting cs = new ColumnSortingSetting();
            cs.AllowSorting = true;
            cs.ColumnIndex = 1;
            cs.ColumnKey = "key";
            cs.CurrentSortDirection = "ascending";
            cs.FirstSortDirection = "ascending";

            Assert.AreEqual(cs.AllowSorting, true);
            Assert.AreEqual(cs.ColumnIndex, 1);
            Assert.AreEqual(cs.ColumnKey, "key");
            Assert.AreEqual(cs.CurrentSortDirection, "ascending");
            Assert.AreEqual(cs.FirstSortDirection, "ascending");
        }

        [TestMethod]
        public void GridSortingFromModelGetters()
        {
            GridSorting s = new GridSorting();

            Assert.AreEqual(s.ApplySortedColumnCss, null);
            s.ApplySortedColumnCss = false;
            Assert.AreEqual(s.ApplySortedColumnCss, false);

            Assert.AreEqual(s.FirstSortDirection, null);
            s.FirstSortDirection = "asc";
            Assert.AreEqual(s.FirstSortDirection, "asc");

            Assert.AreEqual(s.Mode, null);
            s.Mode = SortingMode.Single;
            Assert.AreEqual(s.Mode, SortingMode.Single);

            Assert.AreEqual(s.SortedColumnTooltip, null);
            s.SortedColumnTooltip = "tooltip1";
            Assert.AreEqual(s.SortedColumnTooltip, "tooltip1");

            Assert.AreEqual(s.SortUrlKey, "sort");
            s.SortUrlKey = "url1";
            Assert.AreEqual(s.SortUrlKey, "url1");

            Assert.AreEqual(s.SortUrlKeyAscValue, "asc");
            s.SortUrlKeyAscValue = "asc";
            Assert.AreEqual(s.SortUrlKeyAscValue, "asc");

            Assert.AreEqual(s.SortUrlKeyDescValue, "desc");
            s.SortUrlKeyDescValue = "desc";
            Assert.AreEqual(s.SortUrlKeyDescValue, "desc");

            Assert.AreEqual(s.Type, null);
            s.Type = OpType.Local;
            Assert.AreEqual(s.Type, OpType.Local);

            Assert.AreEqual(s.UnsortedColumnTooltip, null);
            s.UnsortedColumnTooltip = "t1";
            Assert.AreEqual(s.UnsortedColumnTooltip, "t1");
            
        }

    }
}
