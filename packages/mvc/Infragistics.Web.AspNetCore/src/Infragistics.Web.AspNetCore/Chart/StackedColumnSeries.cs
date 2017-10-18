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
	///wrapper around StackedColumnSeriesModel class
	///</summary>
	public partial class StackedColumnSeries<T>
		: HorizontalStackedSeriesBase<T, StackedColumnSeriesModel, StackedColumnSeries<T>>
		where T : class
	{
		///<summary>
		///Sets the x-radius of the ellipse that is used to round the corners of the column.
		///</summary>
		public StackedColumnSeries<T> RadiusX(Double radiusX)
		{
			this.Model.RadiusX = radiusX;
			return this;
		}
		///<summary>
		///Sets the y-radius of the ellipse that is used to round the corners of the column.
		///</summary>
		public StackedColumnSeries<T> RadiusY(Double radiusY)
		{
			this.Model.RadiusY = radiusY;
			return this;
		}
	}
}
