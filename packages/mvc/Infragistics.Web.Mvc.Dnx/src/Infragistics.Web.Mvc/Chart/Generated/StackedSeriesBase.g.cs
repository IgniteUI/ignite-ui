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
	///wrapper around StackedSeriesBaseModel class
	///</summary>
	public abstract partial class StackedSeriesBase<T, M, A>
		: CategorySeries<T, M, A>
		where T : class
		where M : StackedSeriesBaseModel, new()
		where A : StackedSeriesBase<T, M, A>
	{
		///<summary>
		///Sets whether series should be automatically generated. Reqiures the use of GroupBy as the ItemsSource.
		///</summary>
		public A AutoGenerateSeries(bool autoGenerateSeries)
		{
			this.Model.AutoGenerateSeries = autoGenerateSeries;
			return (A)this;
		}
		///<summary>
		///Sets whether the order of the fragment series should be reversed in the legend.
		///</summary>
		public A ReverseLegendOrder(bool reverseLegendOrder)
		{
			this.Model.ReverseLegendOrder = reverseLegendOrder;
			return (A)this;
		}
	}
}
