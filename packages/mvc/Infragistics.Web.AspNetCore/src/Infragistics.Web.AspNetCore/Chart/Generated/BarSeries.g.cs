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
	///wrapper around BarSeriesModel class
	///</summary>
	public partial class BarSeries<T>
		: VerticalAnchoredCategorySeries<T, BarSeriesModel, BarSeries<T>>
		where T : class
	{
		///<summary>
		///Sets the x-radius of the ellipse that is used to round the corners of the bar.
		///</summary>
		public BarSeries<T> RadiusX(Double radiusX)
		{
			this.Model.RadiusX = radiusX;
			return (BarSeries<T>)this;
		}
		///<summary>
		///Sets the y-radius of the ellipse that is used to round the corners of the bar.
		///</summary>
		public BarSeries<T> RadiusY(Double radiusY)
		{
			this.Model.RadiusY = radiusY;
			return (BarSeries<T>)this;
		}
	}
}
