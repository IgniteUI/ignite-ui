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
	///wrapper around StackedLineSeriesModel class
	///</summary>
	public partial class StackedLineSeries<T, M, A>
		: HorizontalStackedSeriesBase<T, M, A>
		where T : class
		where M : StackedLineSeriesModel, new()
		where A : StackedLineSeries<T, M, A>
	{
	}
}
