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
	///<summary>
	///wrapper around MarkerSeriesModel class
	///</summary>
	public abstract partial class MarkerSeries<T, M, A>
		: Series<T, M, A>
		where T : class
		where M : MarkerSeriesModel, new()
		where A : MarkerSeries<T, M, A>
	{
        ///<summary>
        ///Sets the marker template for the current series object.
        ///</summary>
        public A MarkerTemplate(string markerTemplate)
        {
            this.Model.MarkerTemplate = markerTemplate;
            return (A)this;
        }
	}
}
