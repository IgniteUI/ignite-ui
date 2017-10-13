using System;
using System.Collections.Generic;
using System.Linq;

using System.Collections;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model describing the igLayoutManager widget
    /// </summary>
    public class LayoutManagerModel : ModelWidgetBase
    {
        #region Constructors
        public LayoutManagerModel()
        {

        }

        public LayoutManagerModel(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {

        }
        #endregion

        #region Properties

        /// <summary>
        /// Gets or sets the ID.
        /// </summary>
        /// <value>
        /// The ID.
        /// </value>
        public string ID { get; set; }

        /// <summary>
        /// Gets or sets the HTML attributes.
        /// </summary>
        /// <value>
        /// The HTML attributes.
        /// </value>
        [HtmlAttributeNotBound]
        public IDictionary<string, object> HtmlAttributes { get; set; }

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
        /// Gets or sets the number of items to render, this is only applicable to layouts: vertical and flow.
        /// </summary>
        /// <value>
        /// The item count.
        /// </value>
        public int? ItemCount
        {
            get
            {
                return GetInt("itemCount");
            }
            set
            {
                SetInt("itemCount", value);
            }
        }

        /// <summary>
        /// Gets or sets the border layout.
        /// </summary>
        /// <value>
        /// The border layout.
        /// </value>
        [HtmlAttributeNotBound]
        public BorderLayoutModel BorderLayout
        {
            get
            {
                return GetModel<BorderLayoutModel>("borderLayout");
            }
            set
            {
                SetModel<BorderLayoutModel>("borderLayout", value);
            }
        }

        /// <summary>
        /// Gets or sets the item descriptions in the layout configuration.
        /// </summary>
        /// <value>
        /// The items.
        /// </value>
        [HtmlAttributeNotBound]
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
        [HtmlAttributeNotBound]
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

        /// <summary>
        /// Gets or sets the width of the layout container.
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
        /// Gets or sets the height of the layout container.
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