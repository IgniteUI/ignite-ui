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
    public partial class GeographicScatterAreaSeriesModel
        : GeographicXYTriangulatingSeriesModel
    {
        #region Public Properties
        ///<summary>
        ///Gets or sets the color scale property.
        ///</summary>
        public ColorScaleBaseModel ColorScale
        {
            get
            {
                return GetValue<ColorScaleBaseModel>("colorScale");
            }
            set
            {
                SetValue("colorScale", value);
            }
        }

        #endregion
    }
}
