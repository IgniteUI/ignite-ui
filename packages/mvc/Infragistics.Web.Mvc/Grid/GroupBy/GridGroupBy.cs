using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.Collections;
using System.Linq;
using System.Reflection;
using System.Web;

namespace Infragistics.Web.Mvc
{
    #region GridGroupBy Feature
    /// <summary>
    /// GroupBy Feature
    /// </summary>
    public class GridGroupBy : GridInheritableFeature
    {
        #region constants
        /// <summary>
        /// 
        /// </summary>
        public const string DEFAULT_KEY = "sort";
        /// <summary>
        /// ascending value 
        /// </summary>
        public const string DEFAULT_ASC_KEY = "asc";
        /// <summary>
        /// descending value 
        /// </summary>
        public const string DEFAULT_DESC_KEY = "desc";
        /// <summary>
        /// Default result response key to get group by data object
        /// </summary>
        public const string DEFAULT_RESULT_RESPONSE_KEY = "GroupBy";

        #endregion

        #region Members
        private GridModel _grid;
      //  private bool _internalInherit;
        private List<SortExpression> _expressions;
        #endregion // Members

        #region Constructor
        /// <summary>
        /// default constructor
        /// </summary>
        public GridGroupBy()
        {
            SetString("name", "GroupBy");
            SetString("resultResponseKey", GridGroupBy.DEFAULT_RESULT_RESPONSE_KEY);
            this.ColumnSettings = new List<GroupByColumnSetting>();
            this.GroupByUrlKey = GridGroupBy.DEFAULT_KEY;
            this.GroupByUrlKeyAscValue = GridGroupBy.DEFAULT_ASC_KEY;
            this.GroupByUrlKeyDescValue = GridGroupBy.DEFAULT_DESC_KEY;
        }
        #endregion

        #region Public Properties
        #region Locale
        /// <summary>
        /// a list of configurable and localized labels that are used for the predefined GroupBy localizable strings
        /// </summary>
        public Infragistics.Web.Mvc.Grid.GroupBy.GroupByLocale Locale
        {
            get { return GetValue<Infragistics.Web.Mvc.Grid.GroupBy.GroupByLocale>("locale"); }
            set { SetValue<Infragistics.Web.Mvc.Grid.GroupBy.GroupByLocale>("locale", value); }
        }
        #endregion
        #region InitialExpand
        /// <summary>
        /// initial expansion of grouped rows
        /// </summary>
        public bool? InitialExpand
        {
            get { return GetBool("initialExpand"); }
            set { SetBool("initialExpand", value); }
        }
        #endregion //InitialExpand

        #region GroupedRowTextTemplate
        /// <summary>
        /// template for the group row text
        /// </summary>
        public string GroupedRowTextTemplate
        {
            get { return GetString("groupedRowTextTemplate"); }
            set { SetString("groupedRowTextTemplate", value); }
        }
        #endregion //GroupedRowTextTemplate

        #region ResultResponseKey
        /// <summary>
        /// specifies a key to get group by data from the result response
        /// </summary>
        public string ResultResponseKey
        {
            get { return GetString("resultResponseKey"); }
            set { SetString("resultResponseKey", value); }
        }
        #endregion //ResultResponseKey

        #region GroupByAreaVisibility

        #endregion //GroupByAreaVisibility

        #region EmptyGroupByAreaContent
        /// <summary>
        /// specifies the string to show to inform the end user that they can drag a column header
        /// </summary>
        public string EmptyGroupByAreaContent
        {
            get { return GetString("emptyGroupByAreaContent"); }
            set { SetString("emptyGroupByAreaContent", value); }
        }
        #endregion //EmptyGroupByAreaContent

        #region ExpansionIndicatorVisibility
        /// <summary>
        /// specifies whether to show a +/- sign for the grouped rows
        /// </summary>
        public bool? ExpansionIndicatorVisibility
        {
            get { return GetBool("expansionIndicatorVisibility"); }
            set { SetBool("expansionIndicatorVisibility", value); }
        }
        #endregion // ExpansionIndicatorVisibility

        #region GroupByAreaVisibility
        /// <summary>
        /// specifies where the groupBy row will be rendered relative to the grid contents (data)
        /// </summary>
        public GroupAreaVisibility? GroupByAreaVisibility
        {
            get { return GetString("groupByAreaVisibility") == null ? null : (GroupAreaVisibility?)Enum.Parse(typeof(GroupAreaVisibility), GetString("groupByAreaVisibility"), true); }
            set { SetString("groupByAreaVisibility", value == null ? null : value.ToString().ToLower()); }
        }
        #endregion //GroupByAreaVisibility

        #region GroupByLabelWidth
        /// <summary>
        /// width of the group by labels when they are dropped onto the group by area
        /// by default they take the width of the columns
        /// </summary>
        public string GroupByLabelWidth
        {
            get { return GetString("groupByLabelWidth"); }
            set { SetString("groupByLabelWidth", value); }
        }
        #endregion //GroupByLabelWidth

        #region LabelDragHelperOpacity
        /// <summary>
        /// opacity of the label (column header) while it's being dragged (and before it's dropped)
        /// </summary>
        public double? LabelDragHelperOpacity
        {
            get { return GetDouble("labelDragHelperOpacity"); }
            set { SetDouble("labelDragHelperOpacity", value); }
        }
        #endregion //LabelDragHelperOpacity

        #region Indentation
        /// <summary>
        /// default indentation for the grouped rows 
        /// </summary>
        public int? Indentation
        {
            get { return GetInt("indentation"); }
            set { SetInt("indentation", value); }
        }
        #endregion //Indentation
        #region DefaultSortingDirection
        /// <summary>
        /// default sort order - asc or desc
        /// </summary>
        public string DefaultSortingDirection
        {
            get { return GetString("defaultSortingDirection"); }
            set { SetString("defaultSortingDirection", value); }
        }
        #endregion
        #region Type
        /// <summary>
        /// operation type - Local or Remote
        /// </summary>
        public OpType? Type
        {
            get { return GetString("type") == null ? null : (OpType?)Enum.Parse(typeof(OpType), GetString("type"), true); }
            set { SetString("type", value == null ? null : value.ToString().ToLower()); }
        }
		#endregion //Type (operation - remote or local)

		#region PagingMode
		/// <summary>
		/// paging mode - when there is at least one grouped columns and paging is applied specifies which records should be included in page processing.  Available options are "allRecords" and "dataRecordsOnly".
		/// </summary>
		public GroupByPagingMode? PagingMode
		{
			get
			{
				string pm = GetString("pagingMode");
				return String.IsNullOrEmpty(pm) ? null : (GroupByPagingMode?)Enum.Parse(typeof(GroupByPagingMode), pm, true);
			}
			set
			{
				string val = value != null ? value.ToString() : null;
				if (!String.IsNullOrEmpty(val))
				{
					val = Char.ToLowerInvariant(val[0]) + val.Substring(1);
				}
				SetString("pagingMode", val);
			}
		}
		#endregion

		#region Summary Settings
		/// <summary>
		/// summary settings
		/// </summary>
		public GroupBySummarySettings SummarySettings
        {
            get { return GetModel<GroupBySummarySettings>("summarySettings"); }
            set { SetModel<GroupBySummarySettings>("summarySettings", value); }
        }
        #endregion //SummarySettings

        /// <summary>
        /// list of column settings 
        /// </summary>
        public List<GroupByColumnSetting> ColumnSettings
        {
            get { return GetIEnumerable<List<GroupByColumnSetting>>("columnSettings"); }
            set { SetIEnumerable("columnSettings", value); }
        }

        /// <summary>
        /// expand tooltip
        /// </summary>
        public string ExpandTooltip
        {
            get
            {
                return GetString("expandTooltip");
            }
            set
            {
                SetString("expandTooltip", value);
            }
        }

        /// <summary>
        /// collapse tooltip
        /// </summary>
        public string CollapseTooltip
        {
            get
            {
                return GetString("collapseTooltip");
            }
            set
            {
                SetString("collapseTooltip", value);
            }
        }

        /// <summary>
        /// Remove GroupBy button tooltip
        /// </summary>
        public string RemoveButtonTooltip
        {
            get
            {
                return GetString("removeButtonTooltip");
            }
            set
            {
                SetString("removeButtonTooltip", value);
            }
        }

        /// <summary>
        /// GroupBy URL key encoded in the GET request (when grouping is configured remotely)
        /// </summary>
        public string GroupByUrlKey
        {
            get { return GetString("groupByUrlKey"); }
            set { SetString("groupByUrlKey", value); }
        }

        /// <summary>
        /// ascending value name in the URL params . ?groupby(col1)=GroupByUrlKeyAscValue
        /// </summary>
        public string GroupByUrlKeyAscValue
        {
            get { return GetString("groupByUrlKeyAscValue"); }
            set { SetString("groupByUrlKeyAscValue", value); }
        }

        /// <summary>
        /// descending value name in the url params . Example ?groupby(col1)=GroupByUrlKeyDescValue
        /// </summary>
        public string GroupByUrlKeyDescValue
        {
            get { return GetString("groupByUrlKeyDescValue"); }
            set { SetString("groupByUrlKeyDescValue", value); }
        }

		/// <summary>
		/// Name of the dialog widget to be used. It should inherit from $.ui.igGridModalDialog.
		/// </summary>
		public string DialogWidget
		{
			get { return GetString("dialogWidget"); }
			set { SetString("dialogWidget", value); }
		}

		/// <summary>
		/// 
		/// </summary>
		public override bool? Inherit
        {
            get
            {
                return GetBool("inherit");
            }
            set
            {
                SetBool("inherit", value);
            }
        }

		/// <summary>
		/// Group summaries that specify the default summaries for each column
		/// </summary>
		public GroupByGroupSummaries GroupSummaries
		{
			get
			{
				var gs = new GroupByGroupSummaries();
				if (ValidValueType<bool?>("groupSummaries"))
				{
					gs.enable = GetBool("groupSummaries");
				}
				else if (ValidValueType<List<GroupByGroupSummary>>("groupSummaries"))
				{
					gs.summaries = GetIEnumerable<List<GroupByGroupSummary>>("groupSummaries");
				}
				return gs;
			}
			set
			{
				if (value.enable == null)
				{
					SetIEnumerable<List<GroupByGroupSummary>>("groupSummaries", value.summaries);
				}
				else
				{
					SetBool("groupSummaries", value.enable);
				}
			}
		}

		/// <summary>
		/// Specifies the group summaries row postion inside each group.
		/// </summary>
		public GroupSummariesPositionMode? GroupSummariesPosition
		{
			get { return GetString("groupSummariesPosition") == null ? null :
							(GroupSummariesPositionMode?)Enum.Parse(typeof(GroupSummariesPositionMode), GetString("groupSummariesPosition"), true); }
			set { SetString("groupSummariesPosition", value == null ? null : value.ToString().ToLower()); }
		}
		#endregion // Public Properties

        #region TransformDataSource
        /// <summary>
        /// 
        /// </summary>
        /// <param name="queryString"></param>
        /// <param name="grid"></param>
        /// <param name="queryable"></param>
        public override void TransformDataSource(NameValueCollection queryString, IGridModel grid, out IQueryable queryable)
        {
            string layout = queryString["layout"];
            this._grid = grid as GridModel;
            // M.H. 9 Jan 2014 Fix for bug #158808: When using LoadOnDemand with remote GroupBy for the second child layout, the grouped rows are not properly sorted.
            // it is possible the layout(key) to be duplicated because NaveValueCollection allows duplicate keys. When there are duplicate keys then values are concatenated with ','. In such case we got the first layout value
            // we do not split layout by ',' because it is possible in some case layout to not have duplicate keys but the value to be separated with ','
            if (!string.IsNullOrEmpty(layout) && layout.Contains(','))
            {
                var items = queryString.AllKeys.SelectMany(queryString.GetValues, (k, v) => new { key = k, value = v });
                foreach (var item in items)
                {
                    if (item.key == "layout")
                    {
                        layout = item.value;
                        break;
                    }
                }
            }
            if ((layout != null && !(grid is IGridColumnLayoutModel)) || (layout == null && grid is IGridColumnLayoutModel) 
                || (layout != null && grid is IGridColumnLayoutModel && layout != ((IGridColumnLayoutModel)grid).Key))
            {
                queryable = (IQueryable)grid.DataSource;
                return;
            }
            // build column settings
            this.FillColumnSettings(queryString);
            List<SortExpression> expressions = new List<SortExpression>();
            if (queryString.Count > 0)
            {
                // check the query string for sorting expressions
                SortingExtensions.BuildExpressions(expressions, queryString, GridGroupBy.DEFAULT_KEY, grid.GetDataColumns());
            }
            else
            {
                // M.P.: Bug 215775 - GroupBy MVC Wrapper makes unnecessary data transformation when Type is OpType.Local
                if (this.Type != OpType.Local)
                {
                    foreach (GroupByColumnSetting cs in this.ColumnSettings)
                    {
                        if (cs.IsGroupBy != null && cs.IsGroupBy.Value)
                        {
                            SortExpression se = new SortExpression();
                            // check if col index is defined
                            if (cs.ColumnKey == null && cs.ColumnIndex != null && cs.ColumnIndex.Value >= 0)
                            {
                                se.Key = grid.GetDataColumns()[cs.ColumnIndex.Value].Key;
                            }
                            else
                            {
                                se.Key = cs.ColumnKey;
                            }
                            se.Mode = SortMode.Ascending;
                            expressions.Add(se);
                        }
                    }
                }
            }
            this._expressions = expressions;
            if (expressions.Count > 0)
            {
				if (((Infragistics.Web.Mvc.GridModel)(grid)).IsDataSetTableSource == true)
				{
					throw new Exception(SR.GetString("LINQ_Expressions_Not_Supported_For_DataTable_Or_DataSet"));
				}
                queryable = ((IQueryable)grid.DataSource).OrderBy(expressions);
            }
            else
            {
                queryable = (IQueryable)grid.DataSource;
            }
        }
        #endregion

        #region HandleResponse
        /// <summary>
        /// if there is paging enabled, we need to ensure that we are sending the unique values
        /// along with their count, otherwise this can result in a misleading information
        /// </summary>
        /// <param name="result"></param>
        public override void HandleResponse(LargeJsonResult result)
        {
            WrappedGridResponse response = result.Data as WrappedGridResponse;
            this.TransformInternal(response);
        }

        /// <summary>
        /// override
        /// </summary>
        /// <param name="response"></param>
        public override void HandleResponse(WrappedGridResponse response)
        {
            this.TransformInternal(response);
        }

        private void TransformInternal(WrappedGridResponse response)
        {
            if (this._grid.OriginalDataSource == null)
            {
                return;
            }

            int reccount = response.TotalRecordsCount;
            // check if we have paging / filtering enabled, basically any feature that has set a TotalRecordsCount
            if (reccount == 0)
            {
                for (int i = 0; i < this._grid.Features.Count; i++)
                {
                    if (this._grid.Features[i] is IRecordCountProvider)
                    {
                        reccount = ((IRecordCountProvider)this._grid.Features[i]).TotalRecordsCount == null ? 0 :
                            ((IRecordCountProvider)this._grid.Features[i]).TotalRecordsCount.Value;
                    }
                }
            }

            if (reccount > 0)
            {
                if (this._expressions == null)
                {
                    this._expressions = new List<SortExpression>();
                }
                if (this._expressions.Count == 0)
                {
                    foreach (GridColumn gc in this._grid.GetDataColumns())
                    {
                        SortExpression se = new SortExpression();
                        se.Key = gc.Key;
                        bool groupingAllowed = true;
                        foreach (GroupByColumnSetting cs in this.ColumnSettings)
                        {
                            if (cs.ColumnKey == se.Key && cs.AllowGrouping == false)
                            {
                                groupingAllowed = false;
                                break;
                            }
                        }
                        if (groupingAllowed)
                        {
                            this._expressions.Add(se);
                        }
                    }
                }
                // transform
                // go through the records in the current page
                IQueryable q = (IQueryable)this._grid.DataSource;
                // create a dictionary and set the Metadata property in the response
                Dictionary<string, Dictionary<string, object>> uniqueVals = new Dictionary<string, Dictionary<string, object>>();
                // we need to store all unique values, for all grouped columns
                List<object> firstLast = new List<object>();

                // take only the first and the last records
                IQueryable first = q.Take(1);
                IQueryable last = q.Skip(q.Count() - 1).Take(1);

                foreach (object o in first)
                {
                    firstLast.Add(o);
                }
                foreach (object o in last)
                {
                    firstLast.Add(o);
                }

                foreach (object o in firstLast)
                {
                    PropertyInfo[] properties = o.GetType().GetProperties();
                    foreach (SortExpression e in this._expressions)
                    {
                        string key = e.Key;
                        if (!uniqueVals.ContainsKey(key))
                        {
                            uniqueVals.Add(key, new Dictionary<string, object>());
                        }
                        // assuming the DS is already paged/filtered
                        // select all vals in the column
                        foreach (PropertyInfo prop in properties)
                        {
                            if (prop.Name == key)
                            {
                                // get prop value
                                var val = prop.GetValue(o, new object[] { });
                                // M.P.: Bug 214741 - Rutime error "Infragistics.Web.Mvc.ParseException: Syntax error." is thrown when GroupBy is enabled and web application regional settings are set to "German"
                                string valString = String.Format(System.Globalization.CultureInfo.InvariantCulture, "{0}", val);
                                if (val == null)
                                {
                                    valString = "null";
                                }
                                if (!uniqueVals[key].ContainsKey(valString))
                                {
                                    // now query the data Source in order to find the actual count
                                    int realCount = 1;
                                    FilterExpression filter = new FilterExpression();
                                    filter.Key = e.Key;
                                    filter.Condition = "equals";
                                    filter.Expr = valString;
                                    GridColumn col = null;
									foreach (GridColumn gc in this._grid.GetDataColumns())
                                    {
                                        if (gc.Key == e.Key)
                                        {
                                            col = gc;
                                            break;
                                        }
                                    }
                                    filter.Column = col;
                                    List<FilterExpression> f = new List<FilterExpression>();
                                    f.Add(filter);

                                    IQueryable tmpds = this._grid.OriginalDataSource.Where(FilteringExtensions.BuildPredicate(f, null), new object[0]);
                                    realCount = tmpds.Count();
                                    // check if we don't have summaries involved
                                    foreach (GroupByColumnSetting setting in this.ColumnSettings)
                                    {
                                       // if (setting.ColumnKey == key)
                                       // {
                                        foreach (GroupBySummary summary in setting.Summaries)
                                        {
											if (setting.ColumnKey == null && setting.ColumnIndex != null && this._grid != null && this._grid.GetDataColumns().Count > setting.ColumnIndex)
                                            {
												setting.ColumnKey = this._grid.GetDataColumns()[setting.ColumnIndex.Value].Key;
                                            }
                                            string skey = setting.ColumnKey + "_" + summary.SummaryFunction;
                                            object summaryVal = null;
	                                        string columnDataType = this._grid.GetDataColumns()
		                                        .FirstOrDefault(c => c.Key == setting.ColumnKey)?.DataType;
                                            //if (this._grid.HtmlHelper.ViewData[skey] != null)
                                            //{
                                                //
                                            //}
                                            //else
                                            //{
                                                summaryVal = SummaryUtils.Calculate(tmpds, summary.SummaryFunction, setting.ColumnKey, columnDataType);
                                            //}
                                            if (!uniqueVals.ContainsKey(skey))
                                            {
                                                uniqueVals.Add(skey, new Dictionary<string, object>());
                                            }
                                            if (!uniqueVals[skey].ContainsKey(valString))
                                            {
                                                uniqueVals[skey].Add(valString, summaryVal);
                                            }
                                        }
                                       // break;
                                        //}
                                    }
                                   // filter
                                    uniqueVals[key].Add(valString, realCount);
                                }
                                break;
                            }
                        }
                    }
                }
                response.AddMetadata(GridGroupBy.DEFAULT_RESULT_RESPONSE_KEY, uniqueVals);
                //response.Metadata = uniqueVals;
            }
        }
		#endregion //HandleResponse

		/// <summary>
		/// <see cref="ModelBase.JsonFromModelStore(IDictionary&lt;string, object&gt;)"/>
		/// </summary>
		/// <param name="store"></param>
		/// <returns></returns>
		protected override string JsonFromModelStore(IDictionary<string, object> store)
		{
			/*
			 * If PagingMode is NOT set and Type of GroupBy is remote then set PagingMode to GroupByPagingMode.DataRecordsOnly
			 * On the other hand GroupByPagingMode.AllRecords(default state) is NOT supported with remote GroupBy - an exception should be thrown
			 */
			if (this.Type == OpType.Remote)
			{
				if (this.PagingMode == GroupByPagingMode.AllRecords)
				{
					throw new Exception(SR.GetString("GridGroupBy_Not_Supported_RemotePaging_With_PagingMode_AllRecords"));
				}
				else if (this.PagingMode == null)
				{
					this.PagingMode = GroupByPagingMode.DataRecordsOnly;
				}
			}
			return base.JsonFromModelStore(store);
		}

		#region FillColumnSettings
		private void FillColumnSettings(NameValueCollection queryString)
        {
            foreach (string key in queryString.Keys)
            {
                if (key.StartsWith("gs("))
                {
                    string col = key.Substring(key.IndexOf("(")).Replace("(", "").Replace(")", "");
                    string func = queryString[key];
                    GroupByColumnSetting setting = null;
                    foreach (GroupByColumnSetting cs in this.ColumnSettings)
                    {
                        if (cs.ColumnKey == col) 
                        {
                            setting = cs;
                            break;
                        }
                    }
                    if (setting == null)
                    {
                        setting = new GroupByColumnSetting();
                        setting.ColumnKey = col;
                        this.ColumnSettings.Add(setting);
                    }
                    // we can have more than one summary per column
                    string[] funcs = func.Split(',');
                    for (int i = 0; i < funcs.Length; i++)
                    {
                        SummaryFunction sfunc = SummaryFunction.Avg;
#if CLR2
                        if (!sfunc.TryParse(funcs[i], out sfunc))
#else
                        if (!Enum.TryParse(funcs[i], out sfunc))
#endif
                        {
                            throw new Exception(SR.GetString("Summary_Function_Not_Recongized", new string[] { func } ));
                        }
                        GroupBySummary summary = new GroupBySummary();
                        summary.SummaryFunction = sfunc;
                        setting.Summaries.Add(summary);
                    }
                }
            }
        }
        #endregion // FillColumnSettings

        #region FeatureChooser
        /// <summary>
        /// Specifies the text in feature chooser
        /// </summary>
        public string FeatureChooserText
        {
            get
            {
                return GetString("featureChooserText");
            }
            set
            {
                SetString("featureChooserText", value);
            }
        }

        /// <summary>
        /// Specifies hide text in feature chooser
        /// </summary>
        public string FeatureChooserTextHide
        {
            get
            {
                return GetString("featureChooserTextHide");
            }
            set
            {
                SetString("featureChooserTextHide", value);
            }
        }
        #endregion

        #region ModalDialog
        /// <summary>
        /// Specifies whether on click in groupby dialog to be immediately grouped/ungrouped columns. When it is false then it is shown Apply button in the groupby dialog
        /// </summary>
        public bool? ModalDialogGroupByOnClick
        {
            get
            {
                return GetBool("modalDialogGroupByOnClick");
            }
            set
            {
                SetBool("modalDialogGroupByOnClick", value);
            }
        }
        
        /// <summary>
        /// specifies the text of GroupBy button in the groupby dialog
        /// </summary>
        public string ModalDialogGroupByButtonText
        {
            get
            {
                return GetString("modalDialogGroupByButtonText");
            }
            set
            {
                SetString("modalDialogGroupByButtonText", value);
            }
        }

        /// <summary>
        /// Specifies caption for each descending sorted column in groupby dialog
        /// </summary>
        public string ModalDialogCaptionButtonDesc
        {
            get
            {
                return GetString("modalDialogCaptionButtonDesc");
            }
            set
            {
                SetString("modalDialogCaptionButtonDesc", value);
            }
        }

        /// <summary>
        /// Specifies caption for each ascending sorted column in groupby dialog
        /// </summary>
        public string ModalDialogCaptionButtonAsc
        {
            get
            {
                return GetString("modalDialogCaptionButtonAsc");
            }
            set
            {
                SetString("modalDialogCaptionButtonAsc", value);
            }
        }
        
        /// <summary>
        /// Specifies caption button ungroup in groupby dialog
        /// </summary>
        public string ModalDialogCaptionButtonUngroup
        {
            get
            {
                return GetString("modalDialogCaptionButtonUngroup");
            }
            set
            {
                SetString("modalDialogCaptionButtonUngroup", value);
            }
        }

        /// <summary>
        /// Specifies caption text for groupby dialog
        /// </summary>
        public string ModalDialogCaptionText
        {
            get
            {
                return GetString("modalDialogCaptionText");
            }
            set
            {
                SetString("modalDialogCaptionText", value);
            }
        }

        /// <summary>
        /// Specifies label for layouts dropdown in groupby dialog
        /// </summary>
        public string ModalDialogDropDownLabel
        {
            get
            {
                return GetString("modalDialogDropDownLabel");
            }
            set
            {
                SetString("modalDialogDropDownLabel", value);
            }
        }

        /// <summary>
        /// Specifies name of the root layout which is shown layouts tree dialog
        /// </summary>
        public string ModalDialogRootLevelHierarchicalGrid
        {
            get
            {
                return GetString("modalDialogRootLevelHierarchicalGrid");
            }
            set
            {
                SetString("modalDialogRootLevelHierarchicalGrid", value);
            }
        }

        /// <summary>
        /// Specifies caption of layouts dropdown button in groupby dialog
        /// </summary>
        public string ModalDialogDropDownButtonCaption
        {
            get
            {
                return GetString("modalDialogDropDownButtonCaption");
            }
            set
            {
                SetString("modalDialogDropDownButtonCaption", value);
            }
        }
        
        /// <summary>
        /// Specifies label for clear all button in groupby dialog
        /// </summary>
        public string ModalDialogClearAllButtonLabel
        {
            get
            {
                return GetString("modalDialogClearAllButtonLabel");
            }
            set
            {
                SetString("modalDialogClearAllButtonLabel", value);
            }
        }

        /// <summary>
        /// Specifies time in milliseconds for animation duration to show/hide modal dialog
        /// </summary>
        public int? ModalDialogAnimationDuration
        {
            get 
            {
                return GetInt("modalDialogAnimationDuration");
            }
            set 
            {
                SetInt("modalDialogAnimationDuration", value);
            }
        }
		/// <summary>
		/// Text of link(on click shows modal dialog with columns which could be group/ungroup by) that will be shown in the GroupBy area when there are no grouped columns
		/// </summary>
		public string EmptyGroupByAreaContentSelectColumns
		{
			get
			{
				return GetString("emptyGroupByAreaContentSelectColumns");
			}
			set
			{
				SetString("emptyGroupByAreaContentSelectColumns", value);
			}
		}
        /// <summary>
        /// Specifies caption for button which opens groupby dialog
        /// </summary>
        public string EmptyGroupByAreaContentSelectColumnsCaption
        {
            get
            {
                return GetString("emptyGroupByAreaContentSelectColumnsCaption");
            }
            set
            {
                SetString("emptyGroupByAreaContentSelectColumnsCaption", value);
            }
        }

        /// <summary>
        /// Specifies width of layouts dropdown in groupby dialog
        /// </summary>
        public string ModalDialogDropDownWidth
        {
            get
            {
                return GetString("modalDialogDropDownWidth");
            }
            set
            {
                SetString("modalDialogDropDownWidth", value);
            }
        }

        /// <summary>
        /// Specifies height of layouts dropdown in groupby dialog
        /// </summary>
        public string ModalDialogDropDownAreaWidth 
        {
            get
            {
                return GetString("modalDialogDropDownAreaWidth");
            }
            set
            {
                SetString("modalDialogDropDownAreaWidth", value);
            }
        }

        /// <summary>
        /// Specifies width of groupby dialog
        /// </summary>
        public string ModalDialogWidth
        {
            get
            {
                return GetString("modalDialogWidth");
            }
            set
            {
                SetString("modalDialogWidth", value);
            }
        }

        /// <summary>
        /// Specifies height of groupby dialog
        /// </summary>
        public string ModalDialogHeight
        {
            get
            {
                return GetString("modalDialogHeight");
            }
            set
            {
                SetString("modalDialogHeight", value);
            }
        }

        /// <summary>
        /// Specifies text of button which apply changes in modal dialog
        /// </summary>
        public string ModalDialogButtonApplyText
        {
            get
            {
                return GetString("modalDialogButtonApplyText");
            }
            set
            {
                SetString("modalDialogButtonApplyText", value);
            }
        }

        /// <summary>
        /// Specifies text of button which cancel changes in modal dialog
        /// </summary>
        public string ModalDialogButtonCancelText
        {
            get
            {
                return GetString("modalDialogButtonCancelText");
            }
            set
            {
                SetString("modalDialogButtonCancelText", value);
            }
        }

		/// <summary>
		/// Format grouped column using the formatter set in igGrid.columns[i].formatter or igGrid format
		/// </summary>
		public bool? UseGridColumnFormatter
		{
			get
			{
				return GetBool("useGridColumnFormatter");
			}
			set
			{
				SetBool("useGridColumnFormatter", value);
			}
		}
        /// <summary>
        /// Controls containment behavior for the groupby dialog.
        /// </summary>
        public string GroupByDialogContainment
        {
            get { return GetString("groupByDialogContainment"); }
            set { SetString("groupByDialogContainment", value); }
        }
        /// <summary>
        /// Enables / disables groupby persistence between states
        /// </summary>
        public bool? Persist
        {
            get
            {
                return GetBool("persist");
            }
            set
            {
                SetBool("persist", value);
            }
        }
        #endregion
    }
    #endregion
}
