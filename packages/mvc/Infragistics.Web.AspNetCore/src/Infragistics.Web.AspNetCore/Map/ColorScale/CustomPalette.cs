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
    /// A wrapper to configure custom palette content with a fluent interface.
    /// </summary>
#if DNX4
    [Serializable]
#endif
    public partial class CustomPalette : ColorScale<CustomPaletteModel>
	{
        /// <summary>
        /// Sets the Custom Palette Model <see cref="CustomPaletteModel.InterpolationMode"/>.
        /// </summary>
        /// <param name="mode">The mode.</param>
        /// <returns>self</returns>
        public CustomPalette InterpolationMode(InterpolationMode mode)
        {
            Model.InterpolationMode = mode;
            return this;
        }

        /// <summary>
        /// Sets the Custom Palette Model <see cref="CustomPaletteModel.MinimumValue"/>.
        /// </summary>
        /// <param name="minimumValue">The minimum value.</param>
        /// <returns>self</returns>
        public CustomPalette MinimumValue(Double minimumValue)
        {
            this.Model.MinimumValue = minimumValue;
            return this;
        }
        /// <summary>
        /// Sets the Custom Palette Model <see cref="CustomPaletteModel.MaximumValue"/>.
        /// </summary>
        /// <param name="maximumValue">The maximum value.</param>
        /// <returns>self</returns>
        public CustomPalette MaximumValue(Double maximumValue)
        {
            this.Model.MaximumValue = maximumValue;
            return this;
        }

        /// <summary>
        /// Sets the Custom Palette Model <see cref="CustomPaletteModel.Palette"/>.
        /// </summary>
        /// <param name="palette">The palette.</param>
        /// <returns>self</returns>
        public CustomPalette Palette(List<string> palette)
        {
            this.Model.Palette = palette;
            return this;
        }
	}
}
