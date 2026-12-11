using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model describing igLayoutManager's layout configuration item option
    /// </summary>
    public class LayoutConfigurationItem : ModelBase
    {
        #region Properties

        /// <summary>
        /// Gets or sets the row span.
        /// </summary>
        /// <value>
        /// The row span.
        /// </value>
        public int? RowSpan
        {
            get
            {
                return GetInt("rowSpan");
            }
            set
            {
                SetInt("rowSpan", value);
            }
        }

        /// <summary>
        /// Gets or sets the col span.
        /// </summary>
        /// <value>
        /// The col span.
        /// </value>
        public int? ColSpan
        {
            get
            {
                return GetInt("colSpan");
            }
            set
            {
                SetInt("colSpan", value);
            }
        }

        /// <summary>
        /// Gets or sets the index of the col.
        /// </summary>
        /// <value>
        /// The index of the col.
        /// </value>
        public int? ColIndex
        {
            get
            {
                return GetInt("colIndex");
            }
            set
            {
                SetInt("colIndex", value);
            }
        }

        /// <summary>
        /// Gets or sets the index of the row.
        /// </summary>
        /// <value>
        /// The index of the row.
        /// </value>
        public int? RowIndex
        {
            get
            {
                return GetInt("rowIndex");
            }
            set
            {
                SetInt("rowIndex", value);
            }
        }

        /// <summary>
        /// Gets or sets the width of the container.
        /// </summary>
        /// <value>
        /// The width.
        /// </value>
        public string Width
        {
            get
            {
                return GetString("width");
            }
            set
            {
                SetString("width", value);
            }
        }

        /// <summary>
        /// Gets or sets the height of the container.
        /// </summary>
        /// <value>
        /// The height.
        /// </value>
        public string Height
        {
            get
            {
                return GetString("height");
            }
            set
            {
                SetString("height", value);
            }
        }

        #endregion
    }
}