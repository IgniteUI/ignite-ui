#region
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.Linq;

using System.Text;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Infragistics.Web.Mvc.Grid;

#endregion

namespace Infragistics.Web.Mvc
{
    #region GridColumnFixing
    /// <summary>
    /// class defining grid column fixing options
    /// </summary>
    public class GridColumnFixing : GridInheritableFeature, IColumnsConfigurableFeature
    {
        #region Constructor
        /// <summary>
        /// initialization with default values for GridColumnFixing 
        /// </summary>
        public GridColumnFixing()
        {
            this.ColumnSettings = new List<ColumnFixingSetting>();

            SetString("name", "ColumnFixing");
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
        /// Specifies altering text on column fixing header icon when column is not fixed
        /// </summary>
        public string HeaderFixButtonText
        {
            get { return GetString("headerFixButtonText"); }
            set { SetString("headerFixButtonText", value); }
        }
        /// <summary>
        /// Specifies altering text on column fixing header icon when column is fixed
        /// </summary>
        public string HeaderUnfixButtonText
        {
            get { return GetString("headerUnfixButtonText"); }
            set { SetString("headerUnfixButtonText", value); }
        }
        /// <summary>
        /// option to show column fixing buttons in header cells
        /// </summary>
        public bool? ShowFixButtons
        {
            get { return GetBool("showFixButtons"); }
            set { SetBool("showFixButtons", value); }
        }
        /// <summary>
        /// option enable syncing heights of rows between fixed/unfixed rows
        /// </summary>
        public bool? SyncRowHeights
        {
            get { return GetBool("syncRowHeights"); }
            set { SetBool("syncRowHeights", value); }
        }
        /// <summary>
        /// option to configure scroll delta when scrolling with mouse wheel or keyboard in fixed columns area
        /// </summary>
        public int? ScrollDelta
        {
            get { return GetInt("scrollDelta"); }
            set { SetInt("scrollDelta", value); }
        }

        /// <summary>
        /// configure on which side to render fixed area
        /// </summary>
        public ColumnFixingDirection? FixingDirection
        {
            get
            {
                return GetString("fixingDirection") == null ?
                null : (ColumnFixingDirection?)Enum.Parse(typeof(ColumnFixingDirection), GetString("fixingDirection"), true);
            }
            set
            {
                SetString("fixingDirection", value == null ? null : value.ToString().ToLower());
            }
        }

        /// <summary>
        /// configure on which side to render fixed area
        /// </summary>
        [HtmlAttributeNotBound]
        public List<ColumnFixingSetting> ColumnSettings
        {
            get { return GetIEnumerable<List<ColumnFixingSetting>>("columnSettings"); }
            set { SetIEnumerable("columnSettings", value); }
        }
        /// <summary>
        /// Feature chooser text of the fixed column
        /// </summary>
        public string FeatureChooserTextFixedColumn
        {
            get { return GetString("featureChooserTextFixedColumn"); }
            set { SetString("featureChooserTextFixedColumn", value); }
        }
        /// <summary>
        /// Feature chooser text of the unfixed column
        /// </summary>
        public string FeatureChooserTextUnfixedColumn
        {
            get { return GetString("featureChooserTextUnfixedColumn"); }
            set { SetString("featureChooserTextUnfixedColumn", value); }
        }
        /// <summary>
        /// Minimal visible area for unfixed columns. For instance if you fix a column(or columns) and the width of the fixed columns is such that the width of visible are of unfixed columns is less than this option then fixing will be canceled
        /// </summary>
        public string MinimalVisibleAreaWidth
        {
            get { return GetString("minimalVisibleAreaWidth"); }
            set { SetString("minimalVisibleAreaWidth", value); }
        }
        /// <summary>
        /// Specify initial fixing of non data columns(like specific rowSelectors columns on the left side of the grid) when fixingDirection is left
        /// </summary>
        public bool? FixNondataColumns
        {
            get { return GetBool("fixNondataColumns"); }
            set { SetBool("fixNondataColumns", value); }
        }
        #endregion // Public Properties

        #region TransformDataSource
        /// <summary>
        /// tooltips don't do changes on the data source 
        /// </summary>
        /// <param name="queryString"></param>
        /// <param name="grid"></param>
        /// <param name="queryable"></param>
        public override void TransformDataSource(IQueryCollection queryString, IGridModel grid, out IQueryable queryable)
        {
            // N/A
            queryable = grid.DataSource as IQueryable;
        }
        #endregion // TransformDataSource
    }
    #endregion //GridColumnFixing
}
