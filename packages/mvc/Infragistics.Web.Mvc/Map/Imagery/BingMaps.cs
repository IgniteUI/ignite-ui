#region usings
using System;
using System.Collections.Generic;
using System.Web;
using System.Linq.Expressions;
using System.Web.Mvc;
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
    [Serializable]
    public class BingMaps
        : BackgroundContent<BingMapsModel>
    {
        /// <summary>
        /// Sets the bing maps imagery set <see cref="BingMapsModel.ImagerySet"/>.
        /// </summary>
        /// <param name="type">The ImagerySet type.</param>
        /// <returns>self</returns>
        public BingMaps ImagerySet(ImagerySet? type)
        {
            this.Model.ImagerySet = type;
            return this;
        }
    }
}