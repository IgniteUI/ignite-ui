#region 
using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.Linq;
using System.Web;
using System.Text;
#endregion

namespace Infragistics.Web.Mvc
{
    #region GridSorting 
    /// <summary>
    /// class defining grid sorting options
    /// </summary>
    public class GridSorting : GridInheritableFeature
    {
        #region Constants
        /// <summary>
        /// sort URL key
        /// </summary>
        public const string DEFAULT_SORT_KEY = "sort";
        /// <summary>
        /// ascending value 
        /// </summary>
        public const string DEFAULT_ASC_KEY = "asc";
        /// <summary>
        /// descending value 
        /// </summary>
        public const string DEFAULT_DESC_KEY = "desc";
        #endregion // Constants

        #region Constructor
        /// <summary>
        /// initialization with default values for GridSorting 
        /// </summary>
        public GridSorting()
        {
            //this.Type = OpType.Remote;
            //this.Mode = SortingMode.Single;
            //this.ApplySortedColumnCss = true;
            this.SortUrlKey = GridSorting.DEFAULT_SORT_KEY;
            this.SortUrlKeyAscValue = GridSorting.DEFAULT_ASC_KEY;
            this.SortUrlKeyDescValue = GridSorting.DEFAULT_DESC_KEY;

            this.ColumnSettings = new List<ColumnSortingSetting>();
            
            SetString("name", "Sorting");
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
        /// operation type - Local or Remote
        /// </summary>
        public OpType? Type 
        {
            get { return GetString("type") == null ? null : (OpType?)Enum.Parse(typeof(OpType), GetString("type"), true); }
            set { SetString("type", value == null ? null : value.ToString().ToLower()); }
        }

        /// <summary>
        /// Sorting case sensitivity
        /// </summary>
        public bool? CaseSensitive
        {
            get { return GetBool("caseSensitive"); }
            set { SetBool("caseSensitive", value); }
        }
         
        /// <summary>
        /// if true, a special ascending/descending class will be applied to every cell in the sorted column. 
        /// This can be turned off for performance reasons
        /// </summary>
        public bool? ApplySortedColumnCss 
        {
            get { return GetBool("applySortedColumnCss"); }
            set { SetBool("applySortedColumnCss", value); }
        }

        /// <summary>
        /// Sort URL key encoded in the GET request (when sorting is configured remotely)
        /// </summary>
        public string SortUrlKey 
        {
            get { return GetString("sortUrlKey"); }
            set { SetString("sortUrlKey", value); }
        }

        /// <summary>
        /// ascending value name in the URL params . ?sort(col1)=SortUrlKeyAscValue
        /// </summary>
        public string SortUrlKeyAscValue 
        {
            get { return GetString("sortUrlKeyAscValue"); }
            set { SetString("sortUrlKeyAscValue", value); }
        }

        /// <summary>
        /// descending value name in the url params . Example ?sort(col1)=SortUrlKeyDescValue
        /// </summary>
        public string SortUrlKeyDescValue 
        {
            get { return GetString("sortUrlKeyDescValue"); }
            set { SetString("sortUrlKeyDescValue", value); }
        }

        /// <summary>
        /// sorting mode - single or multiple 
        /// </summary>
        public SortingMode? Mode 
        {
            get { return GetString("mode") == null ? null : (SortingMode?)Enum.Parse(typeof(SortingMode), GetString("mode"), true); }
            set { SetString("mode", value == null ? null : value.ToString().ToLower()); }
        }

        /// <summary>
        /// the sorting direction that will be applied on an unsorted column when it's clicked for teh first time throught the UI 
        /// </summary>
        public string FirstSortDirection 
        {
            get { return GetString("firstSortDirection"); }
            set { SetString("firstSortDirection", value); }
        }
        /// <summary>
        /// custom sort function(or name of the function as a string) accepting three parameters - the data to be sorted, an array of data source field definitions, and the direction to sort with (optional). The function should return the sorted data array
        /// </summary>
        public string CustomSortFunction
        {
            get { return GetString("customSortFunction"); }
            set { SetString("customSortFunction", value); }
        }
        /// <summary>
        /// custom tooltip format for a sorted column (using jQuery templating syntax). Usage: "sorted ${direction}"
        /// </summary>
        public string SortedColumnTooltip 
        {
            get { return GetString("sortedColumnTooltip"); }
            set { SetString("sortedColumnTooltip", value); }
        }

        /// <summary>
        /// custom unsorted tooltip 
        /// </summary>
        public string UnsortedColumnTooltip 
        {
            get { return GetString("unsortedColumnTooltip"); }
            set { SetString("unsortedColumnTooltip", value); }
        }

        /// <summary>
        /// Specifies caption text for column chooser dialog
        /// </summary>
        public string ModalDialogCaptionText
        {
            get { return GetString("modalDialogCaptionText"); }
            set { SetString("modalDialogCaptionText", value); }
        }

        /// <summary>
        /// Specifies text of button which apply changes in modal dialog
        /// </summary>
        public string ModalDialogButtonApplyText
        {
            get { return GetString("modalDialogButtonApplyText"); }
            set { SetString("modalDialogButtonApplyText", value); }
        }

        /// <summary>
        /// Specifies text of button which cancel changes in modal dialog
        /// </summary>
        public string ModalDialogButtonCancelText
        {
            get { return GetString("modalDialogButtonCancelText"); }
            set { SetString("modalDialogButtonCancelText", value); }
        }
        /// <summary>
        /// Controls containment behavior of multiple sorting dialog.
        /// </summary>
        public string SortingDialogContainment
        {
            get { return GetString("sortingDialogContainment"); }
            set { SetString("sortingDialogContainment", value); }
        }
        /// <summary>
        /// list of column settings 
        /// </summary>
        public List<ColumnSortingSetting> ColumnSettings 
        {
            get { return GetIEnumerable<List<ColumnSortingSetting>>("columnSettings"); }
            set { SetIEnumerable("columnSettings", value); }
        }

        /// <summary>
        /// Specifies whether sorting to be applied immediately when click sort/unsort columns in multiple sorting dialog. When it is false Apply button shows and sorting is applied when the button is clicked
        /// </summary>
        public bool? ModalDialogSortOnClick
        {
            get { return GetBool("modalDialogSortOnClick"); }
            set { SetBool("modalDialogSortOnClick", value); }
        }

        /// <summary>
        /// Specifies sortby button text for each unsorted column in multiple sorting dialog
        /// </summary>
        public string ModalDialogSortByButtonText
        {
            get { return GetString("modalDialogSortByButtonText"); }
            set { SetString("modalDialogSortByButtonText", value); }
        }

        /// <summary>
        /// Specifies sortby button label for each unsorted column in multiple sorting dialog
        /// </summary>
        public string ModalDialogResetButtonLabel
        {
            get { return GetString("modalDialogResetButtonLabel"); }
            set { SetString("modalDialogResetButtonLabel", value); }
        }

        /// <summary>
        /// Specifies caption for each descending sorted column in multiple sorting dialog
        /// </summary>
        public string ModalDialogCaptionButtonDesc
        {
            get { return GetString("modalDialogCaptionButtonDesc"); }
            set { SetString("modalDialogCaptionButtonDesc", value); }
        }

        /// <summary>
        /// Specifies text in feature chooser
        /// </summary>
        public string FeatureChooserText
        {
            get { return GetString("featureChooserText"); }
            set { SetString("featureChooserText", value); }
        }

        /// <summary>
        /// Specifies caption for each ascending sorted column in multiple sorting dialog
        /// </summary>
        public string ModalDialogCaptionButtonAsc
        {
            get { return GetString("modalDialogCaptionButtonAsc"); }
            set { SetString("modalDialogCaptionButtonAsc", value); }
        }

        /// <summary>
        /// Specifies caption for unsort button in multiple sorting dialog
        /// </summary>
        public string ModalDialogCaptionButtonUnsort
        {
            get { return GetString("modalDialogCaptionButtonUnsort"); }
            set { SetString("modalDialogCaptionButtonUnsort", value); }
        }

        /// <summary>
        /// Specifies width of multiple sorting dialog
        /// </summary>
        public string ModalDialogWidth
        {
            get { return GetString("modalDialogWidth"); }
            set { SetString("modalDialogWidth", value); }
        }

        /// <summary>
        /// Specifies height of multiple sorting dialog
        /// </summary>
        public string ModalDialogHeight
        {
            get { return GetString("modalDialogHeight"); }
            set { SetString("modalDialogHeight", value); }
        }

        /// <summary>
        /// Specifies time of milliseconds for animation duration to show/hide modal dialog
        /// </summary>
        public int? ModalDialogAnimationDuration
        {
            get { return GetInt("modalDialogAnimationDuration"); }
            set { SetInt("modalDialogAnimationDuration", value); }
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
		/// Enables / disables sorting persistence between states
		/// </summary>
		public bool? Persist
        {
            get { return GetBool("persist"); }
            set { SetBool("persist", value); }
        }
        #endregion // Public Properties

        /*
        #region Render Options
        /// <summary>
        /// render sorting json options (initialization code for igGridSorting) 
        /// </summary>
        /// <param name="builder"></param>
        public override void RenderOptions(StringBuilder builder)
        {
            builder.Append("type: " + (this.Type == OpType.Local ? "'local'" : "'remote'") + ",");
            builder.Append("applySortedColumnCss: " + this.ApplySortedColumnCss.ToString().ToLower() + ",");

            if (!string.IsNullOrEmpty(this.SortUrlKey))
            {
                builder.Append("sortUrlKey: '" + this.SortUrlKey + "',");
            }

            if (!string.IsNullOrEmpty(this.SortUrlKeyAscValue))
            {
                builder.Append("sortUrlKeyAscValue: '" + this.SortUrlKeyAscValue + "',");
            }

            if (!string.IsNullOrEmpty(this.SortUrlKeyDescValue))
            {
                builder.Append("sortUrlKeyDescValue: '" + this.SortUrlKeyDescValue + "',");
            }
            builder.Append("mode: " + (this.Mode == SortingMode.Single ? "'single'" : "'multi'"));

            if (!string.IsNullOrEmpty(this.FirstSortDirection))
            {
                builder.Append(", firstSortDirection: '" + this.FirstSortDirection + "'");
            }

            if (!string.IsNullOrEmpty(this.SortedColumnTooltip))
            {
                builder.Append(", sortedColumnTooltip: '" + this.SortedColumnTooltip + "'");
            }

            if (!string.IsNullOrEmpty(this.UnsortedColumnTooltip))
            {
                builder.Append(", unsortedColumnTooltip: '" + this.UnsortedColumnTooltip + "',");
            }

            if (this.ColumnSettings.Count > 0)
            {
                //builder.Append(",");
                builder.Append(", columnSettings: [");
                int count = 0;
                foreach (ColumnSortingSetting colSetting in this.ColumnSettings)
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

                    if (!string.IsNullOrEmpty(colSetting.CurrentSortDirection))
                    {
                        builder.Append("currentSortDirection: '" + colSetting.CurrentSortDirection + "',");
                    }

                    if (!string.IsNullOrEmpty(colSetting.FirstSortDirection))
                    {
                        builder.Append("firstSortDirection: '" + colSetting.FirstSortDirection + "',");
                    }

                    builder.Append("allowSorting: " + colSetting.AllowSorting.ToString().ToLower());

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
        #endregion // RenderOptions
        */

        #region TransformDataSource
        /// <summary>
        /// apply a LINQ OrderBy clause
        /// </summary>
        /// <param name="queryString"></param>
        /// <param name="grid"></param>
        /// <param name="queryable"></param>
        public override void TransformDataSource(NameValueCollection queryString, IGridModel grid, out IQueryable queryable)
        {
            List<SortExpression> expressions = new List<SortExpression>();
            List<SortExpression> initialExpressions = new List<SortExpression>();
            string layout = queryString["layout"];
			// L.A. 22 February 2013 - Fixing bug #133004 
			// When remote GroupBy and remote Sorting are enabled in HGrid grouping a column from child layout does not work.
            // M.H. 5 Mar 2013 Fix for bug #133004 - if there isn't path this means it is groupby(not sorting)
            if ((layout != null && !(grid is IGridColumnLayoutModel) && queryString["path"] == null) || (layout == null && grid is IGridColumnLayoutModel) 
                || (layout != null && grid is IGridColumnLayoutModel && layout != ((IGridColumnLayoutModel)grid).Key))
            {
                queryable = (IQueryable)grid.DataSource;
                return;
            }
            // check the query string for sorting expressions
            SortingExtensions.BuildExpressions(expressions, queryString, this.SortUrlKey);
            if (layout == null && this.Type == OpType.Remote)
            {
                this.BuildInitialExpressions(initialExpressions);
            }

			if ((expressions.Count > 0 || initialExpressions.Count > 0) && ((Infragistics.Web.Mvc.GridModel)(grid)).IsDataSetTableSource == true)
			{
				throw new Exception(SR.GetString("LINQ_Expressions_Not_Supported_For_DataTable_Or_DataSet"));
			}
            if (expressions.Count > 0) 
            {
                queryable = ((IQueryable)grid.DataSource).OrderBy(expressions);
            // we need to check if CurrentSortDirection is set on any of the columns and if Sorting is remote
            // so that we ensure that sorting works on the server-side as well. Otherwise if sorting is local
            // and currentsort direction is set, then it is applied on the client
            // A.T. 23 Nov. Fix for bug #90885 - The CurrentSortDirection column setting is not applied to the root grid, but can be applied to a child layout (sorting for each grid is defined separately)
            }
            else if (initialExpressions.Count > 0)
            {
                queryable = ((IQueryable)grid.DataSource).OrderBy(initialExpressions);
            } else
            {
                queryable = (IQueryable)grid.DataSource;
            }
        }

		/// <summary>
		/// Builds the initial sort expressions defined in the column sorting settings
		/// </summary>
		/// <param name="expressions"></param>
        protected void BuildInitialExpressions(List<SortExpression> expressions)
        {
            foreach (ColumnSortingSetting cs in (this.ColumnSettings as List<ColumnSortingSetting>))
            {
                if (cs.CurrentSortDirection != null)
                {
                    SortExpression e = new SortExpression();
                    e.Key = cs.ColumnKey;
                    e.Logic = "AND";
                    e.Mode = cs.CurrentSortDirection.StartsWith("asc") ? SortMode.Ascending : SortMode.Descending;
                    expressions.Add(e);
                }
            }
        }
        #endregion // TransformDataSource
    }
    #endregion //GridSorting
}
