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
    /// Stores configuration information for a chart Brush.
    /// </summary>
#if MOBILE
    public partial class BrushModel : MobileModelWidgetBase
#else
    public partial class BrushModel : ModelWidgetBase
#endif

    {
        #region Constructor
        /// <summary>
        /// Constructs an instance of a BrushModel.
        /// </summary>
        public BrushModel()
        {
        }
        #endregion

        #region Props

        /// <summary>
        /// Gets or sets the type of the Brush.
        /// </summary>
        /// <value>The type of the Brush.</value>
        public BrushType? Type
        {
            get
            {
                return GetStringEnum<BrushType>("type");
            }
            set
            {
                SetCamelizedStringEnum("type", value);
            }
        }

        /// <summary>
        /// Gets or sets the color stops of the gradient brush.
        /// </summary>
        public List<ColorStopModel> ColorStops
        {
            get { return GetIEnumerable<List<ColorStopModel>>("colorStops"); }
            set { SetIEnumerable("colorStops", value); }
        }

        /// <summary>
        /// Gets or sets the start point of the gradient brush.
        /// </summary>
        public PointModel StartPoint
        {
            get { return GetModel<PointModel>("startPoint"); }
            set { SetModel("startPoint", value); }
        }

        /// <summary>
        /// Gets or sets the end point of the gradient brush.
        /// </summary>
        public PointModel EndPoint
        {
            get { return GetModel<PointModel>("endPoint"); }
            set { SetModel("endPoint", value); }
        }

        #endregion

        #region Members
        //protected bool isRendered = false;
        //internal bool renderEmpty = false;
        #endregion

        #region JsonFromModelStore
        ///// <summary>
        ///// Serializes the internal model store into json.
        ///// </summary>
        ///// <param name="store">The model store.</param>
        ///// <returns>The result of the serialization.</returns>
        //protected override string JsonFromModelStore(IDictionary<string, object> store)
        //{
        //    string json = base.JsonFromModelStore(store);
        //    if (string.IsNullOrEmpty(json) && this.renderEmpty)
        //        json = "{ }";
        //    return json;
        //}
        #endregion
    }
}

