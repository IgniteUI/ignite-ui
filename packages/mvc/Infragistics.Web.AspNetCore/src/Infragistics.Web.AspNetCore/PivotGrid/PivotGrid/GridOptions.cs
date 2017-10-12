using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Collections.Generic;
using System.Linq;


namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing the options of the igGrid inside the igPivotGrid.
    /// </summary>
    public class GridOptions : ModelBase
    {
        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        public GridOptions()
        {
        }
        #endregion //Constructor

        #region Public Properties
        /// <summary>
        /// Gets or sets the default width of the columns.
        /// </summary>
        public string DefaultColumnWidth
        {
            get { return GetString("defaultColumnWidth"); }
            set { SetString("defaultColumnWidth", value); }
        }

        /// <summary>
        /// Gets or sets a value indicating whether the headers are scrollable.
        /// If set to true only the grid data will be scrollable.
        /// </summary>
        public bool? FixedHeaders
        {
            get { return GetBool("fixedHeaders"); }
            set { SetBool("fixedHeaders", value); }
        }

        /// <summary>
        /// Gets or sets a text description to be shown above the grid header.
        /// </summary>
        public string Caption
        {
            get { return GetString("caption"); }
            set { SetString("caption", value); }
        }

        /// <summary>
        /// Gets or sets the tab index of the grid main container element.
        /// <see cref="IGridModel.TabIndex"/>
        /// </summary>
        public int? TabIndex
        {
            get { return GetInt("tabIndex"); }
            set { SetInt("tabIndex", value); }
        }

        /// <summary>
        /// Gets or sets a value indicating whether the alternating row styles are enabled (odd and even rows receive different styling).
        /// </summary>
        public bool? AlternateRowStyles
        {
            get { return GetBool("alternateRowStyles"); }
            set { SetBool("alternateRowStyles", value); }
        }

        /// <summary>
        /// Gets or sets a value indicating whether the hover styles are enabled.
        /// </summary>
        public bool? EnableHoverStyles
        {
            get { return GetBool("enableHoverStyles"); }
            set { SetBool("enableHoverStyles", value); }
        }

        /// <summary>
        /// Gets or sets a list of grid features. The supported features are Selection, Resizing and Tooltips.
        /// </summary>
        [HtmlAttributeNotBound]
        public List<GridFeature> Features
        {
            get { return GetIEnumerable<List<GridFeature>>("features"); }
            set { SetIEnumerable("features", value); }
        }
        #endregion //Public Properties
    }
}