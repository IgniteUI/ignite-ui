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
	///wrapper around StackedColumnSeriesModel class
	///</summary>
	public partial class StackedColumnSeries<T, M, A>
		: HorizontalStackedSeriesBase<T, M, A>
		where T : class
		where M : StackedColumnSeriesModel, new()
		where A : StackedColumnSeries<T, M, A>
	{
		///<summary>
		///Sets the x-radius of the ellipse that is used to round the corners of the column.
		///</summary>
		public A RadiusX(Double radiusX)
		{
			this.Model.RadiusX = radiusX;
			return (A)this;
		}
		///<summary>
		///Sets the y-radius of the ellipse that is used to round the corners of the column.
		///</summary>
		public A RadiusY(Double radiusY)
		{
			this.Model.RadiusY = radiusY;
			return (A)this;
		}
	}
}
