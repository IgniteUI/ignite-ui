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
    /// A wrapper to configure a bing maps LinearContourValueResolver content with a fluent interface.
    /// </summary>
#if DNX4
    [Serializable]
#endif
    public partial class LinearContourValueResolver : ContourValueResolver<LinearContourValueResolverModel>
	{
        /// <summary>
        /// Sets LinearContourValueResolver Model <see cref="LinearContourValueResolverModel.ValueCount"/>.
        /// </summary>
        /// <param name="valueCount">The value count.</param>
        /// <returns>self</returns>
        public LinearContourValueResolver ValueCount(Double valueCount)
        {
            this.Model.ValueCount = valueCount;
            return this;
        }
	}
}
