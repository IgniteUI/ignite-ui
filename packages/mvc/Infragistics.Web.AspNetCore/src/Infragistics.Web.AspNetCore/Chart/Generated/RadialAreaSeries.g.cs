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
	///wrapper around RadialAreaSeriesModel class
	///</summary>
	public partial class RadialAreaSeries<T>
		: AnchoredRadialSeries<T, RadialAreaSeriesModel, RadialAreaSeries<T>>
		where T : class
	{
		///<summary>
		///Determines how unknown values will be plotted on the chart.
		///</summary>
		///<remarks>
		///Null and Double.NaN are two examples of unknown values.
		///</remarks>
		public RadialAreaSeries<T> UnknownValuePlotting(UnknownValuePlotting unknownValuePlotting)
		{
			this.Model.UnknownValuePlotting = unknownValuePlotting;
			return (RadialAreaSeries<T>)this;
		}
	}
}
