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

        internal void AddOption(string key, object value)
        {
            this.SetValue(key, value);
        }
    }
}