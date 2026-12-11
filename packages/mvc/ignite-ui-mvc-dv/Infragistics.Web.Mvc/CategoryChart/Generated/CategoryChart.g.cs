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
	///wrapper around CategoryChartModel class
	///</summary>
	public partial class CategoryChart<T>
		: XYChart<T, CategoryChartModel, CategoryChart<T>>
		where T : class
	{
		///<summary>
		///Sets the duration used for animating series plots when the chart is loading into view
		///</summary>
		public CategoryChart<T> TransitionInDuration(Int32 transitionInDuration)
		{
			this.Model.TransitionInDuration = transitionInDuration;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the type of chart series to generate from the data.
		///</summary>
		public CategoryChart<T> ChartType(CategoryChartType chartType)
		{
			this.Model.ChartType = chartType;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the behavior for markers in each series which are placed too close together for the current view, resulting in a collision.
		///</summary>
		public CategoryChart<T> MarkerCollisionAvoidance(CategorySeriesMarkerCollisionAvoidance markerCollisionAvoidance)
		{
			this.Model.MarkerCollisionAvoidance = markerCollisionAvoidance;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets whether animation of series plots is enabled when the chart is loading into view
		///</summary>
		public CategoryChart<T> IsTransitionInEnabled(bool isTransitionInEnabled)
		{
			this.Model.IsTransitionInEnabled = isTransitionInEnabled;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the method that determines how to animate series plots when the chart is loading into view
		///</summary>
		public CategoryChart<T> TransitionInMode(CategoryTransitionInMode transitionInMode)
		{
			this.Model.TransitionInMode = transitionInMode;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the arrival speed used for animating series plots when the chart is loading into view
		///</summary>
		public CategoryChart<T> TransitionInSpeedType(TransitionInSpeedType transitionInSpeedType)
		{
			this.Model.TransitionInSpeedType = transitionInSpeedType;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the frequency of displayed labels along the X-axis.
		///</summary>
		///<remarks>
		///Sets the set value is a factor that determines which labels will be hidden. For example, an interval of 2 will display every other label.
		///</remarks>
		public CategoryChart<T> XAxisInterval(Double xAxisInterval)
		{
			this.Model.XAxisInterval = xAxisInterval;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the frequency of displayed minor lines along the X-axis.
		///</summary>
		///<remarks>
		///Sets the set value is a factor that determines how the minor lines will be displayed.
		///</remarks>
		public CategoryChart<T> XAxisMinorInterval(Double xAxisMinorInterval)
		{
			this.Model.XAxisMinorInterval = xAxisMinorInterval;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the amount of space between adjacent categories for the X-axis.
		///</summary>
		///<remarks>
		///The gap is silently clamped to the range [0, 1] when used.
		///</remarks>
		public CategoryChart<T> XAxisGap(Double xAxisGap)
		{
			this.Model.XAxisGap = xAxisGap;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the amount of overlap between adjacent categories for the X-axis.
		///</summary>
		///<remarks>
		///Sets the overlap is silently clamped to the range [-1, 1] when used.
		///</remarks>
		public CategoryChart<T> XAxisOverlap(Double xAxisOverlap)
		{
			this.Model.XAxisOverlap = xAxisOverlap;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the distance between each label and grid line along the Y-axis.
		///</summary>
		public CategoryChart<T> YAxisInterval(Double yAxisInterval)
		{
			this.Model.YAxisInterval = yAxisInterval;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets whether the Y-axis should use a logarithmic scale instead of a linear one.
		///</summary>
		///<remarks>
		///Since log(-1) is imaginary and log(0) is undefined, it is recommended to enable this property only when the Y-axis minimum is greater than zero.
		///</remarks>
		public CategoryChart<T> YAxisIsLogarithmic(bool yAxisIsLogarithmic)
		{
			this.Model.YAxisIsLogarithmic = yAxisIsLogarithmic;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the base value to use in the log function when mapping the position of data items along the Y-axis.
		///</summary>
		///<remarks>
		///This property is effective only when YAxisIsLogarithmic is true.
		///</remarks>
		public CategoryChart<T> YAxisLogarithmBase(Int32 yAxisLogarithmBase)
		{
			this.Model.YAxisLogarithmBase = yAxisLogarithmBase;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the data value corresponding to the minimum value of the Y-axis.
		///</summary>
		public CategoryChart<T> YAxisMinimumValue(Double yAxisMinimumValue)
		{
			this.Model.YAxisMinimumValue = yAxisMinimumValue;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the data value corresponding to the maximum value of the Y-axis.
		///</summary>
		public CategoryChart<T> YAxisMaximumValue(Double yAxisMaximumValue)
		{
			this.Model.YAxisMaximumValue = yAxisMaximumValue;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the frequency of displayed minor lines along the Y-axis.
		///</summary>
		public CategoryChart<T> YAxisMinorInterval(Double yAxisMinorInterval)
		{
			this.Model.YAxisMinorInterval = yAxisMinorInterval;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets whether the series animations should be allowed when a range change has been detected on an axis.
		///</summary>
		public CategoryChart<T> AnimateSeriesWhenAxisRangeChanges(bool animateSeriesWhenAxisRangeChanges)
		{
			this.Model.AnimateSeriesWhenAxisRangeChanges = animateSeriesWhenAxisRangeChanges;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets whether the large numbers on the Y-axis labels are abbreviated.
		///</summary>
		public CategoryChart<T> YAxisAbbreviateLargeNumbers(bool yAxisAbbreviateLargeNumbers)
		{
			this.Model.YAxisAbbreviateLargeNumbers = yAxisAbbreviateLargeNumbers;
			return (CategoryChart<T>)this;
		}
	}
}
