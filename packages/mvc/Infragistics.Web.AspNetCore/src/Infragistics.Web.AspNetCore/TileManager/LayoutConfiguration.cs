using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;


namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model describing igTileManager's layout configuration option
    /// </summary>
    public class LayoutConfiguration : ModelBase
    {
        #region Properties

        /// <summary>
        /// Gets or sets the layout mode.
        /// </summary>
        /// <value>
        /// The layout mode.
        /// </value>
        public string LayoutMode
        {
            get
            {
                return GetString("layoutMode");
            }
            set
            {
                SetString("layoutMode", value);
            }
        }

        /// <summary>
        /// Gets or sets the item descriptions in the layout configuration.
        /// </summary>
        /// <value>
        /// The items.
        /// </value>
        public List<LayoutConfigurationItem> Items
        {
            get
            {
                return GetIEnumerable<List<LayoutConfigurationItem>>("items");
            }
            set
            {
                SetIEnumerable<List<LayoutConfigurationItem>>("items", value);
            }
        }

        /// <summary>
        /// Gets or sets the grid layout.
        /// </summary>
        /// <value>
        /// The grid layout.
        /// </value>
        public GridLayoutModel GridLayout
        {
            get
            {
                return GetModel<GridLayoutModel>("gridLayout");
            }
            set
            {
                SetModel<GridLayoutModel>("gridLayout", value);
            }
        }

        #endregion
    }
}