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
	///class describing category series object.
	///</summary>
	public abstract partial class CategorySeriesModel
		: MarkerSeriesModel
	{
#region Public Properties
		///<summary>
		///Gets or sets whether this category series should allow custom style overrides of its individual visuals.
		///</summary>
		public bool? IsCustomCategoryStyleAllowed
		{
			get
			{
				return GetBool("isCustomCategoryStyleAllowed");
			}
			set
			{
				SetBool("isCustomCategoryStyleAllowed", value);
			}
		}

		///<summary>
		///Gets or sets whether this category series should allow custom style overrides of its individual marker visuals.
		///</summary>
		public bool? IsCustomCategoryMarkerStyleAllowed
		{
			get
			{
				return GetBool("isCustomCategoryMarkerStyleAllowed");
			}
			set
			{
				SetBool("isCustomCategoryMarkerStyleAllowed", value);
			}
		}

		///<summary>
		///Sets or Gets whether to increase marker fidelity for extreme data shapes that have lots of Y variation over short X intervals.
		///</summary>
		public bool? UseHighMarkerFidelity
		{
			get
			{
				return GetBool("useHighMarkerFidelity");
			}
			set
			{
				SetBool("useHighMarkerFidelity", value);
			}
		}

		///<summary>
		///Gets or sets the method by which to animate the data into the chart when the chart data source is swapped.
		///Note: Transitions are not currently supported for stacked series.
		///</summary>
		public CategoryTransitionInMode? TransitionInMode
		{
			get
			{
				return GetStringEnum<CategoryTransitionInMode>("transitionInMode");
			}
			set
			{
				this.SetCamelizedStringEnum("transitionInMode", value);
			}
		}

		///<summary>
		///Gets or sets whether the series should transition into the plot area when a new data source is assigned.
		///Note: Transitions are not currently supported for stacked series.
		///</summary>
		public bool? IsTransitionInEnabled
		{
			get
			{
				return GetBool("isTransitionInEnabled");
			}
			set
			{
				SetBool("isTransitionInEnabled", value);
			}
		}

#endregion
	}
}
