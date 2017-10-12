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
    public partial class GeographicShapeSeriesModel
        : GeographicShapeSeriesBaseModel
    {
        public string MarkerTemplate
        {
            get
            {
                return GetJSLiteral("markerTemplate");
            }
            set
            {
                SetJSLiteral("markerTemplate", value);
            }
        }
    }
}
