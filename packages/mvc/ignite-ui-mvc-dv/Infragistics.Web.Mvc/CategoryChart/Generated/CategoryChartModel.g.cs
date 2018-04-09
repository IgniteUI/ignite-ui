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
	///class describing categorychart object.
	///</summary>
	public partial class CategoryChartModel
		: XYChartModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the duration used for animating series plots when the chart is loading into view
		///</summary>
		public Int32? TransitionInDuration
		{
			get
			{
				return GetInt("transitionInDuration");
			}
			set
			{
				SetInt("transitionInDuration", value);
			}
		}

		///<summary>
		///Gets or sets the type of chart series to generate from the data.
		///</summary>
		public CategoryChartType? ChartType
		{
			get
			{
				return GetStringEnum<CategoryChartType>("chartType");
			}
			set
			{
				this.SetCamelizedStringEnum("chartType", value);
			}
		}

		///<summary>
		///Gets or sets the behavior for markers in each series which are placed too close together for the current view, resulting in a collision.
		///</summary>
		public CategorySeriesMarkerCollisionAvoidance? MarkerCollisionAvoidance
		{
			get
			{
				return GetStringEnum<CategorySeriesMarkerCollisionAvoidance>("markerCollisionAvoidance");
			}
			set
			{
				this.SetCamelizedStringEnum("markerCollisionAvoidance", value);
			}
		}

		///<summary>
		///Gets or sets whether animation of series plots is enabled when the chart is loading into view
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

		///<summary>
		///Gets or sets the method that determines how to animate series plots when the chart is loading into view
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
		///Gets or sets the arrival speed used for animating series plots when the chart is loading into view
		///</summary>
		public TransitionInSpeedType? TransitionInSpeedType
		{
			get
			{
				return GetStringEnum<TransitionInSpeedType>("transitionInSpeedType");
			}
			set
			{
				this.SetCamelizedStringEnum("transitionInSpeedType", value);
			}
		}

		///<summary>
		///Gets or sets the frequency of displayed labels along the X-axis.
		///</summary>
		///<remarks>
		///Gets or sets the set value is a factor that determines which labels will be hidden. For example, an interval of 2 will display every other label.
		///</remarks>
		public Double? XAxisInterval
		{
			get
			{
				return GetDouble("xAxisInterval");
			}
			set
			{
				SetDouble("xAxisInterval", value);
			}
		}

		///<summary>
		///Gets or sets the frequency of displayed minor lines along the X-axis.
		///</summary>
		///<remarks>
		///Gets or sets the set value is a factor that determines how the minor lines will be displayed.
		///</remarks>
		public Double? XAxisMinorInterval
		{
			get
			{
				return GetDouble("xAxisMinorInterval");
			}
			set
			{
				SetDouble("xAxisMinorInterval", value);
			}
		}

		///<summary>
		///Gets or sets the amount of space between adjacent categories for the X-axis.
		///</summary>
		///<remarks>
		///The gap is silently clamped to the range [0, 1] when used.
		///</remarks>
		public Double? XAxisGap
		{
			get
			{
				return GetDouble("xAxisGap");
			}
			set
			{
				SetDouble("xAxisGap", value);
			}
		}

		///<summary>
		///Gets or sets the amount of overlap between adjacent categories for the X-axis.
		///</summary>
		///<remarks>
		///Gets or sets the overlap is silently clamped to the range [-1, 1] when used.
		///</remarks>
		public Double? XAxisOverlap
		{
			get
			{
				return GetDouble("xAxisOverlap");
			}
			set
			{
				SetDouble("xAxisOverlap", value);
			}
		}

		///<summary>
		///Gets or sets the distance between each label and grid line along the Y-axis.
		///</summary>
		public Double? YAxisInterval
		{
			get
			{
				return GetDouble("yAxisInterval");
			}
			set
			{
				SetDouble("yAxisInterval", value);
			}
		}

		///<summary>
		///Gets or sets whether the Y-axis should use a logarithmic scale instead of a linear one.
		///</summary>
		///<remarks>
		///Since log(-1) is imaginary and log(0) is undefined, it is recommended to enable this property only when the Y-axis minimum is greater than zero.
		///</remarks>
		public bool? YAxisIsLogarithmic
		{
			get
			{
				return GetBool("yAxisIsLogarithmic");
			}
			set
			{
				SetBool("yAxisIsLogarithmic", value);
			}
		}

		///<summary>
		///Gets or sets the base value to use in the log function when mapping the position of data items along the Y-axis.
		///</summary>
		///<remarks>
		///This property is effective only when YAxisIsLogarithmic is true.
		///</remarks>
		public Int32? YAxisLogarithmBase
		{
			get
			{
				return GetInt("yAxisLogarithmBase");
			}
			set
			{
				SetInt("yAxisLogarithmBase", value);
			}
		}

		///<summary>
		///Gets or sets the data value corresponding to the minimum value of the Y-axis.
		///</summary>
		public Double? YAxisMinimumValue
		{
			get
			{
				return GetDouble("yAxisMinimumValue");
			}
			set
			{
				SetDouble("yAxisMinimumValue", value);
			}
		}

		///<summary>
		///Gets or sets the data value corresponding to the maximum value of the Y-axis.
		///</summary>
		public Double? YAxisMaximumValue
		{
			get
			{
				return GetDouble("yAxisMaximumValue");
			}
			set
			{
				SetDouble("yAxisMaximumValue", value);
			}
		}

		///<summary>
		///Gets or sets the frequency of displayed minor lines along the Y-axis.
		///</summary>
		public Double? YAxisMinorInterval
		{
			get
			{
				return GetDouble("yAxisMinorInterval");
			}
			set
			{
				SetDouble("yAxisMinorInterval", value);
			}
		}

		///<summary>
		///Gets or sets whether the series animations should be allowed when a range change has been detected on an axis.
		///</summary>
		public bool? AnimateSeriesWhenAxisRangeChanges
		{
			get
			{
				return GetBool("animateSeriesWhenAxisRangeChanges");
			}
			set
			{
				SetBool("animateSeriesWhenAxisRangeChanges", value);
			}
		}

		///<summary>
		///Gets or sets whether the large numbers on the Y-axis labels are abbreviated.
		///</summary>
		public bool? YAxisAbbreviateLargeNumbers
		{
			get
			{
				return GetBool("yAxisAbbreviateLargeNumbers");
			}
			set
			{
				SetBool("yAxisAbbreviateLargeNumbers", value);
			}
		}

#endregion
	}
}
