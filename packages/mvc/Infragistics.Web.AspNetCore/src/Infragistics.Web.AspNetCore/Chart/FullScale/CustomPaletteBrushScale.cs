using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Reflection;
using Microsoft.AspNetCore.Mvc;
#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// A wrapper to configure a custom palette brush scale content with a fluent interface.
    /// </summary>
#if DNX4
    [Serializable]
#endif
    public partial class CustomPaletteBrushScale : FillScale<CustomPaletteBrushScaleModel>
	{
        /// <summary>
        /// Sets the Custom Palette Brush Scale Model <see cref="CustomPaletteBrushScaleModel.BrushSelectionMode"/>.
        /// </summary>
        /// <param name="mode">The mode.</param>
        /// <returns>self</returns>
        public CustomPaletteBrushScale BrushSelectionMode(BrushSelectionMode mode)
        {
            Model.BrushSelectionMode = mode;
            return this;
        }

	}
}
