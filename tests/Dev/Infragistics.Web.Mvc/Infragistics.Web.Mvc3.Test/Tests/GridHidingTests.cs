using System.Collections.Generic;
using System.Linq;
using System.Web.Mvc;
using Infragistics.Web.Mvc;
using Microsoft.VisualStudio.TestTools.UnitTesting;

namespace Infragistics.Web.Mvc3.Test
{
    [TestClass]
    public class GridHidingTests
    {
        private readonly string GRID_TEMPLATE = "<table id=\"id1\"></table>\r\n<script type=\"text/javascript\">$(function () {{$('#id1').igGrid({{ autoGenerateColumns: false,autoGenerateLayouts: false,mergeUnboundColumns: false, responseDataKey: 'Records', generateCompactJSONResponse: false, enableUTCDates: true, features: [ {0} ], localSchemaTransform: false }});}});</script>";

        private readonly string GRID_FEATURES_HIDING_ALL =
        "{ " +
            "columnSettings: [ " +
                "{ " +
                    "columnIndex: 1, " +
                    "columnKey: 'a', " +
                    "allowHiding: true, " +
                    "hidden: false " +
                "}, " +
                "{ " +
                    "columnIndex: 2, " +
                    "columnKey: 'b', " +
                    "allowHiding: false, " +
                    "hidden: true " +
                "} " +
            "], " +
            "name: 'Hiding', " +
            "hiddenColumnIndicatorHeaderWidth: 1, " +
            "columnChooserWidth: 2, " +
            "columnChooserHeight: 3, " +
            "dropDownAnimationDuration: 4, " +
            "columnChooserCaptionText: 't1', " +
            "columnChooserDisplayText: 't2', " +
            "hiddenColumnIndicatorTooltipText: 't3', " +
            "columnHideText: 't4' " +
        "}";

        private readonly GridHiding HIDING_ALL_OPTIONS_MODEL =
            new GridHiding
            {
                ColumnSettings = new List<ColumnHidingSetting>
                { 
                    new ColumnHidingSetting 
                    {
                        ColumnKey = "a",
                        ColumnIndex = 1,
                        AllowHiding = true,
                        Hidden = false
                    },
                    new ColumnHidingSetting 
                    {
                        ColumnKey = "b",
                        ColumnIndex = 2,
                        AllowHiding = false,
                        Hidden = true
                    }
                },
                HiddenColumnIndicatorHeaderWidth = 1,
                ColumnChooserWidth = 2,
                ColumnChooserHeight = 3,
                DropDownAnimationDuration = 4,
                ColumnChooserCaptionText = "t1",
                ColumnChooserDisplayText = "t2",
                HiddenColumnIndicatorTooltipText = "t3",
                ColumnHideText = "t4"
            };

        private IGrid<MyProduct> SetAllOptions(IGrid<MyProduct> grid)
        {
            return grid.Features(features =>
            {
                features
                    .Hiding()
                    .ColumnSettings(settings =>
                        {
                            settings
                                .ColumnSetting()
                                .ColumnKey("a")
                                .ColumnIndex(1)
                                .AllowHiding(true)
                                .Hidden(false);
                            settings
                                .ColumnSetting()
                                .ColumnKey("b")
                                .ColumnIndex(2)
                                .AllowHiding(false)
                                .Hidden(true);
                        })
                    .HiddenColumnIndicatorHeaderWidth(1)
                    .ColumnChooserWidth(2)
                    .ColumnChooserHeight(3)
                    .DropDownAnimationDuration(4)
                    .ColumnChooserCaptionText("t1")
                    .ColumnChooserDisplayText("t2")
                    .HiddenColumnIndicatorTooltipText("t3")
                    .ColumnHideText("t4");
            });
        }

        [TestMethod]
        public void GridHidingFromEmptyModel()
        {
            //Arrange
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            GridHiding t = new GridHiding();
            GridModel m = new GridModel();
            m.Features.Add(t);

            //Act
            MvcHtmlString html = helper.Infragistics().Grid("id1", m);

            //Assert
            TestHelper.AssertEqualHtml(string.Format(GRID_TEMPLATE, "{ name: 'Hiding' }"), html.ToHtmlString());
        }

        [TestMethod]
        public void GridHidingFromModelAll()
        {
            //Arrange
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            GridModel m = new GridModel();
            m.Features.Add(HIDING_ALL_OPTIONS_MODEL);

            //Act
            MvcHtmlString html = helper.Infragistics().Grid("id1", m);

            //Assert
            TestHelper.AssertEqualHtml(string.Format(GRID_TEMPLATE, GRID_FEATURES_HIDING_ALL), html.ToHtmlString());
        }

        [TestMethod]
        public void GridHidingFluent()
        {
            //Arrange
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            //Act
            MvcHtmlString html = 
                helper
                .Infragistics()
                .Grid<MyProduct>(new List<MyProduct>().AsQueryable<MyProduct>())
                .ID("id1")
                .Features(features => features.Hiding())
                .Render();

            //Assert
            TestHelper.AssertEqualHtml(string.Format(GRID_TEMPLATE, "{ name: 'Hiding' }"), html.ToHtmlString());
        }

        [TestMethod]
        public void GridHidingFluentAll()
        {
            //Arrange
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            //Act
            MvcHtmlString html =
                SetAllOptions(helper.Infragistics().Grid<MyProduct>(new List<MyProduct>().AsQueryable<MyProduct>()).ID("id1"))
                .Render();

            //Assert
            TestHelper.AssertEqualHtml(string.Format(GRID_TEMPLATE, GRID_FEATURES_HIDING_ALL), html.ToHtmlString());
        }
    }
}