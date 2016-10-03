using System.Collections.Generic;
using System.Linq;
using System.Web.Mvc;
using Infragistics.Web.Mvc;
using Microsoft.VisualStudio.TestTools.UnitTesting;

namespace Infragistics.Web.Mvc3.Test
{
    [TestClass]
    public class GridRowSelectorsTests
    {
        private const string GRID_ROWSELECTORS_TEMPLATE = "<table id=\"id1\"></table>\r\n<script type=\"text/javascript\">$(function () {$('#id1').igGrid({ autoGenerateColumns: false,autoGenerateLayouts: false,mergeUnboundColumns: false, responseDataKey: 'Records', generateCompactJSONResponse: false, enableUTCDates: true, features: [ { name: 'RowSelectors', enableCheckBoxes: false, enableRowNumbering: true, rowNumberingSeed: 0, rowSelectorColumnWidth: '30px' } ], localSchemaTransform: false });});</script>";

        private const string GRID_ROWSELECTORS_DEFAULT_TEMPLATE = "<table id=\"id1\"></table>\r\n<script type=\"text/javascript\">$(function () {$('#id1').igGrid({ autoGenerateColumns: false,autoGenerateLayouts: false,mergeUnboundColumns: false, responseDataKey: 'Records', generateCompactJSONResponse: false, enableUTCDates: true, features: [ { name: 'RowSelectors' } ], localSchemaTransform: false });});</script>";

        private IGrid<MyProduct> SetOptions(IGrid<MyProduct> grid)
        {
            return grid.Features(features =>
            {
                features
                    .RowSelectors()
                    .EnableCheckBoxes(false)
                    .EnableRowNumbering(true)
                    .RowNumberingSeed(0)
                    .RowSelectorsColumnWidth("30px");
            });
        }

        [TestMethod]
        public void GridRowSelectorsDefault()
        {
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            GridRowSelectors rs = new GridRowSelectors();

            GridModel m = new GridModel();
            m.Features.Add(rs);

            MvcHtmlString html = helper.Infragistics().Grid("id1", m);
            TestHelper.AssertEqualHtml(GRID_ROWSELECTORS_DEFAULT_TEMPLATE, html.ToHtmlString());
        }

        [TestMethod]
        public void GridRowSelectorsFromModel()
        {
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            GridRowSelectors rs = new GridRowSelectors();
            rs.EnableCheckBoxes = false;
            rs.EnableRowNumbering = true;
            rs.RowNumberingSeed = 0;
            rs.RowSelectorsColumnWidth = "30px";

            GridModel m = new GridModel();
            m.Features.Add(rs);

            MvcHtmlString html = helper.Infragistics().Grid("id1", m);
            TestHelper.AssertEqualHtml(GRID_ROWSELECTORS_TEMPLATE, html.ToHtmlString());
        }

        [TestMethod]
        public void GridRowSelectorsFluent()
        {
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();
            //Act
            MvcHtmlString html = SetOptions(helper.Infragistics().Grid<MyProduct>(new List<MyProduct>().AsQueryable<MyProduct>()).ID("id1")).Render();

            //Assert
            TestHelper.AssertEqualHtml(GRID_ROWSELECTORS_TEMPLATE, html.ToHtmlString());
        }

        [TestMethod]
        public void GridRowSelectorsFromModelGetters()
        {
            GridRowSelectors rs = new GridRowSelectors();

            Assert.AreEqual(rs.EnableCheckBoxes, null);
            rs.EnableCheckBoxes = true;
            Assert.AreEqual(rs.EnableCheckBoxes, true);

            Assert.AreEqual(rs.EnableRowNumbering, null);
            rs.EnableRowNumbering = false;
            Assert.AreEqual(rs.EnableRowNumbering, false);

            Assert.AreEqual(rs.RowNumberingSeed, null);
            rs.RowNumberingSeed = 100;
            Assert.AreEqual(rs.RowNumberingSeed, 100);

            Assert.AreEqual(rs.RowSelectorsColumnWidth, null);
            rs.RowSelectorsColumnWidth = "30px";
            Assert.AreEqual(rs.RowSelectorsColumnWidth, "30px");
        }
    }

}