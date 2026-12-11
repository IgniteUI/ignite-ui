using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Reflection;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Razor.TagHelpers;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Model containing the options for the ValueResolver property
    /// </summary>
    public partial class GeographicContourLineSeriesModel
        : GeographicXYTriangulatingSeriesModel
    {
        #region Public Properties

        ///<summary>
        ///Gets or sets the fill scale property for the current geographic contour line series.
        ///</summary>
        public FillScaleBaseModel FillScale
        {
            get
            {
                return GetValue<FillScaleBaseModel>("fillScale");
            }
            set
            {
                SetValue("fillScale", value);
            }
        }

        ///<summary>
        ///Gets or sets the valuer resolver property for the current geographic contour line series.
        ///</summary>
        public ContourValueResolverModel ValueResolver
        {
            get
            {
                return GetValue<ContourValueResolverModel>("valueResolver");
            }
            set
            {
                SetValue("valueResolver", value);
            }
        }
        #endregion
    }
}
