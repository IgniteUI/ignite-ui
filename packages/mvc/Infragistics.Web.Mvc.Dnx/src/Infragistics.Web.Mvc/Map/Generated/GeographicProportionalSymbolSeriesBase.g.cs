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
	///wrapper around GeographicProportionalSymbolSeriesBaseModel class
	///</summary>
	internal abstract partial class GeographicProportionalSymbolSeriesBase<T, M, A>
		: GeographicMapSeriesHost<T, M, A>
		where T : class
		where M : GeographicProportionalSymbolSeriesBaseModel, new()
		where A : GeographicProportionalSymbolSeriesBase<T, M, A>
	{
	}
}
