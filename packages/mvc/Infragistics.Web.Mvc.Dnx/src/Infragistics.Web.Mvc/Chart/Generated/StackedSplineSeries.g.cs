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
	///wrapper around StackedSplineSeriesModel class
	///</summary>
	public partial class StackedSplineSeries<T, M, A>
		: HorizontalStackedSeriesBase<T, M, A>
		where T : class
		where M : StackedSplineSeriesModel, new()
		where A : StackedSplineSeries<T, M, A>
	{
	}
}
