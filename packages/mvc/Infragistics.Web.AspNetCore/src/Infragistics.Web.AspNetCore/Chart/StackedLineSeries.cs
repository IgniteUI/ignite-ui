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
	///wrapper around StackedLineSeriesModel class
	///</summary>
	public partial class StackedLineSeries<T>
		: HorizontalStackedSeriesBase<T, StackedLineSeriesModel, StackedLineSeries<T>>
		where T : class
	{
	}
}
