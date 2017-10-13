using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using Microsoft.AspNetCore.Razor.TagHelpers;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Stores configuration information for a chart legend.
    /// </summary>
#if MOBILE
    public partial class LegendModel : MobileModelWidgetBase
#else
    public partial class LegendModel : LegendBaseModel
#endif

    {
        #region Constructor
        /// <summary>
        /// Constructs an instance of a LegendModel.
        /// </summary>
        public LegendModel()
        {
        }
        #endregion

        #region Props
        /// <summary>
        /// Gets or sets the width of the igDataChart container.
        /// </summary>
        /// <value>The width.</value>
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
        /// Gets or sets the height of the igDataChart container.
        /// </summary>
        /// <value>The height.</value>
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

#if !MOBILE
        /// <summary>
        /// Gets or sets the ID of the DOM element of the legend.
        /// </summary>
        /// <value>The element id.</value>
        public string ID
        {
            get
            {
                return GetString("element");
            }
            set
            {
                SetString("element", value);
            }
        }
#endif

        /// <summary>
        /// Gets or sets the Type of the legend.
        /// </summary>
        /// <value>The Type of the legend.</value>
        public LegendType? LegendType
        {
            get
            {
                return GetStringEnum<LegendType>("type");
            }
            set
            {
                SetCamelizedStringEnum("type", value);
            }
        }

        /// <summary>
        /// Sets custom attributes of the div on which the map widget will be created.
        /// </summary>
        [HtmlAttributeNotBound]
        public IDictionary<string, object> HtmlAttributes { get; set; }
#if MOBILE
        /// <summary>
        /// Gets or sets the theme to use for the chart
        /// </summary>
        public string Theme
        {
            get { return GetString("theme"); }
            set { SetString("theme", value); }
        }
#endif
        #endregion

        #region Members
        /// <summary>
        /// 
        /// </summary>
        protected bool isRendered = false;
        // request to render legend without any properties (supported by FunnelChart)
        internal bool renderEmpty = false;
        #endregion

        #region JsonFromModelStore
        /// <summary>
        /// Serializes the internal model store into json.
        /// </summary>
        /// <param name="store">The model store.</param>
        /// <returns>The result of the serialization.</returns>
        protected override string JsonFromModelStore(IDictionary<string, object> store)
        {
            string json = base.JsonFromModelStore(store);
            if (string.IsNullOrEmpty(json) && this.renderEmpty)
                json = "{ }";
            return json;
        }
        #endregion
    }
}

