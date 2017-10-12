#region
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.Linq;

using System.Text;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion

namespace Infragistics.Web.Mvc
{
    #region GridTooltips
    /// <summary>
    /// class defining grid tooltips options
    /// </summary>
    public class GridTooltips : GridInheritableFeature
    {
        #region Constructor
        /// <summary>
        /// initialization with default values for GridTooltips 
        /// </summary>
        public GridTooltips()
        {
            this.ColumnSettings = new List<ColumnTooltipsSetting>();

            SetString("name", "Tooltips");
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
        /// Visibility setting for tooltips
        /// </summary>
        public TooltipsVisibility? Visibility
        {
            get
            {
                return GetString("visibility") == null ?
                null : (TooltipsVisibility?)Enum.Parse(typeof(TooltipsVisibility), GetString("visibility"), true);
            }
            set
            {
                SetString("visibility", value == null ? null : value.ToString().ToLower());
            }
        }

        /// <summary>
        /// Style setting for tooltips
        /// </summary>
        public TooltipsStyle? Style
        {
            get
            {
                return GetString("style") == null ?
                null : (TooltipsStyle?)Enum.Parse(typeof(TooltipsStyle), GetString("style"), true);
            }
            set
            {
                SetString("style", value == null ? null : value.ToString().ToLower());
            }
        }

        /// <summary>
        /// Time to pass before a tooltip is shown (in milliseconds)
        /// </summary>
        public int? ShowDelay
        {
            get { return GetInt("showDelay"); }
            set { SetInt("showDelay", value); }
        }

        /// <summary>
        /// Time to pass before a tooltip is hidden (in milliseconds)
        /// </summary>
        public int? HideDelay
        {
            get { return GetInt("hideDelay"); }
            set { SetInt("hideDelay", value); }
        }

        /// <summary>
        /// The time tooltip fades in and out when showing/hiding (in milliseconds)
        /// </summary>
        public int? FadeTimespan
        {
            get { return GetInt("fadeTimespan"); }
            set { SetInt("fadeTimespan", value); }
        }

        /// <summary>
        /// Left position of the tooltip relative to the mouse cursor
        /// </summary>
        public int? CursorLeftOffset
        {
            get { return GetInt("cursorLeftOffset"); }
            set { SetInt("cursorLeftOffset", value); }
        }

        /// <summary>
        /// Top position of the tooltip relative to the mouse cursor
        /// </summary>
        public int? CursorTopOffset
        {
            get { return GetInt("cursorTopOffset"); }
            set { SetInt("cursorTopOffset", value); }
        }

        /// <summary>
        /// list of column settings 
        /// </summary>
        [HtmlAttributeNotBound]
        public List<ColumnTooltipsSetting> ColumnSettings
        {
            get { return GetIEnumerable<List<ColumnTooltipsSetting>>("columnSettings"); }
            set { SetIEnumerable("columnSettings", value); }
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
    #endregion //GridTooltips
}
