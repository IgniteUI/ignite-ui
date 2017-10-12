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
	///wrapper around RadialColumnSeriesModel class
	///</summary>
	public partial class RadialColumnSeries<T>
		: AnchoredRadialSeries<T, RadialColumnSeriesModel, RadialColumnSeries<T>>
		where T : class
	{
		///<summary>
		///Sets the x-radius of the ellipse that is used to round the corners of the column.
		///</summary>
		public RadialColumnSeries<T> RadiusX(Double radiusX)
		{
			this.Model.RadiusX = radiusX;
			return (RadialColumnSeries<T>)this;
		}
		///<summary>
		///Sets the y-radius of the ellipse that is used to round the corners of the column.
		///</summary>
		public RadialColumnSeries<T> RadiusY(Double radiusY)
		{
			this.Model.RadiusY = radiusY;
			return (RadialColumnSeries<T>)this;
		}
	}
}
