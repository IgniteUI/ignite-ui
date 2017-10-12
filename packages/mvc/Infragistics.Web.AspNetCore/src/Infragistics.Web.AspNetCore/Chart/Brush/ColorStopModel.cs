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
    /// Stores configuration information for a ColorStop.
    /// </summary>
#if MOBILE
    public partial class ColorStopModel : MobileModelWidgetBase
#else
    public partial class ColorStopModel : ModelWidgetBase
#endif

    {
        #region Constructor
        /// <summary>
        /// Constructs an instance of a ColorStopModel.
        /// </summary>
        public ColorStopModel()
        {
        }
        #endregion

        #region Props

        /// <summary>
        /// Gets or sets the color of the ColorStop.
        /// </summary>
        /// <value>The color of the ColorStop.</value>
        public string Color
        {
            get
            {
                return GetString("color");
            }
            set
            {
                SetString("color", value);
            }
        }

        /// <summary>
        /// Gets or sets the offset of the ColorStop.
        /// </summary>
        /// <value>The offset of the ColorStop.</value>
        public double? Offset
        {
            get
            {
                return GetDouble("offset");
            }
            set
            {
                SetDouble("offset", value);
            }
        }

        #endregion
    }
}

