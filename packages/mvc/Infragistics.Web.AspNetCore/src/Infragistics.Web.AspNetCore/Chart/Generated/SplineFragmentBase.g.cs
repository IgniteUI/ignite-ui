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
	///wrapper around SplineFragmentBaseModel class
	///</summary>
	public abstract partial class SplineFragmentBase<T, M, A>
		: SplineSeriesBase<T, M, A>
		where T : class
		where M : SplineFragmentBaseModel, new()
		where A : SplineFragmentBase<T, M, A>
	{
	}
}
