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
    ///class describing stacked 100 bar series object.
    ///</summary>
    public partial class Stacked100BarSeriesModel
        : StackedBarSeriesModel
    {
        /// <summary>
        /// Initializes a new instance of the Stacked100BarSeriesModel class. 
        /// </summary>
        public Stacked100BarSeriesModel()
        {
            this.SetString("type", "stacked100Bar");
        }
    }
}
