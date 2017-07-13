#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion //usings

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// The type of imagery.
    /// </summary>
    public enum ImagerySet
    { 

        /// <summary>
        /// Aerial imagery
        /// </summary>
        Aerial = 0,
        /// <summary>
        /// Aerial imagery with a road overlay
        /// </summary>
        AerialWithLabels = 1,
        /// <summary>
        ///Roads without additional imagery
        /// </summary>
        Road = 2,
        /// <summary>
        ///Ordnance Survey imagery
        /// </summary>
        OrdnanceSurvey = 3,
        /// <summary>
        ///Collins Bart imagery
        /// </summary>
        CollinsBart = 4

    }

    /// <summary>
    /// The mode for color interpolation.
    /// </summary>
    public enum InterpolationMode
    {
        /// <summary>
        /// Interpolation in HSV space.
        /// </summary>
        Select = 0,
        /// <summary>
        /// Interpolation in HSV space.
        /// </summary>
        InterpolateRGB = 1,
        /// <summary>
        /// Interpolation in RGB space.
        /// </summary>
        InterpolateHSV = 2
    }
}