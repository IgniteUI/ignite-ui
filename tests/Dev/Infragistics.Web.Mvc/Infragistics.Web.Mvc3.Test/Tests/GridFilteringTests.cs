using Infragistics.Web.Mvc;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using System;
using System.Web.Mvc;
using System.Collections.Generic;
using System.Linq;

namespace Infragistics.Web.Mvc3.Test
{
    [TestClass]
    public class GridFilteringTests
    {
        private const string GRID_FILTERING_TEMPLATE = "<table id=\"id1\"></table>\r\n<script type=\"text/javascript\">$(function () {$('#id1').igGrid({ autoGenerateColumns: false,autoGenerateLayouts: false,mergeUnboundColumns: false, responseDataKey: 'Records', generateCompactJSONResponse: false, enableUTCDates: true, features: [ { filterExprUrlKey: 'key1', filterLogicUrlKey: 'filterLogic', name: 'Filtering', caseSensitive: true, filterButtonLocation: 'left', filterDelay: 500, filterDialogHeight: '400px', filterDialogWidth: '600px', filterDropDownAnimationDuration: 1000, filterDropDownAnimations: 'linear', filterDropDownHeight: '1000px', filterDropDownItemIcons: true, filterDropDownWidth: '200px', mode: 'advanced', renderFilterButton: true, tooltipTemplate: 'template', type: 'local' } ], localSchemaTransform: false });});</script>";

        private const string GRID_FILTERING_SETTINGS_TEMPLATE = "<table id=\"id1\"></table>\r\n<script type=\"text/javascript\">$(function () {$('#id1').igGrid({ autoGenerateColumns: false,autoGenerateLayouts: false,mergeUnboundColumns: false, responseDataKey: 'Records', generateCompactJSONResponse: false, enableUTCDates: true, features: [ { columnSettings: [ { columnIndex: 1, allowFiltering: true, filterType: 'bool', columnKey: 'key1', condition: 'startsWith' } ], filterExprUrlKey: 'filter', filterLogicUrlKey: 'filterLogic', name: 'Filtering' } ], localSchemaTransform: false });});</script>";

        private IGrid<MyProduct> SetOptions(IGrid<MyProduct> grid)
        {
            return grid.Features(features =>
            {
                features.Filtering().CaseSensitive(true).FilterButtonLocation(Location.Left).FilterDelay(500)
                    .FilterDialogHeight("400px").FilterDialogWidth("600px").FilterDropDownAnimationDuration(1000)
                    .FilterDropDownAnimations(AnimationType.Linear).FilterDropDownHeight("1000px").FilterDropDownItemIcons(true)
                        .FilterDropDownWidth("200px").FilterExprUrlKey("key1").Mode(FilterMode.Advanced).RenderFilterButton(true)
                        .TooltipTemplate("template").Type(OpType.Local);
            });
        }

        private IGrid<MyProduct> SetOptionsColumnSettings(IGrid<MyProduct> grid)
        {
            return grid.Features(features =>
            {
                features.Filtering().ColumnSettings(settings =>

                    settings.ColumnSetting().AllowFiltering(true).ColumnIndex(1).ColumnKey("key1").FilterCondition("startsWith").FilterType(FilterType.Bool)
                    );
            });
        }
        [TestMethod]
        public void GridFilteringFromModel()
        {
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            GridFiltering f = new GridFiltering();
            f.CaseSensitive = true;
            f.FilterButtonLocation = Location.Left;
            f.FilterDelay = 500;
            f.FilterDialogHeight = "400px";
            f.FilterDialogWidth = "600px";
            f.FilterDropDownAnimationDuration = 1000;
            f.FilterDropDownAnimations = AnimationType.Linear;
            f.FilterDropDownHeight = "1000px";
            f.FilterDropDownItemIcons = true;
            f.FilterDropDownWidth = "200px";
            f.FilterExprUrlKey = "key1";
            //f.FilterLogicUrlKey = "key3";
            f.Mode = FilterMode.Advanced;
            f.RenderFilterButton = true;
            f.TooltipTemplate = "template";
            f.Type = OpType.Local;

            GridModel m = new GridModel();
            m.Features.Add(f);

            MvcHtmlString html = helper.Infragistics().Grid("id1", m);
            Assert.AreEqual(GRID_FILTERING_TEMPLATE, html.ToHtmlString());
        }

        [TestMethod]
        public void GridFilteringFluent()
        {
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();
            //Act
            MvcHtmlString html = SetOptions(helper.Infragistics().Grid<MyProduct>(new List<MyProduct>().AsQueryable<MyProduct>()).ID("id1")).Render();

            //Assert
            Assert.AreEqual(
                GRID_FILTERING_TEMPLATE,
                html.ToHtmlString());
        }

        [TestMethod]
        public void GridFilteringColumnSettingsModel()
        {
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            GridFiltering f = new GridFiltering();
            ColumnFilteringSetting setting = new ColumnFilteringSetting();
            setting.AllowFiltering = true;
            setting.ColumnIndex = 1;
            setting.ColumnKey = "key1";
            setting.FilterCondition = "startsWith";
            setting.FilterType = FilterType.Bool;
            f.ColumnSettings.Add(setting);

            GridModel m = new GridModel();
            m.Features.Add(f);

            MvcHtmlString html = helper.Infragistics().Grid("id1", m);
            Assert.AreEqual(GRID_FILTERING_SETTINGS_TEMPLATE, html.ToHtmlString());
        }

        [TestMethod]
        public void GridFilteringColumnSettingsFluent()
        {
			HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();
            //Act
            MvcHtmlString html = SetOptionsColumnSettings(helper.Infragistics().Grid<MyProduct>(new List<MyProduct>().AsQueryable<MyProduct>()).ID("id1")).Render();

            //Assert
            Assert.AreEqual(
                GRID_FILTERING_SETTINGS_TEMPLATE,
                html.ToHtmlString());
        }

        [TestMethod]
        public void GridFilteringFromModelGetters()
        {
            GridFiltering f = new GridFiltering();

            Assert.AreEqual(f.CaseSensitive, null);
            f.CaseSensitive = false;
            Assert.AreEqual(f.CaseSensitive, false);

            Assert.AreEqual(f.FilterButtonLocation, null);
            f.FilterButtonLocation =  Location.Left;
            Assert.AreEqual(f.FilterButtonLocation, Location.Left);

            Assert.AreEqual(f.FilterDelay, null);
            f.FilterDelay = 500;
            Assert.AreEqual(f.FilterDelay, 500);

            Assert.AreEqual(f.FilterDialogHeight, null);
            f.FilterDialogHeight = "500px";
            Assert.AreEqual(f.FilterDialogHeight, "500px");

            Assert.AreEqual(f.FilterDialogWidth, null);
            f.FilterDialogWidth = "400px";
            Assert.AreEqual(f.FilterDialogWidth, "400px");

            Assert.AreEqual(f.FilterDropDownAnimationDuration, null);
            f.FilterDropDownAnimationDuration = 1000;
            Assert.AreEqual(f.FilterDropDownAnimationDuration, 1000);

            Assert.AreEqual(f.FilterDropDownAnimations, null);
            f.FilterDropDownAnimations = AnimationType.Linear;
            Assert.AreEqual(f.FilterDropDownAnimations, AnimationType.Linear);

            Assert.AreEqual(f.FilterDropDownHeight, null);
            f.FilterDropDownHeight = "500px";
            Assert.AreEqual(f.FilterDropDownHeight, "500px");

            Assert.AreEqual(f.FilterDropDownItemIcons, null);
            f.FilterDropDownItemIcons = false;
            Assert.AreEqual(f.FilterDropDownItemIcons, false);

            Assert.AreEqual(f.FilterDropDownWidth, null);
            f.FilterDropDownWidth = "500px";
            Assert.AreEqual(f.FilterDropDownWidth, "500px");

            Assert.AreEqual(f.FilterExprUrlKey, "filter");
            f.FilterExprUrlKey = "key";
            Assert.AreEqual(f.FilterExprUrlKey, "key");

            Assert.AreEqual(f.FilterLogicUrlKey, "filterLogic");
            f.FilterLogicUrlKey = "key";
            Assert.AreEqual(f.FilterLogicUrlKey, "key");

            Assert.AreEqual(f.Mode, null);
            f.Mode = FilterMode.Advanced;
            Assert.AreEqual(f.Mode, FilterMode.Advanced);

            Assert.AreEqual(f.RenderFilterButton, null);
            f.RenderFilterButton = true;
            Assert.AreEqual(f.RenderFilterButton, true);

            Assert.AreEqual(f.TooltipTemplate, null);
            f.TooltipTemplate = "template";
            Assert.AreEqual(f.TooltipTemplate, "template");

            Assert.AreEqual(f.Type, null);
            f.Type = OpType.Local;
            Assert.AreEqual(f.Type, OpType.Local);
        }

        [TestMethod]
        public void GridFilteringColumnSettingGetters()
        {
            ColumnFilteringSetting cs = new ColumnFilteringSetting();
            cs.AllowFiltering = true;
            cs.ColumnIndex = 1;
            cs.ColumnKey = "key";
            cs.FilterCondition = "startsWith";
            cs.FilterType = FilterType.Numeric;

            Assert.AreEqual(cs.AllowFiltering, true);
            Assert.AreEqual(cs.ColumnIndex, 1);
            Assert.AreEqual(cs.ColumnKey, "key");
            Assert.AreEqual(cs.FilterCondition, "startsWith");
            Assert.AreEqual(cs.FilterType, FilterType.Numeric);
        }

        [TestMethod]
        public void GridFilteringQueryStringAndDataBind()
        {

        }

        [TestMethod]
        public void GridFilteringStartsWith()
        {

        }

        [TestMethod]
        public void GridFilteringEndsWith()
        {

        }

        [TestMethod]
        public void GridFilteringContains()
        {

        }

        [TestMethod]
        public void GridFilteringDoesNotContain()
        {

        }

        [TestMethod]
        public void GridFilteringEquals()
        {

        }

        [TestMethod]
        public void GridFilteringDoesNotEqual()
        {

        }

        [TestMethod]
        public void GridFilteringGreaterThan()
        {

        }

        [TestMethod]
        public void GridFilteringGreaterThanOrEqualTo()
        {

        }

        [TestMethod]
        public void GridFilteringLessThan()
        {

        }

        [TestMethod]
        public void GridFilteringLessThanOrEqualTo()
        {

        }
    }
}
