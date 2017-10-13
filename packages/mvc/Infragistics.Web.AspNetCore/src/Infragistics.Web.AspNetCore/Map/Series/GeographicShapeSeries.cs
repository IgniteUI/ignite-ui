using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Linq.Expressions;
using Microsoft.AspNetCore.Mvc;
#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    public partial class GeographicShapeSeries<T>
        : GeographicShapeSeriesBase<T, GeographicShapeSeriesModel, GeographicShapeSeries<T>>
        where T : class
    {
        public GeographicShapeSeries<T> MarkerTemplate(string markerTemplate)
        {
            this.Model.MarkerTemplate = markerTemplate;
            return (GeographicShapeSeries<T>)this;
        }
    }
}
