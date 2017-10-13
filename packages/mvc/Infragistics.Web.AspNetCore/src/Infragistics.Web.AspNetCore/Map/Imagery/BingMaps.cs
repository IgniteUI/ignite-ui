#region usings
using System;
using System.Collections.Generic;

using System.Linq.Expressions;
using Microsoft.AspNetCore.Mvc;
#endregion

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// A wrapper to configure a bing maps background content with a fluent interface.
    /// </summary>
#if DNX4
    [Serializable]
#endif
    public class BingMaps
        : BackgroundContent<BingMapsModel>
    {
        /// <summary>
        /// Sets the bing maps imagery set <see cref="BingMapsModel.ImagerySet"/>.
        /// </summary>
        /// <param name="Type">The ImagerySet Type.</param>
        /// <returns>self</returns>
        public BingMaps ImagerySet(ImagerySet? Type)
        {
            this.Model.ImagerySet = Type;
            return this;
        }
    }
}