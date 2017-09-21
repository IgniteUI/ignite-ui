using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model describing the grid layout mode of the igLayoutManager
    /// </summary>
    public class GridLayoutModel : ModelBase
    {
        #region Properties

        /// <summary>
        /// Gets or sets the number of columns.
        /// </summary>
        /// <value>
        /// The number of columns.
        /// </value>
        public int? Cols
        {
            get 
            {
                return GetInt("cols");
            }
            set 
            {
                SetInt("cols", value);
            }
        }

        /// <summary>
        /// Gets or sets the number of rows.
        /// </summary>
        /// <value>
        /// The number of rows.
        /// </value>
        public int? Rows
        {
            get
            {
                return GetInt("rows");
            }
            set
            {
                SetInt("rows", value);
            }
        }

        /// <summary>
        /// Gets or sets the width of the column.
        /// </summary>
        /// <value>
        /// The width of the column.
        /// </value>
        public int? ColumnWidth
        {
            get
            {
                return GetInt("columnWidth");
            }
            set
            {
                SetInt("columnWidth", value);
            }
        }

        /// <summary>
        /// Gets or sets the height of the column.
        /// </summary>
        /// <value>
        /// The height of the column.
        /// </value>
        public int? ColumnHeight
        {
            get
            {
                return GetInt("columnHeight");
            }
            set
            {
                SetInt("columnHeight", value);
            }
        }

        /// <summary>
        /// Gets or sets a list of column widths.
        /// </summary>
        /// <value>
        /// Each width is a string with width in px, percents or asterisk (*) which will fill the remaining width.
        /// If more that one column has an asterisk value, the remaining width
        /// will be equally distributed between the columns.
        /// </value>
        public List<string> ColumnsWidth
        {
            get { return GetIEnumerable<List<string>>("columnsWidth"); }
            set { SetIEnumerable("columnsWidth", value); }
        }

        /// <summary>
        /// Gets or sets a list of column heights.
        /// </summary>
        /// <value>
        /// Each width is a string with height in px, percents or asterisk (*) which will fill the remaining height.
        /// If more that one column has an asterisk value, the remaining height
        /// will be equally distributed between the columns.
        /// </value>
        public List<string> ColumnsHeight
        {
            get { return GetIEnumerable<List<string>>("columnsHeight"); }
            set { SetIEnumerable("columnsHeight", value); }
        }

        /// <summary>
        /// Gets or sets the margin top.
        /// </summary>
        /// <value>
        /// The margin top.
        /// </value>
        public int? MarginTop
        {
            get
            {
                return GetInt("marginTop");
            }
            set
            {
                SetInt("marginTop", value);
            }
        }

        /// <summary>
        /// Gets or sets the margin left.
        /// </summary>
        /// <value>
        /// The margin left.
        /// </value>
        public int? MarginLeft
        {
            get
            {
                return GetInt("marginLeft");
            }
            set
            {
                SetInt("marginLeft", value);
            }
        }

        /// <summary>
        /// Gets or sets the duration of the animation.
        /// </summary>
        /// <value>
        /// The duration of the animation.
        /// </value>
        public int? AnimationDuration
        {
            get
            {
                return GetInt("animationDuration");
            }
            set
            {
                SetInt("animationDuration", value);
            }
        }

        #endregion
    }
}