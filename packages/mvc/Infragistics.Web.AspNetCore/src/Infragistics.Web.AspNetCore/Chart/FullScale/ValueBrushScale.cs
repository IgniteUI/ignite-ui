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
    /// A wrapper to configure a bing maps ValueBrushScale content with a fluent interface.
    /// </summary>
#if DNX4
    [Serializable]
#endif
    public partial class ValueBrushScale : FillScale<ValueBrushScaleModel>
	{
        /// <summary>
        /// Sets the Value Brush Scale Model <see cref="ValueBrushScaleModel.MinimumValue"/>.
        /// </summary>
        /// <param name="minimumValue">The minimum value.</param>
        /// <returns>self</returns>
        public ValueBrushScale MinimumValue(Double minimumValue)
        {
            this.Model.MinimumValue = minimumValue;
            return this;
        }
        /// <summary>
        /// Sets the Value Brush Scale Model <see cref="ValueBrushScaleModel.MaximumValue"/>.
        /// </summary>
        /// <param name="maximumValue">The maximum value.</param>
        /// <returns>self</returns>
        public ValueBrushScale MaximumValue(Double maximumValue)
        {
            this.Model.MaximumValue = maximumValue;
            return this;
        }
        /// <summary>
        /// Sets the Value Brush Scale Model <see cref="ValueBrushScaleModel.IsLogarithmic"/>.
        /// </summary>
        /// <param name="isLogarithmic">The isLogarithmic value.</param>
        /// <returns>self</returns>
        public ValueBrushScale IsLogarithmic(bool isLogarithmic)
        {
            this.Model.IsLogarithmic = isLogarithmic;
            return this;
        }
        /// <summary>
        /// Sets the Value Brush Scale Model <see cref="ValueBrushScaleModel.LogarithmBase"/>.
        /// </summary>
        /// <param name="logarithmBase">The logarithmBase.</param>
        /// <returns>self</returns>
        public ValueBrushScale LogarithmBase(Int32 logarithmBase)
        {
            this.Model.LogarithmBase = logarithmBase;
            return this;
        }
	}
}
