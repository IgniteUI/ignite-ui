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
	///wrapper around CategorySeriesModel class
	///</summary>
	public abstract partial class CategorySeries<T, M, A>
		: MarkerSeries<T, M, A>
		where T : class
		where M : CategorySeriesModel, new()
		where A : CategorySeries<T, M, A>
	{
		///<summary>
		///Sets whether this category series should allow custom style overrides of its individual visuals.
		///</summary>
		public A IsCustomCategoryStyleAllowed(bool isCustomCategoryStyleAllowed)
		{
			this.Model.IsCustomCategoryStyleAllowed = isCustomCategoryStyleAllowed;
			return (A)this;
		}
		///<summary>
		///Sets whether this category series should allow custom style overrides of its individual marker visuals.
		///</summary>
		public A IsCustomCategoryMarkerStyleAllowed(bool isCustomCategoryMarkerStyleAllowed)
		{
			this.Model.IsCustomCategoryMarkerStyleAllowed = isCustomCategoryMarkerStyleAllowed;
			return (A)this;
		}
		///<summary>
		///Sets whether to increase marker fidelity for extreme data shapes that have lots of Y variation over short X intervals.
		///</summary>
		public A UseHighMarkerFidelity(bool useHighMarkerFidelity)
		{
			this.Model.UseHighMarkerFidelity = useHighMarkerFidelity;
			return (A)this;
		}
		///<summary>
		///Sets the method by which to animate the data into the chart when the chart data source is swapped.
		///Note: Transitions are not currently supported for stacked series.
		///</summary>
		public A TransitionInMode(CategoryTransitionInMode transitionInMode)
		{
			this.Model.TransitionInMode = transitionInMode;
			return (A)this;
		}
		///<summary>
		///Sets whether the series should transition into the plot area when a new data source is assigned.
		///Note: Transitions are not currently supported for stacked series.
		///</summary>
		public A IsTransitionInEnabled(bool isTransitionInEnabled)
		{
			this.Model.IsTransitionInEnabled = isTransitionInEnabled;
			return (A)this;
		}
	}
}
