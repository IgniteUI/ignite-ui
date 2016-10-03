using Infragistics.Web.Mvc;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using System;
using System.Web.Mvc;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Collections;
using System.Web.Script.Serialization;

namespace Infragistics.Web.Mvc3.Test.Tests
{
    [TestClass]
    public class GridSummariesTests
    {

        private const string GRID_SUMMARIES_TEMPLATE = "<table id=\"id1\"></table>\r\n<script type=\"text/javascript\">$(function () {$('#id1').igGrid({ autoGenerateColumns: false,autoGenerateLayouts: false,mergeUnboundColumns: false, responseDataKey: 'Records', generateCompactJSONResponse: false, enableUTCDates: true, features: [ { summaryExprUrlKey: 'SummaryExprUrlKey', summariesResponseKey: 'summariesResponseKey', columnSettings: [ { columnIndex: 1, allowSummaries: true, columnKey: 'ProductId', summaryOperands: [ { rowDisplayLabel: 'Custom1', type: 'custom', active: true, order: 5, decimalDisplay: 2, summaryCalculator: 'test1Custom', isGridFormatter: false } ] } ], name: 'Summaries', type: 'local', dialogButtonOKText: 'Ok', dialogButtonCancelText: 'Cancel', calculateRenderMode: 'okcancelbuttons', featureChooserText: 'Text1', compactRenderingMode: 'auto', showSummariesButton: false, callee: callee1, dropDownHeight: '400', dropDownWidth: '320', showDropDownButton: false, summaryExecution: 'afterfilteringandpaging', dropDownDialogAnimationDuration: 300, defaultDecimalDisplay: 2, emptyCellText: '--', summariesHeaderButtonTooltip: 'summaries tooltip', resultTemplate: '{0} - {1}', isGridFormatter: true } ], localSchemaTransform: false });});</script>";

        private const string GRID_SUMMARIES_DEFAULT_TEMPLATE = "<table id=\"id1\"></table>\r\n<script type=\"text/javascript\">$(function () {$('#id1').igGrid({ autoGenerateColumns: false,autoGenerateLayouts: false,mergeUnboundColumns: false, responseDataKey: 'Records', generateCompactJSONResponse: false, enableUTCDates: true, features: [ { summaryExprUrlKey: 'Summaries', summariesResponseKey: 'Metadata.Summaries', name: 'Summaries' } ], localSchemaTransform: false });});</script>";

        private IGrid<MyProduct> SetOptions(IGrid<MyProduct> grid)
        {
            return grid.Features(features =>
            {
                features.Summaries()
                        .Type(OpType.Local)
                        .DialogButtonOKText("Ok")
                        .DialogButtonCancelText("Cancel")
                        .CalculateRenderMode(SummaryCalculateRenderMode.OKCancelButtons)
                        .FeatureChooserText("Text1")
                        .CompactRenderingMode(SummaryCompactRenderingMode.Auto)
                        .ShowSummariesButton(false)
                        .SummariesResponseKey("summariesResponseKey")
                        .SummaryExprUrlKey("SummaryExprUrlKey")
                        .Callee("callee1")
                        .DropDownHeight("400")
                        .DropDownWidth("320")
                        .ShowDropDownButton(false)
                        .SummaryExecution(SummaryExecutionMode.AfterFilteringAndPaging)
                        .DropDownDialogAnimationDuration(300)
                        .DefaultDecimalDisplay(2)
                        .EmptyCellText("--")
                        .SummariesHeaderButtonTooltip("summaries tooltip")
                        .ResultTemplate("{0} - {1}")
                        .IsGridFormatter(true)
                        .ColumnSettings(
                            cs=>cs.ColumnSetting()
                                .AllowSummaries(true)
                                .ColumnKey("ProductId")
                                .ColumnIndex(1)
                                .SummaryOperands(
                                    so=>so.SummaryOperand()
                                            .RowDisplayLabel("Custom1")
                                            .Type(SummaryFunction.Custom)
                                            .Active(true)
                                            .Order(5)
                                            .DecimalDisplay(2)
                                            .SummaryCalculator("test1Custom")
                                            .IsGridFormatter(false)
                                )
                        );
            });
        }

        [TestMethod]
        public void GridSummariesFromModel()
        {
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            GridSummaries s = new GridSummaries();
            s.Type = OpType.Local;
            s.DialogButtonOKText = "Ok";
            s.DialogButtonCancelText = "Cancel";
            s.CalculateRenderMode = SummaryCalculateRenderMode.OKCancelButtons;
            s.FeatureChooserText = "Text1";
            s.CompactRenderingMode = SummaryCompactRenderingMode.Auto;
            s.ShowSummariesButton = false;
            s.SummariesResponseKey = "summariesResponseKey";
            s.SummaryExprUrlKey = "SummaryExprUrlKey";
            s.Callee = "callee1";
            s.DropDownHeight = "400";
            s.DropDownWidth = "320";
            s.ShowDropDownButton = false;
            s.SummaryExecution = SummaryExecutionMode.AfterFilteringAndPaging;
            s.DropDownDialogAnimationDuration = 300;
            s.DefaultDecimalDisplay = 2;
            s.EmptyCellText = "--";
            s.SummariesHeaderButtonTooltip = "summaries tooltip";
            s.ResultTemplate = "{0} - {1}";
            s.IsGridFormatter = true;


            ColumnSummariesSetting setting = new ColumnSummariesSetting();
            setting.AllowSummaries = true;
            setting.ColumnKey = "ProductId";
            setting.ColumnIndex = 1;

            SummaryOperand summOp = new SummaryOperand();
            summOp.RowDisplayLabel = "Custom1";
            summOp.Type = SummaryFunction.Custom;
            summOp.Active = true;
            summOp.Order = 5;
            summOp.DecimalDisplay = 2;
            summOp.SummaryCalculator = "test1Custom";
            summOp.IsGridFormatter = false;

            List<SummaryOperand> listSummOp = new List<SummaryOperand>();
            listSummOp.Add(summOp);
            setting.Operands = listSummOp;


            s.ColumnSettings.Add(setting);

            GridModel m = new GridModel();
            m.Features.Add(s);

            MvcHtmlString html = helper.Infragistics().Grid("id1", m);
            Assert.AreEqual(GRID_SUMMARIES_TEMPLATE, html.ToHtmlString());
        }


        [TestMethod]
        public void GridSummariesFluent()
        {
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();
            //Act
            MvcHtmlString html = SetOptions(helper.Infragistics().Grid<MyProduct>(new List<MyProduct>().AsQueryable<MyProduct>()).ID("id1")).Render();

            //Assert
            Assert.AreEqual(
                GRID_SUMMARIES_TEMPLATE,
                html.ToHtmlString());
        }

        #region Test GridSummaries Getters
        [TestMethod]
        public void GridSummariesColumnSettingGetters()
        {
            ColumnSummariesSetting setting = new ColumnSummariesSetting();
            setting.AllowSummaries = true;
            setting.ColumnIndex = 1;
            setting.ColumnKey = "key";

            Assert.AreEqual(setting.AllowSummaries, true);
            Assert.AreEqual(setting.ColumnIndex, 1);
            Assert.AreEqual(setting.ColumnKey, "key");
        }

        [TestMethod]
        public void GridSummariesSummaryOperandGetter() 
        {
            SummaryOperand summaryOperand = new SummaryOperand();
            summaryOperand.Active = true;
            summaryOperand.DecimalDisplay = 1;
            summaryOperand.IsGridFormatter = false;
            summaryOperand.Order = 1;
            summaryOperand.RowDisplayLabel = "label";
            summaryOperand.SummaryCalculator = "calculator";
            summaryOperand.Type = SummaryFunction.Custom;

            Assert.AreEqual(summaryOperand.Active, true);
            Assert.AreEqual(summaryOperand.DecimalDisplay, 1);
            Assert.AreEqual(summaryOperand.IsGridFormatter, false);
            Assert.AreEqual(summaryOperand.Order, 1);
            Assert.AreEqual(summaryOperand.RowDisplayLabel, "label");
            Assert.AreEqual(summaryOperand.SummaryCalculator, "calculator");
            Assert.AreEqual(summaryOperand.Type, SummaryFunction.Custom);
        }

        [TestMethod]
        public void GridSummariesGetters() 
        {
            GridSummaries gs = new GridSummaries();

            Assert.AreEqual(gs.CalculateRenderMode, null);
            gs.CalculateRenderMode = SummaryCalculateRenderMode.OKCancelButtons;
            Assert.AreEqual(gs.CalculateRenderMode, SummaryCalculateRenderMode.OKCancelButtons);
            
            Assert.AreEqual(gs.Callee, null);
            gs.Callee = "callee";
            Assert.AreEqual(gs.Callee, "callee");

            
            Assert.AreEqual(gs.CompactRenderingMode, null);
            gs.CompactRenderingMode = SummaryCompactRenderingMode.Auto;
            Assert.AreEqual(gs.CompactRenderingMode, SummaryCompactRenderingMode.Auto);

            
            Assert.AreEqual(gs.DefaultDecimalDisplay, null);
            gs.DefaultDecimalDisplay = 2;
            Assert.AreEqual(gs.DefaultDecimalDisplay, 2);

            
            Assert.AreEqual(gs.DialogButtonCancelText, null);
            gs.DialogButtonCancelText = "cancel";
            Assert.AreEqual(gs.DialogButtonCancelText, "cancel");

            
            Assert.AreEqual(gs.DialogButtonOKText, null);
            gs.DialogButtonOKText = "ok";
            Assert.AreEqual(gs.DialogButtonOKText, "ok");

            
            Assert.AreEqual(gs.DropDownDialogAnimationDuration, null);
            gs.DropDownDialogAnimationDuration = 100;
            Assert.AreEqual(gs.DropDownDialogAnimationDuration, 100);

            
            Assert.AreEqual(gs.DropDownHeight, null);
            gs.DropDownHeight = "100";
            Assert.AreEqual(gs.DropDownHeight, "100");
            
            Assert.AreEqual(gs.DropDownWidth, null);
            gs.DropDownWidth = "100";
            Assert.AreEqual(gs.DropDownWidth, "100");


            Assert.AreEqual(gs.EmptyCellText, null);
            gs.EmptyCellText = "--";
            Assert.AreEqual(gs.EmptyCellText, "--");


            Assert.AreEqual(gs.FeatureChooserText, null);
            gs.FeatureChooserText = "fc text";
            Assert.AreEqual(gs.FeatureChooserText, "fc text");


            Assert.AreEqual(gs.Inherit, null);
            gs.Inherit = true;
            Assert.AreEqual(gs.Inherit, true);


            Assert.AreEqual(gs.IsGridFormatter, null);
            gs.IsGridFormatter = false;
            Assert.AreEqual(gs.IsGridFormatter, false);


            Assert.AreEqual(gs.Name, "Summaries");
            
            Assert.AreEqual(gs.ResultTemplate, null);
            gs.ResultTemplate = "{0} : {1}";
            Assert.AreEqual(gs.ResultTemplate, "{0} : {1}");


            Assert.AreEqual(gs.ShowDropDownButton, null);
            gs.ShowDropDownButton = false;
            Assert.AreEqual(gs.ShowDropDownButton, false);


            Assert.AreEqual(gs.ShowSummariesButton, null);
            gs.ShowSummariesButton = false;
            Assert.AreEqual(gs.ShowSummariesButton, false);


            Assert.AreEqual(gs.SummariesHeaderButtonTooltip, null);
            gs.SummariesHeaderButtonTooltip = "tooltip";
            Assert.AreEqual(gs.SummariesHeaderButtonTooltip, "tooltip");


            Assert.AreEqual(gs.SummariesResponseKey, "Metadata.Summaries");
            gs.SummariesResponseKey = "key1";
            Assert.AreEqual(gs.SummariesResponseKey, "key1");


            Assert.AreEqual(gs.SummaryExecution, null);
            gs.SummaryExecution = SummaryExecutionMode.AfterFilteringAndPaging;
            Assert.AreEqual(gs.SummaryExecution, SummaryExecutionMode.AfterFilteringAndPaging);


            Assert.AreEqual(gs.SummaryExprUrlKey, "Summaries");
            gs.SummaryExprUrlKey = "urlKey1";
            Assert.AreEqual(gs.SummaryExprUrlKey, "urlKey1");


            Assert.AreEqual(gs.Type, null);
            gs.Type = OpType.Local;
            Assert.AreEqual(gs.Type, OpType.Local);

        }
        #endregion

        #region Test with default Settings
        [TestMethod]
        public void GridSummariesFluentDefault()
        {
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();
            //Act
            MvcHtmlString html = helper.Infragistics().Grid<MyProduct>(new List<MyProduct>().AsQueryable<MyProduct>()).ID("id1")
                .Features(f => { f.Summaries(); })
                .Render();

            //Assert
            Assert.AreEqual(
                GRID_SUMMARIES_DEFAULT_TEMPLATE,
                html.ToHtmlString());
        }

        [TestMethod]
        public void GridSummariesFromModelDefault()
        {
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();
            GridSummaries s = new GridSummaries();

            GridModel m = new GridModel();
            m.Features.Add(s);

            MvcHtmlString html = helper.Infragistics().Grid("id1", m);
            Assert.AreEqual(GRID_SUMMARIES_DEFAULT_TEMPLATE, html.ToHtmlString());
        }
        #endregion

        [TestMethod]
        public void GridSummariesDataBind()
        {
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            List<MyCustomer> customers = new List<MyCustomer>();

            MyCustomer c1 = new MyCustomer() { 
                                                Age = 20, 
                                                BirthDate = new DateTime(1984, 1, 1),
                                                ID = 1,
                                                Name = "Test1"
                                            };

            MyCustomer c2 = new MyCustomer()
            {
                Age = 20,
                BirthDate = new DateTime(1984, 2, 1),
                ID = 2,
                Name = "Test2"
            };

            MyCustomer c3 = new MyCustomer()
            {
                Age = 20,
                BirthDate = new DateTime(1984, 3, 1),
                ID = 3,
                Name = "Test3"
            };

            MyCustomer c4 = new MyCustomer()
            {
                Age = 20,
                BirthDate = new DateTime(1984, 4, 1),
                ID = 4,
                Name = "Test4"
            };

            customers.Add(c1);
            customers.Add(c2);
            customers.Add(c3);
            customers.Add(c4);

            JavaScriptSerializer serializer = new JavaScriptSerializer() { MaxJsonLength = Int32.MaxValue, RecursionLimit = 100 };
            IGrid<MyCustomer> grid = helper.Infragistics().Grid<MyCustomer>(customers.AsQueryable()).ID("g1").AutoGenerateColumns(true).Columns(
                       column =>
                       {
                           column.For(x => x.ID).HeaderText("ID").Width("150");
                           column.For(x => x.BirthDate).HeaderText("Birth Date").Width("300px");
                           column.For(x => x.Age).HeaderText("Age").DataType("numeric").Width("250px");
                           column.For(x => x.Name).HeaderText("Name").Width("200px");
                       }
                ).Features(features => features.Summaries()).GenerateCompactJSONResponse(true).DataBind();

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

            int minAge = customers.Min(x => x.Age);
            int maxAge = customers.Max(x => x.Age);
            double avgAge = customers.Average(x => x.Age);
            int sumAge = customers.Sum(x => x.Age);

            DateTime minDate = customers.Min(x => x.BirthDate);
            DateTime maxDate = customers.Max(x => x.BirthDate);

            int minId = customers.Min(x => x.ID);
            int maxId = customers.Max(x => x.ID);
            double avgId = customers.Average(x => x.ID);
            int sumId = customers.Sum(x => x.ID);
            
            string sMinDate = serializer.Serialize(minDate);

            int count = customers.Count;
            string summaries = String.Format(
                "\"Summaries\":{{" + 
                "\"ID\":{{\"count\":{0},\"max\":{1},\"min\":{2},\"avg\":{3},\"sum\":{4}}}" + 
                ",\"BirthDate\":{{\"count\":{5},\"max\":{6},\"min\":{7}}}" +
                ",\"Age\":{{\"count\":{8},\"max\":{9},\"min\":{10},\"avg\":{11},\"sum\":{12}}}" +
                ",\"Name\":{{\"count\":{13}}}}}"
                , count, maxId, minId, avgId, sumId // ID
                , count, serializer.Serialize(maxDate), serializer.Serialize(minDate) // BirthDate
                , count, maxAge, minAge, avgAge, sumAge // Age
                , count // Name
            );
            Assert.AreEqual(string.Format("{{\"Records\":[[1,20,\"\\/Date(441756000000)\\/\",\"Test1\"],[2,20,\"\\/Date(444434400000)\\/\",\"Test2\"],[3,20,\"\\/Date(446940000000)\\/\",\"Test3\"],[4,20,\"\\/Date(449614800000)\\/\",\"Test4\"]],\"TotalRecordsCount\":0,\"Metadata\":{{\"timezoneOffset\":{0},{1}}}}}", ms, summaries), serializer.Serialize(grid.Model.DataView.Data));

        }
    }
}
