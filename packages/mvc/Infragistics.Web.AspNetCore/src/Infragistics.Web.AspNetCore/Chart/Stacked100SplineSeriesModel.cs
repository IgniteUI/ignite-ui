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
    ///<summary>
    ///class describing stacked 100 spline series object.
    ///</summary>
    public partial class Stacked100SplineSeriesModel
        : StackedSplineSeriesModel
    {
        /// <summary>
        /// Initializes a new instance of the Stacked100SplineSeriesModel class. 
        /// </summary>
        public Stacked100SplineSeriesModel()
        {
            this.SetString("type", "stacked100Spline");
        }
    }
}
