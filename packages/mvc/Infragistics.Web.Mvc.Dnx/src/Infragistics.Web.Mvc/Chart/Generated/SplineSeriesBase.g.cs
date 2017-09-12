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
	///wrapper around SplineSeriesBaseModel class
	///</summary>
	public abstract partial class SplineSeriesBase<T, M, A>
		: HorizontalAnchoredCategorySeries<T, M, A>
		where T : class
		where M : SplineSeriesBaseModel, new()
		where A : SplineSeriesBase<T, M, A>
	{
		///<summary>
		///Sets the type of spline to be rendered.
		///</summary>
		public A SplineType(SplineType splineType)
		{
			this.Model.SplineType = splineType;
			return (A)this;
		}
	}
}
