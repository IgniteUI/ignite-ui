#region 
using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.Linq;

using System.Text;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Razor.TagHelpers;
#endregion

namespace Infragistics.Web.Mvc
{
    #region GridSummaries 
    /// <summary>
    /// class defining grid Summaries options
    /// </summary>
    public class GridSummaries : GridInheritableFeature
    {

        #region Members
        // Keep result for summaries result
        Dictionary<string, Dictionary<string, object>> _summariesVals = new Dictionary<string, Dictionary<string, object>>();
        Dictionary<string, Dictionary<string, object>> _timezoneOffsetsSummaries = new Dictionary<string, Dictionary<string, object>>();
        #endregion
        #region Constants
        /// <summary>
        /// default URL Summaries key to encode in the GET request
        /// </summary>
        public const string DEFAULT_SUMMARIES_KEY = "Summaries";
        /// <summary>
        ///  dafault key for AJAX response by the server
        /// </summary>
        public const string DEFAULT_SUMMARIES_RESPONSE_KEY = "Metadata.Summaries";
        #endregion


        #region Constructor
        /// <summary>
        /// initialization with default values for GridSummaries 
        /// </summary>
        public GridSummaries()
        {
            this.SummaryExprUrlKey = GridSummaries.DEFAULT_SUMMARIES_KEY;
            this.SummariesResponseKey = GridSummaries.DEFAULT_SUMMARIES_RESPONSE_KEY;
            this.ColumnSettings = new List<ColumnSummariesSetting>();

            SetString("name", "Summaries");
        }
        #endregion // Constructor

        #region Name
        /// <summary>
        /// Feature name
        /// </summary>
        public override string Name
        {
            get
            {
                return GetString("name");
            }
        }
        #endregion

        #region Public Properties
        /// <summary>
        /// operation Type - Local or Remote
        /// </summary>
        public OpType? Type
        {
            get { return GetString("type") == null ? null : (OpType?)Enum.Parse(typeof(OpType), GetString("type"), true); }
            set { SetString("type", value == null ? null : value.ToString().ToLower()); }
        }

        /// <summary>
        /// Text for dropdown dialog button OK
        /// </summary>
        public string DialogButtonOKText
        {
            get { return GetString("dialogButtonOKText"); }
            set { SetString("dialogButtonOKText", value); }
        }

        /// <summary>
        /// Text for dropdown dialog button Cancel
        /// </summary>
        public string DialogButtonCancelText
        {
            get { return GetString("dialogButtonCancelText"); }
            set { SetString("dialogButtonCancelText", value); }
        }

        /// <summary>
        /// Render mode for igGridSummaries Dropdowns 
        /// </summary>
        public SummaryCalculateRenderMode? CalculateRenderMode
        {
            get { return GetStringEnum<SummaryCalculateRenderMode>("calculateRenderMode"); }
            set { SetStringEnum<SummaryCalculateRenderMode>("calculateRenderMode", value); }
        }

        /// <summary>
        /// Text for summaries feature in the feature chooser
        /// </summary>
        public string FeatureChooserText
        {
            get { return GetString("featureChooserText"); }
            set { SetString("featureChooserText", value); }
        }

        /// <summary>
        /// Specifies how compact the summaries are rendered. 
        /// </summary>
        public SummaryCompactRenderingMode? CompactRenderingMode
        {
            get { return GetStringEnum<SummaryCompactRenderingMode>("compactRenderingMode"); }
            set { SetStringEnum<SummaryCompactRenderingMode>("compactRenderingMode", value); }
        }

        /// <summary>
        /// Show header button icon in the header cell. On click - shows/hides summaries. If false then summary icon should not be shown in the feature chooser(if shown).
        /// </summary>
        public bool? ShowSummariesButton
        {
            get { return GetBool("showSummariesButton"); }
            set { SetBool("showSummariesButton", value); }
        }

        /// <summary>
        /// Sets/gets summaries response key - used to get information from response
        /// </summary>
        public string SummariesResponseKey
        {
            get { return GetString("summariesResponseKey"); }
            set { SetString("summariesResponseKey", value); }
        }

        /// <summary>
        /// Sets/gets summaries expression URL key
        /// </summary>
        public string SummaryExprUrlKey
        {
            get { return GetString("summaryExprUrlKey"); }
            set { SetString("summaryExprUrlKey", value); }
        }

        /// <summary>
        /// Sets/gets custom client function to process response
        /// </summary>
        public string Callee
        {
            get { return GetJSLiteral("callee"); }
            set { SetJSLiteral("callee", value); }
        }

        /// <summary>
        /// Sets/gets the height for column summaries dropdown dialog
        /// </summary>
        public string DropDownHeight
        {
            get { return GetString("dropDownHeight"); }
            set { SetString("dropDownHeight", value); }
        }

        /// <summary>
        /// Sets/gets the width for column summaries dropdown dialog
        /// </summary>
        public string DropDownWidth
        {
            get { return GetString("dropDownWidth"); }
            set { SetString("dropDownWidth", value); }
        }

        /// <summary>
        /// Show/hide icon chooser in the footer
        /// </summary>
        public bool? ShowDropDownButton
        {
            get { return GetBool("showDropDownButton"); }
            set { SetBool("showDropDownButton", value); }
        }

        /// <summary>
        /// Determines when the summary values are calculated
        /// </summary>
        public SummaryExecutionMode? SummaryExecution
        {
            get { return GetStringEnum<SummaryExecutionMode>("summaryExecution"); }
            set { SetStringEnum<SummaryExecutionMode>("summaryExecution", value); }
        }
        /// <summary>
        /// Sets/gets duration for the dropdown animation in milliseconds
        /// </summary>
        public int? DropDownDialogAnimationDuration
        {
            get { return GetInt("dropDownDialogAnimationDuration"); }
            set { SetInt("dropDownDialogAnimationDuration", value); }
        }


        /// <summary>
        /// Sets/gets empty cell text
        /// </summary>
        public string EmptyCellText
        {
            get { return GetString("emptyCellText"); }
            set { SetString("emptyCellText", value); }
        }

        /// <summary>
        /// Sets/gets tooltip text for header cell button
        /// </summary>
        public string SummariesHeaderButtonTooltip
        {
            get { return GetString("summariesHeaderButtonTooltip"); }
            set { SetString("summariesHeaderButtonTooltip", value); }
        }

        /// <summary>
        /// Sets/gets template how to be shown summaries result
        /// </summary>
        public string ResultTemplate
        {
            get { return GetString("resultTemplate"); }
            set { SetString("resultTemplate", value); }
        }

        /// <summary>
        /// list of column settings 
        /// </summary>
        public List<ColumnSummariesSetting> ColumnSettings
        {
            get { return GetIEnumerable<List<ColumnSummariesSetting>>("columnSettings"); }
            set { SetIEnumerable("columnSettings", value); }
        }
        /// <summary>
        /// a reference or name of a javascript function - renders summary cell in grid footer.(if not set it is used default render function) It takes 3 parameters - methodName(summary method), columnKey, data(summary data which should be rendered)
        /// </summary>
        public string RenderSummaryCellFunc
        {
            get { return GetString("renderSummaryCellFunc"); }
            set { SetString("renderSummaryCellFunc", value); }
        }
        #endregion // Public Properties

        #region TransformDataSource
        /// <summary>
        /// Analyze GET request and saves summaries result calculation in _summariesVals
        /// </summary>
        /// <param name="queryString"></param>
        /// <param name="grid"></param>
        /// <param name="queryable"></param>
        public override void TransformDataSource(IQueryCollection queryString, IGridModel grid, out IQueryable queryable)
        {
            IQueryable gridDataSource = grid.DataSource as IQueryable;
            bool isToRecalculateSummaries = true;
            string columnKey, dataType, sumFunc, layout = queryString["layout"];

            if (grid.GetType() == typeof(GridColumnLayoutModel))
            {
                this._summariesVals = new Dictionary<string, Dictionary<string, object>>();
                // M.H. 15 Jan 2014 Fix for bug #160204: Remote Summaries display dates which differ from the ones displayed in the grid
                this._timezoneOffsetsSummaries = new Dictionary<string, Dictionary<string, object>>();
            }

            foreach (string key in queryString.Keys)
            {
                if (key.StartsWith(this.SummaryExprUrlKey + "("))
                {
                    columnKey = key.Substring(key.IndexOf("(")).Replace("(", "").Replace(")", "");

                    GridColumn col = null;

                    foreach (GridColumn c in grid.GetDataColumns())
                    {
                        if (c.Key == columnKey)
                        {
                            col = c;
                            break;
                        }
                    }
                    // M.H. 6 Oct. 2011 Fix for bug #90794 - check if col is null and layout is specified(e.g. in case of hierarchical grid)
                    if (col == null)
                    {
                        if ((layout == null && grid is IGridColumnLayoutModel)
                            || (layout != null && grid is IGridColumnLayoutModel && layout != ((IGridColumnLayoutModel)grid).Key))
                        {
                            queryable = (IQueryable)grid.DataSource;
                            // M.H. 13 Nov 2012 Fix for bug #127037
                            // M.H. 8 Apr 2013 Fix for bug #138934: When you filter remotely the second level layout of the HGrid the summaries of the third level are not displayed.
                            isToRecalculateSummaries = true;
                            break;
                            //if ((layout == null && grid is IGridColumnLayoutModel))
                            //{

                            //    break;
                            //}
                            //return;
                        }
                        else
                        {
                            // M.H. 14 Oct. 2011 Fix for bug 91679
                            continue;
                            //throw new Exception(SR.GetString("Grid_NoColumnNamed") + " " + columnKey);
                        }
                    }
                    // M.H. 19 Oct 2012 Fix for bug #124080
                    isToRecalculateSummaries = false;
                    // M.H. 18 Oct 2012 Fix for bug #124080
                    if (!this.IsAllowSummariesByColumnKey(columnKey))
                    {
                        continue;
                    }
                    string[] summaries = queryString[key].ToString().Split(',');
                    int summariesLength = summaries.Length;

                    if (summariesLength > 0)
                    {
                        if (!this._summariesVals.ContainsKey(columnKey))
                        {
                            this._summariesVals.Add(columnKey, new Dictionary<string, object>());
                        }
                    }

                    for (int i = 0; i < summariesLength; i++)
                    {
                        sumFunc = (summaries[i].ToLower());
                        if (string.IsNullOrEmpty(sumFunc))
                        {
                            throw new Exception("Summary function unrecognized: " + sumFunc);
                        }
                        sumFunc = char.ToUpper(sumFunc[0]) + sumFunc.Substring(1);
                        SummaryFunction resultSumFunc = SummaryFunction.Count;
                        // M.H. 30 Aug 2012 Fix for bug #119887
                        if (col.IsUnbound && sumFunc.ToLower() != "count")
                        {
                            continue;
                        }

#if CLR2
						if (resultSumFunc.TryParse<SummaryFunction>(sumFunc, out resultSumFunc) == false 
							|| sumFunc.ToLower().StartsWith("custom"))
#else
                        if (Enum.TryParse<SummaryFunction>(sumFunc, out resultSumFunc) == false
                            || sumFunc.ToLower().StartsWith("custom"))
#endif
                        {
                            continue;
                        }

                        this.CalculateSummary(gridDataSource, sumFunc.ToLower(), columnKey, col.DataType);
                    }
                }
            }
            // M.H. 3 Oct. 2011 Fix for bug #90152 - render summaries on page load
            if (isToRecalculateSummaries)
            {
                foreach (GridColumn c in grid.GetDataColumns())
                {
                    columnKey = c.Key;
                    dataType = c.DataType;
                    // M.H. 19 Oct 2012 Fix for bug #124080
                    ColumnSummariesSetting setting = this.GetColumnSummarySettingByKey(columnKey);
                    if (setting != null && setting.Operands.Count > 0)
                    {
                        foreach (SummaryOperand o in setting.Operands)
                        {
                            // M.H. 31 Oct 2012 Fix for bug #124080
                            if (o.Type.HasValue)
                            {
                                this.CalculateSummary(gridDataSource, o.Type.Value.ToString().ToLower(), columnKey, dataType);
                            }
                        }
                    }
                    else
                    {
                        this.CalculateSummary(gridDataSource, "count", columnKey, dataType);
                        // M.H. 30 Aug 2012 Fix for bug #119887
                        // M.H. 18 Oct 2012 Fix for bug #124080
                        if (c.IsUnbound || !this.IsAllowSummariesByColumnKey(columnKey))
                        {
                            continue;
                        }
                        // M.H. 16 Nov. 2011 Fix for bug #96173 - check if dataType is number OR numeric
                        if (dataType == "number" || dataType == "numeric")
                        {
                            this.CalculateSummary(gridDataSource, "max", columnKey, dataType);
                            this.CalculateSummary(gridDataSource, "min", columnKey, dataType);
                            this.CalculateSummary(gridDataSource, "avg", columnKey, dataType);
                            this.CalculateSummary(gridDataSource, "sum", columnKey, dataType);
                        }
                        else if (dataType == "date")
                        {
                            this.CalculateSummary(gridDataSource, "max", columnKey, dataType);
                            this.CalculateSummary(gridDataSource, "min", columnKey, dataType);
                        }
                    }
                }
            }

            queryable = grid.DataSource as IQueryable;
        }
        #endregion // TransformDataSource

        #region Private methods
        // M.H. 19 Oct 2012 Fix for bug #124080
        // M.H. 18 Oct 2012 Fix for bug #124080
        /// <summary>
        /// Check whether summaries allowed for the column with the specified key 
        /// </summary>
        /// <param name="columnKey"></param>
        /// <returns></returns>
        private bool IsAllowSummariesByColumnKey(string columnKey)
        {
            bool res = true;
            ColumnSummariesSetting setting = this.GetColumnSummarySettingByKey(columnKey);
            if (setting != null && setting.AllowSummaries == false)
            {
                res = false;
            }
            return res;
        }
        /// <summary>
        /// get column summary setting by column key
        /// </summary>
        /// <param name="columnKey"></param>
        /// <returns></returns>
        private ColumnSummariesSetting GetColumnSummarySettingByKey(string columnKey)
        {
            ColumnSummariesSetting setting = null;
            if (this.ColumnSettings.Count > 0)
            {
                foreach (ColumnSummariesSetting s in this.ColumnSettings)
                {
                    if (s.ColumnKey == columnKey)
                    {
                        setting = s;
                        break;
                    }
                }
            }
            return setting;
        }
        /// <summary>
        /// calculate summary - before that check whether column summary is active
        /// </summary>
        /// <param name="gridDataSource">grid datas source</param>
        /// <param name="summaryFunction">summary function </param>
        /// <param name="columnKey">column key</param>
        /// <param name="dataType">column data Type</param>
        private void CalculateSummary(IQueryable gridDataSource, string summaryFunction, string columnKey, string dataType)
        {
            double offset;
            string strSummaryFunction = summaryFunction.ToString().ToLower();
            object summaryVal;

            if (!this._summariesVals.ContainsKey(columnKey))
            {
                this._summariesVals.Add(columnKey, new Dictionary<string, object>());
            }

            if (this._summariesVals[columnKey].ContainsKey(strSummaryFunction))
            {
                return;
            }
            // M.H. 31 Oct 2012 Fix for bug #124080
            try
            {
                summaryVal = SummaryUtils.Calculate(gridDataSource, summaryFunction, columnKey);
            }
            catch (Exception)
            {
                summaryVal = null;
            }
            // M.H. 10 Jan 2014 Fix for bug #160204: Remote Summaries display dates which differ from the ones displayed in the grid
            if (summaryVal != null && dataType == "date" &&
                    (summaryFunction == "max" || summaryFunction == "min"))
            {
                // M.H. 10 Jan 2014 Fix for bug #160204: Remote Summaries display dates which differ from the ones displayed in the grid
                if (!this._timezoneOffsetsSummaries.ContainsKey(columnKey))
                {
                    this._timezoneOffsetsSummaries.Add(columnKey, new Dictionary<string, object>());
                }
                try
                {
                    // get the offset
                    offset = (int)DateExtensions.CalculateOffsetWithDaylightSavings((DateTime)summaryVal);
                }
                catch (Exception)
                {
                    offset = 0;
                }
                this._timezoneOffsetsSummaries[columnKey].Add(summaryFunction, offset);
            }
            this._summariesVals[columnKey].Add(strSummaryFunction, summaryVal);
        }
        #endregion

        #region HandleResponse
        /// <summary>
        /// Returns summaries values
        /// </summary>
        /// <param name="result"></param>
        public override void HandleResponse(LargeJsonResult result)
        {
            WrappedGridResponse response = result.Value as WrappedGridResponse;
            response.AddMetadata("Summaries", this._summariesVals);
            // M.H. 10 Jan 2014 Fix for bug #160204: Remote Summaries display dates which differ from the ones displayed in the grid
            if (this._timezoneOffsetsSummaries.Count > 0)
            {
                response.AddMetadata("timezoneOffsetsSummaries", this._timezoneOffsetsSummaries);
            }
        }

        /// <summary>
        /// Returns summaries values
        /// </summary>
        /// <param name="response"></param>
        public override void HandleResponse(WrappedGridResponse response)
        {
            response.AddMetadata("Summaries", this._summariesVals);
            // M.H. 15 Jan 2014 Fix for bug #160204: Remote Summaries display dates which differ from the ones displayed in the grid
            if (this._timezoneOffsetsSummaries.Count > 0)
            {
                response.AddMetadata("timezoneOffsetsSummaries", this._timezoneOffsetsSummaries);
            }
        }
        #endregion
    }
    #endregion //GridSummaries
}
