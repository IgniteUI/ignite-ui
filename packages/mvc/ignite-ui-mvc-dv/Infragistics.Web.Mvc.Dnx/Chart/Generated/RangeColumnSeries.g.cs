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
	///wrapper around RangeColumnSeriesModel class
	///</summary>
	public partial class RangeColumnSeries<T>
		: HorizontalRangeCategorySeries<T, RangeColumnSeriesModel, RangeColumnSeries<T>>
		where T : class
	{
		///<summary>
		///Sets the x-radius of the ellipse that is used to round the corners of the column.
		///</summary>
		public RangeColumnSeries<T> RadiusX(Double radiusX)
		{
			this.Model.RadiusX = radiusX;
			return (RangeColumnSeries<T>)this;
		}
		///<summary>
		///Sets the y-radius of the ellipse that is used to round the corners of the column.
		///</summary>
		public RangeColumnSeries<T> RadiusY(Double radiusY)
		{
			this.Model.RadiusY = radiusY;
			return (RangeColumnSeries<T>)this;
		}
	}
}
