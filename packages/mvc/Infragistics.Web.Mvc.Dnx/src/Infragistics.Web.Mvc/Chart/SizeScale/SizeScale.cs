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
    /// A wrapper to configure a bing maps SizeScale content with a fluent interface.
    /// </summary>
#if DNX4
    [Serializable]
#endif
    public partial class SizeScale
	{
        private SizeScaleModel _model = new SizeScaleModel();

        /// <summary>
        /// The model to use to store configuration information.
        /// </summary>
        public SizeScaleModel Model { get { return _model; } }

        /// <summary>
        /// Sets the Size Scale Model <see cref="SizeScaleModel.MinimumValue"/>.
        /// </summary>
        /// <param name="minimumValue">The minimum value.</param>
        /// <returns>self</returns>
        public SizeScale MinimumValue(Double minimumValue)
        {
            this.Model.MinimumValue = minimumValue;
            return this;
        }
        /// <summary>
        /// Sets the Size Scale Model <see cref="SizeScaleModel.MaximumValue"/>.
        /// </summary>
        /// <param name="maximumValue">The maximum value.</param>
        /// <returns>self</returns>
        public SizeScale MaximumValue(Double maximumValue)
        {
            this.Model.MaximumValue = maximumValue;
            return this;
        }
        /// <summary>
        /// Sets the Size Scale Model <see cref="SizeScaleModel.IsLogarithmic"/>.
        /// </summary>
        /// <param name="isLogarithmic">The isLogarithmic value.</param>
        /// <returns>self</returns>
        public SizeScale IsLogarithmic(bool isLogarithmic)
        {
            this.Model.IsLogarithmic = isLogarithmic;
            return this;
        }
        /// <summary>
        /// Sets the Size Scale Model <see cref="SizeScaleModel.LogarithmBase"/>.
        /// </summary>
        /// <param name="logarithmBase">The logarithmBase.</param>
        /// <returns>self</returns>
        public SizeScale LogarithmBase(Int32 logarithmBase)
        {
            this.Model.LogarithmBase = logarithmBase;
            return this;
        }
	}
}
