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
	///wrapper around StackedSeriesBaseModel class
	///</summary>
	public abstract partial class StackedSeriesBase<T, M, A>
		: CategorySeries<T, M, A>
		where T : class
		where M : StackedSeriesBaseModel, new()
		where A : StackedSeriesBase<T, M, A>
	{
		  /// <summary>
        /// Builds series for the chart.
        /// </summary>
        /// <param name="builder">The builder</param>
        /// <returns>self</returns>
        public StackedSeriesBase<T, M, A> Series(Action<StackedFragmentSeriesBuilder<T>> builder)
        {
            StackedFragmentSeriesBuilder<T> b = new StackedFragmentSeriesBuilder<T>();
            builder(b);
            Model.Series = b.Series;
            return this;
        }
	}
}
