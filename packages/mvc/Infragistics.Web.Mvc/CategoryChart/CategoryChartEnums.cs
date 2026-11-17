#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion //usings

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	public enum CategoryChartType
	{
		Line,
		Area,
		Column,
		Point,
		StepLine,
		StepArea,
		Spline,
		SplineArea,
		Waterfall,
		Auto
	}

}