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
    /// A wrapper to configure a could made maps background content with a fluent interface.
    /// </summary>
#if DNX4
    [Serializable]
#endif
    public class CloudMadeMaps
        : BackgroundContent<CloudMadeMapsModel>
    {
        /// <summary>
        /// Sets the bing maps imagery set <see cref="BingMapsModel.ImagerySet"/>.
        /// </summary>
        /// <param name="parameter">The ImagerySet Type.</param>
        /// <returns>self</returns>
        public CloudMadeMaps Parameter(double parameter)
        {
            this.Model.Parameter = parameter;
            return this;
        }
    }
}