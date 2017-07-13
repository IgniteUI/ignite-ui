#region usings
using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.Linq;
using System.Text.RegularExpressions;
using System.Text;
using System.Web;
using System.Globalization;
using System.IO;
using Microsoft.CSharp;
using System.CodeDom;
#endregion usings

namespace Infragistics.Web.Mvc
{
    #region GridFiltering
    /// <summary>
    /// Describes the grid filtering feature 
    /// </summary>
    public class GridFiltering : GridInheritableFeature
    {
        #region Constants
        /// <summary>
        /// Default dropdown animation duration for filter row dropdowns 
        /// </summary>
        public const int DEFAULT_DROPDOWN_ANIMATION_DURATION = 500;
        /// <summary>
        /// default filtering timeout when the end user types into the filter editors
        /// </summary>
        public const int DEFAULT_FILTER_TIMEOUT = 500;
        /// <summary>
        /// default URL Filter key to encode in the GET request
        /// </summary>
        public const string DEFAULT_FILTER_KEY = "filter";
        /// <summary>
        /// filter logic url key (AND or OR logic) 
        /// </summary>
        public const string DEFAULT_FILTERLOGIC_KEY = "filterLogic";
        #endregion

        #region Constructor
        /// <summary>
        /// filtering constructor 
        /// </summary>
        public GridFiltering()
        {
            this.ColumnSettings = new List<ColumnFilteringSetting>();
           // this.Type = OpType.Remote;
           // this.CaseSensitive = false;
           // this.FilterDelay = GridFiltering.DEFAULT_FILTER_TIMEOUT;
           // this.FilterDropDownAnimations = AnimationType.Linear;
           // this.FilterDropDownAnimationDuration = GridFiltering.DEFAULT_DROPDOWN_ANIMATION_DURATION;
           // this.RenderFilterButton = true;
            this.FilterExprUrlKey = GridFiltering.DEFAULT_FILTER_KEY;
            this.FilterLogicUrlKey = GridFiltering.DEFAULT_FILTERLOGIC_KEY;
           // this.Mode = FilterMode.Simple;

            SetString("name", "Filtering");

        }
        #endregion

        #region Public Properties
        /// <summary>
        /// a list of column settings that define custom filtering options per column 
        /// </summary>
        public List<ColumnFilteringSetting> ColumnSettings 
        {
            get { return GetIEnumerable<List<ColumnFilteringSetting>>("columnSettings"); }
            set { SetIEnumerable("columnSettings", value); }
        }
        /// <summary>
        /// A list of configurable and localized labels that are used for the predefined filtering conditions in the filter dropdowns.
        /// </summary>
        public Infragistics.Web.Mvc.Grid.Filtering.ColumnFilteringLabels Labels
        {
            get { return GetValue<Infragistics.Web.Mvc.Grid.Filtering.ColumnFilteringLabels>("labels"); }
            set { SetValue<Infragistics.Web.Mvc.Grid.Filtering.ColumnFilteringLabels>("labels", value); }
        }

        /// <summary>
        /// url key for the filter feature to encode in the request
        /// </summary>
        public string FilterExprUrlKey 
        {
            get { return GetString("filterExprUrlKey"); }
            set { SetString("filterExprUrlKey", value); }
        }

        /// <summary>
        /// url key for the filtering logic (AND or OR) - matching ALL ,or ANY of the expressions, respectively
        /// </summary>
        public string FilterLogicUrlKey 
        {
            get { return GetString("filterLogicUrlKey"); }
            set { SetString("filterLogicUrlKey", value); }
        }

        /// <summary>
        /// enables/disables case sensitivity. Default is true
        /// </summary>
        public bool? CaseSensitive 
        {
            get { return GetBool("caseSensitive"); }
            set { SetBool("caseSensitive", value); }
        }

        /// <summary>
        /// animation settings
        /// </summary>
        public AnimationType? FilterDropDownAnimations 
        {
            get { return GetString("filterDropDownAnimations") == null ? null : (AnimationType?)Enum.Parse(typeof(AnimationType), GetString("filterDropDownAnimations"), true); }
            set { SetString("filterDropDownAnimations", value == null ? null : value.ToString().ToLower()); }
        }

        /// <summary>
        /// duration in milliseconds
        /// </summary>
        public int? FilterDropDownAnimationDuration 
        {
            get { return GetInt("filterDropDownAnimationDuration"); }
            set { SetInt("filterDropDownAnimationDuration", value); }
        }

        /// <summary>
        /// width
        /// </summary>
        public string FilterDropDownWidth 
        {
            get { return GetString("filterDropDownWidth"); }
            set { SetString("filterDropDownWidth", value); }
        }

        /// <summary>
        /// height
        /// </summary>
        public string FilterDropDownHeight 
        {
            get { return GetString("filterDropDownHeight"); }
            set { SetString("filterDropDownHeight", value); }
        }

        /// <summary>
        /// if enabled, there will be icons rendered in front of every list item in the filter dropdown 
        /// </summary>
        public bool? FilterDropDownItemIcons 
        {
            get { return GetBool("filterDropDownItemIcons"); }
            set { SetBool("filterDropDownItemIcons", value); }
        }

        /// <summary>
        /// operation type specifically for filtering
        /// </summary>
        public OpType? Type 
        {
            get { return GetString("type") == null ? null : (OpType?)Enum.Parse(typeof(OpType), GetString("type"), true); }
            set { SetString("type", value == null ? null : value.ToString().ToLower()); }
        }

        /// <summary>
        /// timeout in milliseconds
        /// </summary>
        public int? FilterDelay 
        {
            get { return GetInt("filterDelay"); }
            set { SetInt("filterDelay", value); }
        }

        /// <summary>
        /// Filtering mode - single or multiple 
        /// </summary>
        public FilterMode? Mode 
        {
            get { return GetString("mode") == null ? null : (FilterMode?)Enum.Parse(typeof(FilterMode), GetString("mode"), true); }
            set { SetString("mode", value == null ? null : value.ToString().ToLower()); }
        }

        /// <summary>
        /// used for Advanced Filtering - this is the dialog that appears when a custom filter is configured
        /// </summary>
        public string FilterDialogWidth 
        {
            get { return GetString("filterDialogWidth"); }
            set { SetString("filterDialogWidth", value); }
        }
        /// <summary>
        /// used for Advanced Filtering - Controls containment behavior
        /// </summary>
        public string FilterDialogContainment
        {
            get { return GetString("filterDialogContainment"); }
            set { SetString("filterDialogContainment", value); }
        }
        /// <summary>
        /// used for Advanced Filtering - this is the dialog that appears when a custom filter is configured
        /// </summary>
        public string FilterDialogHeight 
        {
            get { return GetString("filterDialogHeight"); }
            set { SetString("filterDialogHeight", value); }
        }
        /// <summary>
        /// used for Advanced Filtering - this is the dialog that appears when a custom filter is configured
        /// </summary>
        public string FilterDialogMaxFilterCount 
        {
            get { return GetString("filterDialogMaxFilterCount"); }
            set { SetString("filterDialogMaxFilterCount", value); }
        }
        /// <summary>
        /// enables disables filter dropdowns 
        /// </summary>
        public bool? RenderFilterButton 
        {
            get { return GetBool("renderFilterButton"); }
            set { SetBool("renderFilterButton", value); }
        }
        /// <summary>
        /// the filter dropdown button can be placed either on the left or on the right of the filter edit box
        /// </summary>
        public Location? FilterButtonLocation 
        {
            get { return GetString("filterButtonLocation") == null ? null : (Location?)Enum.Parse(typeof(Location), GetString("filterButtonLocation"), true); }
            set { SetString("filterButtonLocation", value == null ? null : value.ToString().ToLower()); }
        }
        /// <summary>
        /// tooltip template for the filter cell - saying which filter is currently applied 
        /// </summary>
        public string TooltipTemplate 
        {
            get { return GetString("tooltipTemplate"); }
            set { SetString("tooltipTemplate", value); }
        }

        /// <summary>
        /// shows or hides empty/notEmpty conditions in the filter dropdowns / advanced dialog dropdowns 
        /// </summary>
        public bool? ShowEmptyConditions
        {
            get { return GetBool("showEmptyConditions"); }
            set { SetBool("showEmptyConditions", value); }
        }
        /// <summary>
        /// shows or hides null/notNull conditions in the filter dropdowns / advanced dialog dropdowns 
        /// </summary>
        public bool? ShowNullConditions
        {
            get { return GetBool("showNullConditions"); }
            set { SetBool("showNullConditions", value); }
        }
        /// <summary>
        /// Feature chooser text when filter is shown and filter mode is simple
        /// </summary>
        public string FeatureChooserText
        {
            get { return GetString("featureChooserText"); }
            set { SetString("featureChooserText", value); }
        }
        /// <summary>
        /// Feature chooser text when filter is hidden and filter mode is simple
        /// </summary>
        public string FeatureChooserTextHide
        {
            get { return GetString("featureChooserTextHide"); }
            set { SetString("featureChooserTextHide", value); }
        }
        /// <summary>
        /// Feature chooser text when filter mode is advanced
        /// </summary>
        public string FeatureChooserTextAdvancedFilter
        {
            get { return GetString("featureChooserTextAdvancedFilter"); }
            set { SetString("featureChooserTextAdvancedFilter", value); }
        }
        /// <summary>
        /// used for Advanced Filtering - this is the dialog that appears when a custom filter is configured
        /// </summary>
        public string FilterDialogColumnDropDownDefaultWidth
        {
            get { return GetString("filterDialogColumnDropDownDefaultWidth"); }
            set { SetString("filterDialogColumnDropDownDefaultWidth", value); }
        }
        /// <summary>
        /// used for Advanced Filtering - this is the dialog that appears when a custom filter is configured
        /// </summary>
        public string FilterDialogFilterDropDownDefaultWidth
        {
            get { return GetString("filterDialogFilterDropDownDefaultWidth"); }
            set { SetString("filterDialogFilterDropDownDefaultWidth", value); }
        }
        /// <summary>
        /// used for Advanced Filtering - this is the dialog that appears when a custom filter is configured
        /// </summary>
        public string FilterDialogExprInputDefaultWidth
        {
            get { return GetString("filterDialogExprInputDefaultWidth"); }
            set { SetString("filterDialogExprInputDefaultWidth", value); }
        }
        /// <summary>
        /// defines whether to show/hide editors in advanced mode
        /// </summary>
        public bool? AdvancedModeEditorsVisible
        {
            get { return GetBool("advancedModeEditorsVisible"); }
            set { SetBool("advancedModeEditorsVisible", value); }
        }
        /// <summary>
        /// location of the advanced filtering button when advancedModeEditorsVisible is false (i.e. when the button is rendered in the header) 
        /// </summary>
        public string AdvancedModeHeaderButtonLocation
        {
            get { return GetString("advancedModeHeaderButtonLocation"); }
            set { SetString("advancedModeHeaderButtonLocation", value); }
        }
        /// <summary>
        /// add button width - in the advanced filter dialog 
        /// </summary>
        public string FilterDialogAddButtonWidth
        {
            get { return GetString("filterDialogAddButtonWidth"); }
            set { SetString("filterDialogAddButtonWidth", value); }
        }
        /// <summary>
        /// Custom template for options in dropdown in add condition area in the filter dialog
        /// </summary>
        public string FilterDialogAddConditionDropDownTemplate
        {
            get { return GetString("filterDialogAddConditionDropDownTemplate"); }
            set { SetString("filterDialogAddConditionDropDownTemplate", value); }
        }
        /// <summary>
        /// Custom template for add condition area in the filter dialog
        /// </summary>
        public string FilterDialogAddConditionTemplate
        {
            get { return GetString("filterDialogAddConditionTemplate"); }
            set { SetString("filterDialogAddConditionTemplate", value); }
        }
        /// <summary>
        /// Custom template for options in condition list in filter dialog
        /// </summary>
        public string FilterDialogFilterConditionTemplate
        {
            get { return GetString("filterDialogFilterConditionTemplate"); }
            set { SetString("filterDialogFilterConditionTemplate", value); }
        }
        /// <summary>
        /// Custom template for filter dialog
        /// </summary>
        public string FilterDialogFilterTemplate
        {
            get { return GetString("filterDialogFilterTemplate"); }
            set { SetString("filterDialogFilterTemplate", value); }
        }
        /// <summary>
        /// Width of the Ok and Cancel buttons in the advanced filtering dialogs 
        /// </summary>
        public string FilterDialogOkCancelButtonWidth
        {
            get { return GetString("filterDialogOkCancelButtonWidth"); }
            set { SetString("filterDialogOkCancelButtonWidth", value); }
        }
        /// <summary>
        /// Enable/disable footer visibility with summary info about the filter.
        /// </summary>
        public bool? FilterSummaryAlwaysVisible
        {
            
            get { return GetBool("filterSummaryAlwaysVisible"); }
            set { SetBool("filterSummaryAlwaysVisible", value); }
        }
        /// <summary>
        /// Summary template that will appear in the bottom left corner of the footer. Has the format '${matches} matching records'
        /// </summary>
        public string FilterSummaryTemplate
        {
            get { return GetString("filterSummaryTemplate"); }
            set { SetString("filterSummaryTemplate", value); }
        }
        /// <summary>
        /// Render in feature chooser. Feature chooser is dialog which lists all the enabled features (like Sorting, Filtering, Hiding etc.) of igGrid.
        /// </summary>
        public bool? RenderFC
        {
            get { return GetBool("renderFC"); }
            set { SetBool("renderFC", value); }
        }
        /// <summary>
        /// Enables / disables filtering persistence between states
        /// </summary>
        public bool? Persist
        {
            get { return GetBool("persist"); }
            set { SetBool("persist", value); }
        }
		/// <summary>
		/// Name of the dialog widget to be used. It should inherit from $.ui.igGridModalDialog.
		/// </summary>
		public string DialogWidget
		{
			get { return GetString("dialogWidget"); }
			set { SetString("dialogWidget", value); }
		}
        #endregion

        /*
        #region Render Options
        /// <summary>
        /// implementation of JSON options rendering for filtering
        /// </summary>
        /// <param name="builder"></param>
        public override void RenderOptions(StringBuilder builder)
        {
            builder.Append("type: " + (this.Type == OpType.Local ? "'local'" : "'remote'") + ",");
            builder.Append("caseSensitive: " + this.CaseSensitive.ToString().ToLower() + ",");
            builder.Append("filterDropDownAnimations: " + (this.FilterDropDownAnimations == AnimationType.Linear ? "'linear'" : "'none'") + ",");
            builder.Append("filterDropDownAnimationDuration: " + this.FilterDropDownAnimationDuration + ",");

            if (!string.IsNullOrEmpty(this.FilterExprUrlKey))
            {
                builder.Append("filterExprUrlKey: '" + this.FilterExprUrlKey + "',");
            }

            if (!string.IsNullOrEmpty(this.FilterLogicUrlKey))
            {
                builder.Append("filterLogicUrlKey: '" + this.FilterLogicUrlKey + "',");
            }

            if (!string.IsNullOrEmpty(this.FilterDropDownHeight))
            {
                builder.Append("filterDropDownHeight: '" + this.FilterDropDownHeight + "',");
            }

            if (!string.IsNullOrEmpty(this.FilterDropDownWidth))
            {
                builder.Append("filterDropDownWidth: '" + this.FilterDropDownWidth + "',");
            }

            builder.Append("filterDropDownItemIcons: " + this.FilterDropDownItemIcons.ToString().ToLower() + ",");
            builder.Append("filterDelay: " + this.FilterDelay + ",");
            builder.Append("mode: " + (this.Mode ==  FilterMode.Advanced ? "'advanced'" : "'simple'") + ",");

            if (!string.IsNullOrEmpty(this.FilterDialogHeight))
            {
                builder.Append("filterDialogHeight: '" + this.FilterDialogHeight + "',");
            }

            if (!string.IsNullOrEmpty(this.FilterDialogWidth))
            {
                builder.Append("filterDialogWidth: '" + this.FilterDialogWidth + "',");
            }

            builder.Append("renderFilterButton: " + this.RenderFilterButton.ToString().ToLower() + ",");
            builder.Append("filterButtonLocation: " + (this.FilterButtonLocation == Location.Left ? "'left'" : "'right'") + ",");

            if (!string.IsNullOrEmpty(this.TooltipTemplate))
            {
                builder.Append("tooltipTemplate: '" + this.TooltipTemplate + "',");
            }

            // column settings
            if (this.ColumnSettings.Count > 0)
            {
                //builder.Append(",");
                builder.Append("columnSettings: [");
                int count = 0;
                foreach (ColumnFilteringSetting colSetting in this.ColumnSettings)
                {
                    builder.Append("{");

                    if (!string.IsNullOrEmpty(colSetting.ColumnKey))
                    {
                        builder.Append("columnKey: '" + colSetting.ColumnKey + "',");
                    }

                    if (colSetting.ColumnIndex != -1)
                    {
                        builder.Append("columnIndex: '" + colSetting.ColumnIndex + "',");
                    }

                    if (!string.IsNullOrEmpty(colSetting.FilterCondition))
                    {
                        builder.Append("condition: '" + colSetting.FilterCondition + "',");
                    }

                    builder.Append("type: '" + colSetting.FilterType.ToString().ToLower() + "',");

                    builder.Append("allowFiltering: " + colSetting.AllowFiltering.ToString().ToLower());

                    builder.Append("}");
                    count++;
                    if (count != this.ColumnSettings.Count)
                    {
                        builder.Append(",");
                    }
                }
                builder.Append("]");
            }
        }
        #endregion // Render Options
        */

        #region TransformDataSource
        /// <summary>
        /// Implementation for filtering on the data source level. When transformDataSource is called, the filtering feature
        /// analyzes the query string and then applies a LINQ Where clause on the IQueryable data source, also translating 
        /// filtering expression objects to a LINQ where predicate
        /// </summary>
        /// <param name="queryString"></param>
        /// <param name="grid"></param>
        /// <param name="queryable"></param>
        public override void TransformDataSource(NameValueCollection queryString, IGridModel grid, out IQueryable queryable)
        {
            string layout = queryString["layout"];
            if ((layout == null && grid is IGridColumnLayoutModel)
                || (layout != null && grid is IGridColumnLayoutModel && layout != ((IGridColumnLayoutModel)grid).Key))
            {
                queryable = (IQueryable)grid.DataSource;
                return;
            }
            // M.H. 20 Jun 2013 Fix for bug #144519: Microsoft Jscript runtime error is thrown when filter is applied and binding points to empty remote data.
            if (((IQueryable)grid.DataSource).Count() == 0) {
                queryable = (IQueryable)grid.DataSource;
                return;
            }
          
			List<FilterExpression> expressions = this.GetExpressions(queryString, grid);
            if (expressions.Count == 0)
            {
                if (layout == null && this.Type == OpType.Remote)
                {
                    this.BuildInitialExpressions(expressions, grid);
                }
            }
            if (expressions.Count > 0) {
               // queryable = ((IQueryable)grid.DataSource).Where(expressions);
                string predicate = FilteringExtensions.BuildPredicate(expressions, this.CaseSensitive);
                if (string.IsNullOrEmpty(predicate))
                {
                    queryable = ((IQueryable)grid.DataSource);
                }
                else
                {
					if (((Infragistics.Web.Mvc.GridModel)(grid)).IsDataSetTableSource == true)
					{
						throw new Exception(SR.GetString("LINQ_Expressions_Not_Supported_For_DataTable_Or_DataSet"));
					}
					queryable = ((IQueryable)grid.DataSource).Where(FilteringExtensions.BuildPredicate(expressions, this.CaseSensitive), new object[0]);
                }
            }
            else
            {
                queryable = (IQueryable)grid.DataSource;
            }
        }

		internal List<FilterExpression> GetExpressions(NameValueCollection queryString, IGridModel grid)
		{
			List<FilterExpression> expressions = new List<FilterExpression>();
			// check the query string for sorting expressions
			foreach (string key in queryString.Keys)
			{
				if (!string.IsNullOrEmpty(key) && key.StartsWith(this.FilterExprUrlKey + "("))
				{
					string columnKey = key.Substring(key.IndexOf("(")).Replace("(", "").Replace(")", "");
					string logic = "AND";

					if (queryString[this.FilterLogicUrlKey] != null && (queryString[this.FilterLogicUrlKey].ToLower() == "and" || queryString[this.FilterLogicUrlKey].ToLower() == "or"))
					{
						logic = queryString[this.FilterLogicUrlKey];
					}

					GridColumn col = null;

					// set column
					//if (!grid.ColumnKeys.Contains(e.Key))
					//{
					//    throw new Exception(SR.GetString("Grid_NoColumnNamed") + " " + e.Key);
					//}
					foreach (GridColumn c in grid.GetDataColumns())
					{
						if (c.Key == columnKey)
						{
							col = c;
							break;
						}
					}
					if (col == null)
					{
						throw new Exception(SR.GetString("Grid_NoColumnNamed") + " " + columnKey);
					}
					if (col.IsUnbound)
					{
						continue;
					}
					// string[] filters = queryString[key].Split(',');
					Regex filtersRegex = new Regex(@"[a-z]+\(.*?\)", RegexOptions.IgnoreCase);
					MatchCollection m = filtersRegex.Matches(queryString[key]);
					// filtersRegex.Split(queryString[key]
					string[] filters = new string[m.Count];
					int i = 0;
					foreach (Match capture in m)
					{
						filters[i] = capture.Value;
						i++;
					}

					// Handle multiple filters for the same column 
					for (i = 0; i < filters.Length; i++)
					{
						FilterExpression e = new FilterExpression();
						e.Logic = logic;
						e.Key = columnKey;
						e.Column = col;
						e.Condition = filters[i].Substring(0, filters[i].IndexOf("("));
						if ((filters[i].StartsWith("contains()") || filters[i].StartsWith("equals()") || filters[i].StartsWith("startsWith()")
								|| filters[i].StartsWith("endsWith()") || filters[i].StartsWith("doesNotContain()") || filters[i].StartsWith("doesNotEqual()")
							)
							&& (e.Condition != "null" && e.Condition != "notNull" && e.Condition != "empty" && e.Condition != "notEmpty")
							&& (e.Condition != "today" && e.Condition != "yesterday" && e.Condition != "thisMonth" && e.Condition != "nextMonth"
							&& e.Condition != "lastMonth" && e.Condition != "thisYear" && e.Condition != "nextYear" && e.Condition != "lastYear")
							)
						{
							continue;
						}
						else
						{
							string tmp = filters[i].Substring(filters[i].IndexOf("("));
							//  e.Expr = filters[i].Substring(filters[i].IndexOf("(")).Replace("(", "").Replace(")", "");
							e.Expr = StringExtensions.ReplaceFirst(tmp, "(", "");
							e.Expr = StringExtensions.ReplaceLast(e.Expr, ")", "");
						}
						expressions.Add(e);
					}
				}
			}

			return expressions;
		}

		/// <summary>
		/// Builds the initial filtering expressions defined in the column filtering settings
		/// </summary>
		/// <param name="expressions"></param>
		/// <param name="grid"></param>
        protected void BuildInitialExpressions(List<FilterExpression> expressions, IGridModel grid) 
        {
            string columnKey;
            List<GridColumn> gridDataColumns = grid.GetDataColumns();

            foreach (ColumnFilteringSetting cs in (this.ColumnSettings as List<ColumnFilteringSetting>))
            {
                if (cs.DefaultExpressions != null)
                {
                    columnKey = cs.ColumnKey;
                    if (string.IsNullOrEmpty(columnKey)) {
                        continue;
                    }
                    GridColumn col = null;
                    foreach (GridColumn c in gridDataColumns)
                    {
                        if (c.Key == columnKey)
                        {
                            col = c;
                            break;
                        }
                    }
                    if (col == null)
                    {
                        throw new Exception(SR.GetString("Grid_NoColumnNamed") + " " + columnKey);
                    }
                    if (col.IsUnbound)
                    {
                        continue;
                    }
                    foreach (var defaultExpression in cs.DefaultExpressions)
                    {
                        FilterExpression e = new FilterExpression();
                        e.Key = columnKey;
                        e.Logic = defaultExpression.Logic;
                        if (!string.IsNullOrEmpty(e.Logic))
                        {
                            e.Logic = "AND";
                        }
                        e.Column = col;
                        e.Expr = defaultExpression.Expression;
                        e.Condition = defaultExpression.Condition;
                        expressions.Add(e);
                    }
                }
            }
        }
       
        #endregion // TransformDataSource

        
    }
    #endregion //GridFiltering
}