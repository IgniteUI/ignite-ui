using System.Collections.Generic;
using System.Linq;
using System.Web.Mvc;
using Infragistics.Web.Mvc;
using Microsoft.VisualStudio.TestTools.UnitTesting;

namespace Infragistics.Web.Mvc3.Test
{
    [TestClass]
    public class GridTooltipsTests
    {

        private const string GRID_TOOLTIPS_TEMPLATE = "<table id=\"id1\"></table>\r\n<script type=\"text/javascript\">$(function () {$('#id1').igGrid({ autoGenerateColumns: false,autoGenerateLayouts: false,mergeUnboundColumns: false, responseDataKey: 'Records', generateCompactJSONResponse: false, enableUTCDates: true, features: [ { name: 'Tooltips', cursorLeftOffset: 15, cursorTopOffset: 10, fadeTimespan: 100, hideDelay: 300, showDelay: 500, visibility: 'always' } ], localSchemaTransform: false });});</script>";

        private const string GRID_TOOLTIPS_SETTINGS_TEMPLATE = "<table id=\"id1\"></table>\r\n<script type=\"text/javascript\">$(function () {$('#id1').igGrid({ autoGenerateColumns: false,autoGenerateLayouts: false,mergeUnboundColumns: false, responseDataKey: 'Records', generateCompactJSONResponse: false, enableUTCDates: true, features: [ { columnSettings: [ { columnIndex: -1, allowTooltips: true, columnKey: 'id1' }, { columnIndex: -1, allowTooltips: true, columnKey: 'id2' }, { columnIndex: -1, allowTooltips: false, columnKey: 'id3' } ], name: 'Tooltips' } ], localSchemaTransform: false });});</script>";

        private IGrid<MyProduct> SetOptions(IGrid<MyProduct> grid)
        {
            return grid.Features(features =>
            {
                features
                    .Tooltips()
                    .CursorLeftOffset(15)
                    .CursorTopOffset(10)
                    .FadeTimespan(100)
                    .HideDelay(300)
                    .ShowDelay(500)
                    .Visibility(TooltipsVisibility.Always);
            });
        }

        private IGrid<MyProduct> SetOptionsColumnSettings(IGrid<MyProduct> grid)
        {
            return grid.Features(features =>
            {
                features.Tooltips().ColumnSettings(settings =>
                {
                    settings.ColumnSetting().AllowTooltips(true).ColumnKey("id1");
                    settings.ColumnSetting().AllowTooltips(true).ColumnKey("id2");
                    settings.ColumnSetting().AllowTooltips(false).ColumnKey("id3");
                });
            });
        }

        [TestMethod]
        public void GridTooltipsFromModel()
        {
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            GridTooltips t = new GridTooltips();
            t.CursorLeftOffset = 15;
            t.CursorTopOffset = 10;
            t.FadeTimespan = 100;
            t.HideDelay = 300;
            t.ShowDelay = 500;
            t.Visibility = TooltipsVisibility.Always;

            GridModel m = new GridModel();
            m.Features.Add(t);

            MvcHtmlString html = helper.Infragistics().Grid("id1", m);
            TestHelper.AssertEqualHtml(GRID_TOOLTIPS_TEMPLATE, html.ToHtmlString());
        }

        [TestMethod]
        public void GridTooltipsFluent()
        {
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();
            //Act
            MvcHtmlString html = SetOptions(helper.Infragistics().Grid<MyProduct>(new List<MyProduct>().AsQueryable<MyProduct>()).ID("id1")).Render();

            //Assert
            TestHelper.AssertEqualHtml(GRID_TOOLTIPS_TEMPLATE, html.ToHtmlString());
        }

        [TestMethod]
        public void GridTooltipsColumnSettingsModel()
        {
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            GridTooltips s = new GridTooltips();
            ColumnTooltipsSetting setting1 = new ColumnTooltipsSetting();
            setting1.AllowTooltips = true;
            setting1.ColumnKey = "id1";
            ColumnTooltipsSetting setting2 = new ColumnTooltipsSetting();
            setting2.AllowTooltips = true;
            setting2.ColumnKey = "id2";
            ColumnTooltipsSetting setting3 = new ColumnTooltipsSetting();
            setting3.AllowTooltips = false;
            setting3.ColumnKey = "id3";
            s.ColumnSettings.Add(setting1);
            s.ColumnSettings.Add(setting2);
            s.ColumnSettings.Add(setting3);

            GridModel m = new GridModel();
            m.Features.Add(s);

            MvcHtmlString html = helper.Infragistics().Grid("id1", m);
            TestHelper.AssertEqualHtml(GRID_TOOLTIPS_SETTINGS_TEMPLATE, html.ToHtmlString());
        }

        [TestMethod]
        public void GridTooltipsColumnSettingsFluent()
        {
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();
            //Act
            MvcHtmlString html = SetOptionsColumnSettings(helper.Infragistics().Grid<MyProduct>(new List<MyProduct>().AsQueryable<MyProduct>()).ID("id1")).Render();

            //Assert
            TestHelper.AssertEqualHtml(GRID_TOOLTIPS_SETTINGS_TEMPLATE, html.ToHtmlString());
        }

        [TestMethod]
        public void GridTooltipsColumnSettingGetters()
        {
            ColumnTooltipsSetting cs = new ColumnTooltipsSetting();
            cs.AllowTooltips = true;
            cs.ColumnKey = "key";
            cs.ColumnIndex = 4;

            Assert.AreEqual(cs.AllowTooltips, true);
            Assert.AreEqual(cs.ColumnIndex, 4);
            Assert.AreEqual(cs.ColumnKey, "key");
        }

        [TestMethod]
        public void GridTooltipsFromModelGetters()
        {
            GridTooltips t = new GridTooltips();

            Assert.AreEqual(t.CursorLeftOffset, null);
            t.CursorLeftOffset = 15;
            Assert.AreEqual(t.CursorLeftOffset, 15);

            Assert.AreEqual(t.CursorTopOffset, null);
            t.CursorTopOffset = 10;
            Assert.AreEqual(t.CursorTopOffset, 10);

            Assert.AreEqual(t.FadeTimespan, null);
            t.FadeTimespan = 100;
            Assert.AreEqual(t.FadeTimespan, 100);

            Assert.AreEqual(t.HideDelay, null);
            t.HideDelay = 200;
            Assert.AreEqual(t.HideDelay, 200);

            Assert.AreEqual(t.ShowDelay, null);
            t.ShowDelay = 300;
            Assert.AreEqual(t.ShowDelay, 300);

            Assert.AreEqual(t.Visibility, null);
            t.Visibility = TooltipsVisibility.Never;
            Assert.AreEqual(t.Visibility, TooltipsVisibility.Never);
        }
    }

}