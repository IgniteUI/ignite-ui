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
    /// Provides a fluent interface for adding various FillScale to a bubble series.
    /// </summary>
    public class FillScaleBuilder
    {
        private FillScaleBaseModel _fillScale;

        /// <summary>
        /// Gets the Fill Scale that has been set to add to the buuble series.
        /// </summary>
        public FillScaleBaseModel FillScale
        {
            get
            {
                return this._fillScale;
            }
        }

        /// <summary>
        /// Creates a ValueBrushScale to add to a fill scale property.
        /// </summary>
        /// <returns>A wrapper to fluently build the fill scale.</returns>
        public ValueBrushScale Value()
        {
            var valueScale = new ValueBrushScale();
            this._fillScale = valueScale.Model;
            return valueScale;
        }

        /// <summary>
        /// Creates a CustomPalette to add to a fill scale property.
        /// </summary>
        /// <returns>A wrapper to fluently build the fill scale.</returns>
        public CustomPaletteBrushScale CustomPalette()
        {
           var customScale = new CustomPaletteBrushScale();
           this._fillScale = customScale.Model;
           return customScale;
        }
    }
}
