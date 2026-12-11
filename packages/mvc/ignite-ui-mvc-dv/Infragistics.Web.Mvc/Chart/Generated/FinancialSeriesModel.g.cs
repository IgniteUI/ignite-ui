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
	///class describing financial series object.
	///</summary>
	public abstract partial class FinancialSeriesModel
		: SeriesModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the brush to use for negative portions of the series.
		///</summary>
		public string NegativeBrush
		{
			get
			{
				return GetJSLiteral("negativeBrush");
			}
			set
			{
				SetBrush("negativeBrush", value);
			}
		}

		///<summary>
		///Gets or sets the effective x-axis for the current FinancialSeries object.
		///</summary>
		public string XAxis
		{
			get
			{
				return GetString("xAxis");
			}
			set
			{
				SetString("xAxis", value);
			}
		}

		///<summary>
		///Gets or sets the effective y-axis for the current FinancialSeries object.
		///</summary>
		public string YAxis
		{
			get
			{
				return GetString("yAxis");
			}
			set
			{
				SetString("yAxis", value);
			}
		}

		///<summary>
		///Gets or sets the open mapping property for the current series object.
		///</summary>
		public string OpenMemberPath
		{
			get
			{
				return GetString("openMemberPath");
			}
			set
			{
				SetString("openMemberPath", value);
			}
		}

		///<summary>
		///Gets or sets the high mapping property for the current series object.
		///</summary>
		public string HighMemberPath
		{
			get
			{
				return GetString("highMemberPath");
			}
			set
			{
				SetString("highMemberPath", value);
			}
		}

		///<summary>
		///Gets or sets the low mapping property for the current series object.
		///</summary>
		public string LowMemberPath
		{
			get
			{
				return GetString("lowMemberPath");
			}
			set
			{
				SetString("lowMemberPath", value);
			}
		}

		///<summary>
		///Gets or sets the close mapping property for the current series object.
		///</summary>
		public string CloseMemberPath
		{
			get
			{
				return GetString("closeMemberPath");
			}
			set
			{
				SetString("closeMemberPath", value);
			}
		}

		///<summary>
		///Gets or sets the volume mapping property for the current series object.
		///</summary>
		public string VolumeMemberPath
		{
			get
			{
				return GetString("volumeMemberPath");
			}
			set
			{
				SetString("volumeMemberPath", value);
			}
		}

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
