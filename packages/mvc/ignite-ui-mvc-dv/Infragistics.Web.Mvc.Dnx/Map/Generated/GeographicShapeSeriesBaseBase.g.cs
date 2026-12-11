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
	///wrapper around GeographicShapeSeriesBaseBaseModel class
	///</summary>
	internal abstract partial class GeographicShapeSeriesBaseBase<T, M, A>
		: GeographicMapSeriesHost<T, M, A>
		where T : class
		where M : GeographicShapeSeriesBaseBaseModel, new()
		where A : GeographicShapeSeriesBaseBase<T, M, A>
	{
	}
}
