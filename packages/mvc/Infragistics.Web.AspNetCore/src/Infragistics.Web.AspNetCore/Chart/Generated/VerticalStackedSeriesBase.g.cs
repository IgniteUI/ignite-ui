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
	///wrapper around VerticalStackedSeriesBaseModel class
	///</summary>
	public abstract partial class VerticalStackedSeriesBase<T, M, A>
		: StackedSeriesBase<T, M, A>
		where T : class
		where M : VerticalStackedSeriesBaseModel, new()
		where A : VerticalStackedSeriesBase<T, M, A>
	{
		///<summary>
		///Sets the effective x-axis for the current CategorySeries object.
		///</summary>
		public A XAxis(string xAxis)
		{
			this.Model.XAxis = xAxis;
			return (A)this;
		}
		///<summary>
		///Sets the effective y-axis for the current CategorySeries object.
		///</summary>
		public A YAxis(string yAxis)
		{
			this.Model.YAxis = yAxis;
			return (A)this;
		}
	}
}
