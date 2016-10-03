using System.Collections.Generic;
using System.Linq;
using System.Web.Mvc;
using Infragistics.Web.Mvc;
using Microsoft.VisualStudio.TestTools.UnitTesting;

namespace Infragistics.Web.Mvc3.Test
{
    [TestClass]
    public class GridResizingTests
    {
        private readonly string GRID_TEMPLATE = "<table id=\"id1\"></table>\r\n<script type=\"text/javascript\">$(function () {{$('#id1').igGrid({{ autoGenerateColumns: false,autoGenerateLayouts: false,mergeUnboundColumns: false, responseDataKey: 'Records', generateCompactJSONResponse: false, enableUTCDates: true, features: [ {0} ], localSchemaTransform: false }});}});</script>";

        private readonly string GRID_FEATURES_RESIZING_ALL =
        "{ " +
            "columnSettings: [ " +
                "{ " +
                    "columnIndex: 1, " +
                    "columnKey: 'a', " +
                    "allowResizing: true, " +
                    "minimumWidth: 2, " +
                    "maximumWidth: 3 " +
                "}, " +
                "{ " +
                    "columnIndex: 4, " +
                    "columnKey: 'b', " +
                    "allowResizing: false, " +
                    "minimumWidth: 5, " +
                    "maximumWidth: 6 " +
                "} " +
            "], " +
            "name: 'Resizing', " +
            "allowDoubleClickToResize: true, " +
            "deferredResizing: false " +
        "}";

        private readonly GridResizing RESIZING_ALL_OPTIONS_MODEL =
            new GridResizing
            {
                ColumnSettings = new List<ColumnResizingSetting>
                { 
                    new ColumnResizingSetting 
                    {
                        ColumnKey = "a",
                        ColumnIndex = 1,
                        AllowResizing = true,
                        MinimumWidth = 2,
                        MaximumWidth = 3
                    },
                    new ColumnResizingSetting 
                    {
                        ColumnKey = "b",
                        ColumnIndex = 4,
                        AllowResizing = false,
                        MinimumWidth = 5,
                        MaximumWidth = 6
                    }
                },
                AllowDoubleClickToResize = true,
                DeferredResizing = false
            };

        private IGrid<MyProduct> SetAllOptions(IGrid<MyProduct> grid)
        {
            return grid.Features(features =>
            {
                features
                    .Resizing()
                    .ColumnSettings(settings =>
                        {
                            settings
                                .ColumnSetting()
                                .ColumnKey("a")
                                .ColumnIndex(1)
                                .AllowResizing(true)
                                .MinimumWidth(2)
                                .MaximumWidth(3);
                            settings
                                .ColumnSetting()
                                .ColumnKey("b")
                                .ColumnIndex(4)
                                .AllowResizing(false)
                                .MinimumWidth(5)
                                .MaximumWidth(6);
                        })
                    .AllowDoubleClickToResize(true)
                    .DeferredResizing(false);
            });
        }

        [TestMethod]
        public void GridResizingFromEmptyModel()
        {
            //Arrange
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            GridResizing t = new GridResizing();
            GridModel m = new GridModel();
            m.Features.Add(t);

            //Act
            MvcHtmlString html = helper.Infragistics().Grid("id1", m);

            //Assert
            TestHelper.AssertEqualHtml(string.Format(GRID_TEMPLATE, "{ name: 'Resizing' }"), html.ToHtmlString());
        }

        [TestMethod]
        public void GridResizingFromModelAll()
        {
            //Arrange
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            GridModel m = new GridModel();
            m.Features.Add(RESIZING_ALL_OPTIONS_MODEL);

            //Act
            MvcHtmlString html = helper.Infragistics().Grid("id1", m);

            //Assert
            TestHelper.AssertEqualHtml(string.Format(GRID_TEMPLATE, GRID_FEATURES_RESIZING_ALL), html.ToHtmlString());
        }

        [TestMethod]
        public void GridResizingFluent()
        {
            //Arrange
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            //Act
            MvcHtmlString html = 
                helper
                .Infragistics()
                .Grid<MyProduct>(new List<MyProduct>().AsQueryable<MyProduct>())
                .ID("id1")
                .Features(features => features.Resizing())
                .Render();

            //Assert
            TestHelper.AssertEqualHtml(string.Format(GRID_TEMPLATE, "{ name: 'Resizing' }"), html.ToHtmlString());
        }

        [TestMethod]
        public void GridResizingFluentAll()
        {
            //Arrange
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            //Act
            MvcHtmlString html =
                SetAllOptions(helper.Infragistics().Grid<MyProduct>(new List<MyProduct>().AsQueryable<MyProduct>()).ID("id1"))
                .Render();

            //Assert
            TestHelper.AssertEqualHtml(string.Format(GRID_TEMPLATE, GRID_FEATURES_RESIZING_ALL), html.ToHtmlString());
        }
    }
}