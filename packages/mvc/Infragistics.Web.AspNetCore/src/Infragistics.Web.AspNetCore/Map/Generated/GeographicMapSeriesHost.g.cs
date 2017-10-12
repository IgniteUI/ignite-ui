using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Reflection;
#if DNX
using Microsoft.AspNetCore.Mvc;
#else
using System.Web.Mvc;
#endif
#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	///<summary>
	///wrapper around GeographicMapSeriesHostModel class
	///</summary>
	public abstract partial class GeographicMapSeriesHost<T, M, A>
		: Series<T, M, A>
		where T : class
		where M : GeographicMapSeriesHostModel, new()
		where A : GeographicMapSeriesHost<T, M, A>
	{
		///<summary>
		///The minimum scale at which this series becomes visible.
		///</summary>
		///<remarks>
		///The default value for this property is 1.0, which means the series will always be visible.  At a VisibleFromScale setting of 0.0, the series will never be visible.  At a VisibleFromScale setting of 0.5, the series will be visible as long as the map is zoomed in to at least 200%.
		///</remarks>
		public A VisibleFromScale(Double visibleFromScale)
		{
			this.Model.VisibleFromScale = visibleFromScale;
			return (A)this;
		}
	}
}
