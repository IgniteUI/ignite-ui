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
    /// Provides a fluent interface for adding various ColorScale.
    /// </summary>
    public class ColorScaleBuilder
    {
        private ColorScaleBaseModel _colorScale;

        /// <summary>
        /// Gets the Color Scale that has been set to be added.
        /// </summary>
        public ColorScaleBaseModel ColorScale
        {
            get
            {
                return this._colorScale;
            }
        }

        /// <summary>
        /// Creates a CustomPalette to add to a color scale property.
        /// </summary>
        /// <returns>A wrapper to fluently build the color scale.</returns>
        public CustomPalette CustomPalette()
        {
            var customPalette = new CustomPalette();
            this._colorScale = customPalette.Model;
            return customPalette;
        }
    }
}
