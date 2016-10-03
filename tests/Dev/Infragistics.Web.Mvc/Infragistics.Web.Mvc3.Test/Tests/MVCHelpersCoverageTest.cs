using System;
using System.Collections.Generic;
using System.Linq;
using System.Web.Mvc;
using Microsoft.VisualStudio.TestTools.UnitTesting;

using Infragistics.Web.Mvc;
using Infragistics.Web.Mvc3.Test.OptionCoverage;

namespace Infragistics.Web.Mvc3.Test.Tests
{
    [TestClass]
    //[Ignore]
    public class MVCHelpersCoverageTest
    {
        #region DV

        [TestMethod]
        public void TestCoverageDataChart()
        {
            var tester = new MVCCoverageTester("igDataChart", typeof(DataChart<object>))
            {
                SkipOptions = new List<MVCCoverageItem>
                    {
                        new MVCCoverageItem { OptionName = "remove", Parent = "axes" },
                        new MVCCoverageItem { OptionName = "name", Parent = "axes" },
                        new MVCCoverageItem { OptionName = "type", Parent = "axes" },
                        new MVCCoverageItem { OptionName = "remove", Parent = "series" },
                        new MVCCoverageItem { OptionName = "name", Parent = "series" },
                        new MVCCoverageItem { OptionName = "type", Parent = "series" }
                    }
            };
            tester.ExecuteTest();
        }

        [TestMethod]
        public void TestCoveragePieChart()
        {
            new MVCCoverageTester("igPieChart", typeof(PieChart<object>)).ExecuteTest();
        }

        [TestMethod]
        public void TestCoverageMap()
        {
            new MVCCoverageTester("igMap", typeof(Map<object>)).ExecuteTest();
        }

        [TestMethod]
        public void TestCoverageChartLegend()
        {
            new MVCCoverageTester("igChartLegend", typeof(Legend)).ExecuteTest();
        }

        #endregion

        #region Editors & Combo

        [TestMethod]
        public void TestCoverageCurrencyEditor()
        {
            new MVCCoverageTester("igCurrencyEditor", typeof(CurrencyEditorWrapper)).ExecuteTest();
        }

        [TestMethod]
        public void TestCoverageDateEditor()
        {
            new MVCCoverageTester("igDateEditor", typeof(DateTimeEditorWrapper)).ExecuteTest();
        }

        [TestMethod]
        public void TestCoverageMaskEditor()
        {
            new MVCCoverageTester("igMaskEditor", typeof(MaskEditorWrapper)).ExecuteTest();
        }

        [TestMethod]
        public void TestCoverageNumericEditor()
        {
            new MVCCoverageTester("igNumericEditor", typeof(NumericEditorWrapper)).ExecuteTest();
        }

        [TestMethod]
        public void TestCoveragePercentEditor()
        {
            new MVCCoverageTester("igPercentEditor", typeof(PercentEditorWrapper)).ExecuteTest();
        }

        [TestMethod]
        public void TestCoverageTextEditor()
        {
            new MVCCoverageTester("igTextEditor", typeof(TextEditorWrapper)).ExecuteTest();
        }

        [TestMethod]
        public void TestCoverageValidator()
        {
            new MVCCoverageTester("igValidator", typeof(ValidatorWrapper)).ExecuteTest();
        }

        [TestMethod]
        public void TestCoverageCombo()
        {
            new MVCCoverageTester("igCombo", typeof(ComboWrapper)).ExecuteTest();
        }

        #endregion

        #region Grid

        [TestMethod]
        public void TestCoverageGrid()
        {
            new MVCCoverageTester("igGrid", typeof(Grid<object>)).ExecuteTest();
        }

        [TestMethod]
        public void TestCoverageGridColumnMoving()
        {
            new MVCCoverageTester("igGridColumnMoving", typeof(GridColumnMovingWrapper)).ExecuteTest();
        }

        [TestMethod]
        public void TestCoverageGridFiltering()
        {
            new MVCCoverageTester("igGridFiltering", typeof(GridFilteringWrapper)).ExecuteTest();
        }

        [TestMethod]
        public void TestCoverageGridGroupBy()
        {
            new MVCCoverageTester("igGridGroupBy", typeof(GridGroupByWrapper)).ExecuteTest();
        }

        [TestMethod]
        public void TestCoverageGridHiding()
        {
            new MVCCoverageTester("igGridHiding", typeof(GridHidingWrapper)).ExecuteTest();
        }

        [TestMethod]
        public void TestCoverageGridMergedCells()
        {
            new MVCCoverageTester("igGridMergedCells", typeof(GridMergedCellsWrapper)).ExecuteTest();
        }

        [TestMethod]
        public void TestCoverageGridMultiColumnHeaders()
        {
            new MVCCoverageTester("igGridMultiColumnHeaders", typeof(GridMultiColumnHeadersWrapper)).ExecuteTest();
        }

        [TestMethod]
        public void TestCoverageGridPaging()
        {
            new MVCCoverageTester("igGridPaging", typeof(GridPagingWrapper)).ExecuteTest();
        }

        [TestMethod]
        public void TestCoverageGridResizing()
        {
            new MVCCoverageTester("igGridResizing", typeof(GridResizingWrapper)).ExecuteTest();
        }

        [TestMethod]
        public void TestCoverageGridRowSelectors()
        {
            new MVCCoverageTester("igGridRowSelectors", typeof(GridRowSelectorsWrapper)).ExecuteTest();
        }

        [TestMethod]
        public void TestCoverageGridSelection()
        {
            new MVCCoverageTester("igGridSelection", typeof(GridSelectionWrapper)).ExecuteTest();
        }

        [TestMethod]
        public void TestCoverageGridSorting()
        {
            new MVCCoverageTester("igGridSorting", typeof(GridSortingWrapper)).ExecuteTest();
        }

        [TestMethod]
        public void TestCoverageGridSummaries()
        {
            new MVCCoverageTester("igGridSummaries", typeof(GridSummariesWrapper)).ExecuteTest();
        }

        [TestMethod]
        public void TestCoverageGridTooltips()
        {
            new MVCCoverageTester("igGridTooltips", typeof(GridTooltipsWrapper)).ExecuteTest();
        }

        [TestMethod]
        public void TestCoverageGridUpdating()
        {
            new MVCCoverageTester("igGridUpdating", typeof(GridUpdatingWrapper)).ExecuteTest();
        }

        #endregion

        #region Other Controls

        [TestMethod]
        public void TestCoverageDialog()
        {
            new MVCCoverageTester("igDialog", typeof(DialogWrapper)).ExecuteTest();
        }

        [TestMethod]
        public void TestCoverageDatePicker()
        {
            new MVCCoverageTester("igDatePicker", typeof(DatePickerWrapper)).ExecuteTest();
        }

        [TestMethod]
        public void TestCoverageHtmlEditor()
        {
            new MVCCoverageTester("igHtmlEditor", typeof(HtmlEditorWrapper)).ExecuteTest();
        }

        [TestMethod]
        public void TestCoverageRating()
        {
            new MVCCoverageTester("igRating", typeof(RatingWrapper)).ExecuteTest();
        }

        [TestMethod]
        public void TestCoverageTree()
        {
            new MVCCoverageTester("igTree", typeof(TreeWrapper)).ExecuteTest();
        }

        [TestMethod]
        public void TestCoverageUpload()
        {
            new MVCCoverageTester("igUpload", typeof(UploadWrapper)).ExecuteTest();
        }

        [TestMethod]
        public void TestCoverageVideoPlayer()
        {
            new MVCCoverageTester("igVideoPlayer", typeof(VideoPlayerWrapper)).ExecuteTest();
        }

        #endregion

        #region Mobile Controls

        [TestMethod]
        public void TestCoverageMobileListview()
        {
            var tester = new MVCCoverageTester("igListView", typeof(Infragistics.Web.Mvc.Mobile.ListView<object>))
            {
                FilePathLogic = MVCCoverageTester.jQueryMobileAPIDocs
            };
            tester.ExecuteTest();
        }

        [TestMethod]
        public void TestCoverageMobileListviewFiltering()
        {
            var tester = new MVCCoverageTester("igListViewFiltering", typeof(Infragistics.Web.Mvc.Mobile.ListViewFilteringWrapper<object>))
            {
                FilePathLogic = MVCCoverageTester.jQueryMobileAPIDocs
            };
            tester.ExecuteTest();
        }

        [TestMethod]
        public void TestCoverageMobileListviewLoadOnDemand()
        {
            var tester = new MVCCoverageTester("igListViewLoadOnDemand", typeof(Infragistics.Web.Mvc.Mobile.ListViewLoadOnDemandWrapper))
            {
                FilePathLogic = MVCCoverageTester.jQueryMobileAPIDocs
            };
            tester.ExecuteTest();
        }

        [TestMethod]
        public void TestCoverageMobileListviewSorting()
        {
            var tester = new MVCCoverageTester("igListViewSorting", typeof(Infragistics.Web.Mvc.Mobile.ListViewSortingWrapper<object>))
            {
                FilePathLogic = MVCCoverageTester.jQueryMobileAPIDocs
            };
            tester.ExecuteTest();
        }

        [TestMethod]
        public void TestCoverageMobileRating()
        {
            var tester = new MVCCoverageTester("igRating", typeof(Infragistics.Web.Mvc.Mobile.RatingWrapper))
            {
                FilePathLogic = MVCCoverageTester.jQueryMobileAPIDocs
            };
            tester.ExecuteTest();
        }

        #endregion
    }
}
