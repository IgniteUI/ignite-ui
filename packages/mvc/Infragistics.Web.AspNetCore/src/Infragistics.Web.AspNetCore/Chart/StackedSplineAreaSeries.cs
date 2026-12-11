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
	///wrapper around StackedSplineAreaSeriesModel class
	///</summary>
	public partial class StackedSplineAreaSeries<T>
		: HorizontalStackedSeriesBase<T, StackedSplineAreaSeriesModel, StackedSplineAreaSeries<T>>
		where T : class
	{
	}
}
