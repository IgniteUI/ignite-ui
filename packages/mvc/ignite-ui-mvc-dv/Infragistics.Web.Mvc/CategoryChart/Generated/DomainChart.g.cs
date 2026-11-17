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
	///wrapper around DomainChartModel class
	///</summary>
	public abstract partial class DomainChart<T, M, A>
		where T : class
		where M : DomainChartModel, new()
		where A : DomainChart<T, M, A>
	{
		///<summary>
		///Sets the left margin of chart title 
		///</summary>
		public A TitleLeftMargin(Double titleLeftMargin)
		{
			this.Model.TitleLeftMargin = titleLeftMargin;
			return (A)this;
		}
		///<summary>
		///Sets the right margin of chart title 
		///</summary>
		public A TitleRightMargin(Double titleRightMargin)
		{
			this.Model.TitleRightMargin = titleRightMargin;
			return (A)this;
		}
		///<summary>
		///Sets the top margin of chart title 
		///</summary>
		public A TitleTopMargin(Double titleTopMargin)
		{
			this.Model.TitleTopMargin = titleTopMargin;
			return (A)this;
		}
		///<summary>
		///Sets the bottom margin of chart title 
		///</summary>
		public A TitleBottomMargin(Double titleBottomMargin)
		{
			this.Model.TitleBottomMargin = titleBottomMargin;
			return (A)this;
		}
		///<summary>
		///Sets the left margin of chart subtitle 
		///</summary>
		public A SubtitleLeftMargin(Double subtitleLeftMargin)
		{
			this.Model.SubtitleLeftMargin = subtitleLeftMargin;
			return (A)this;
		}
		///<summary>
		///Sets the top margin of chart subtitle 
		///</summary>
		public A SubtitleTopMargin(Double subtitleTopMargin)
		{
			this.Model.SubtitleTopMargin = subtitleTopMargin;
			return (A)this;
		}
		///<summary>
		///Sets the right margin of chart subtitle 
		///</summary>
		public A SubtitleRightMargin(Double subtitleRightMargin)
		{
			this.Model.SubtitleRightMargin = subtitleRightMargin;
			return (A)this;
		}
		///<summary>
		///Sets the bottom margin of chart subtitle 
		///</summary>
		public A SubtitleBottomMargin(Double subtitleBottomMargin)
		{
			this.Model.SubtitleBottomMargin = subtitleBottomMargin;
			return (A)this;
		}
		///<summary>
		///Sets color of chart subtitle
		///</summary>
		public A SubtitleTextColor(string subtitleTextColor)
		{
			this.Model.SubtitleTextColor = subtitleTextColor;
			return (A)this;
		}
		///<summary>
		///Sets color of chart subtitle
		///</summary>
		public A SubtitleTextColor(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.SubtitleTextColor = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets color of chart title
		///</summary>
		public A TitleTextColor(string titleTextColor)
		{
			this.Model.TitleTextColor = titleTextColor;
			return (A)this;
		}
		///<summary>
		///Sets color of chart title
		///</summary>
		public A TitleTextColor(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.TitleTextColor = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets the left margin of the chart content.
		///</summary>
		public A LeftMargin(Double leftMargin)
		{
			this.Model.LeftMargin = leftMargin;
			return (A)this;
		}
		///<summary>
		///Sets the top margin of the chart content.
		///</summary>
		public A TopMargin(Double topMargin)
		{
			this.Model.TopMargin = topMargin;
			return (A)this;
		}
		///<summary>
		///Sets the right margin of the chart content.
		///</summary>
		public A RightMargin(Double rightMargin)
		{
			this.Model.RightMargin = rightMargin;
			return (A)this;
		}
		///<summary>
		///Sets the bottom margin around the chart content.
		///</summary>
		public A BottomMargin(Double bottomMargin)
		{
			this.Model.BottomMargin = bottomMargin;
			return (A)this;
		}
		///<summary>
		///Sets the duration used for animating series plots when the data is changing
		///</summary>
		public A TransitionDuration(Int32 transitionDuration)
		{
			this.Model.TransitionDuration = transitionDuration;
			return (A)this;
		}
		///<summary>
		///Sets CSS font property for the chart subtitle
		///</summary>
		public A SubtitleTextStyle(string subtitleTextStyle)
		{
			this.Model.SubtitleTextStyle = subtitleTextStyle;
			return (A)this;
		}
		///<summary>
		///Sets CSS font property for the chart title
		///</summary>
		public A TitleTextStyle(string titleTextStyle)
		{
			this.Model.TitleTextStyle = titleTextStyle;
			return (A)this;
		}
		///<summary>
		///Sets whether the chart can be horizontally zoomed through user interactions. 
		///</summary>
		public A IsHorizontalZoomEnabled(bool isHorizontalZoomEnabled)
		{
			this.Model.IsHorizontalZoomEnabled = isHorizontalZoomEnabled;
			return (A)this;
		}
		///<summary>
		///Sets whether the chart can be vertically zoomed through user interactions.
		///</summary>
		public A IsVerticalZoomEnabled(bool isVerticalZoomEnabled)
		{
			this.Model.IsVerticalZoomEnabled = isVerticalZoomEnabled;
			return (A)this;
		}
		///<summary>
		///Sets text to display above the plot area.
		///</summary>
		public A Title(string title)
		{
			this.Model.Title = title;
			return (A)this;
		}
		///<summary>
		///Sets text to display below the Title, above the plot area.
		///</summary>
		public A Subtitle(string subtitle)
		{
			this.Model.Subtitle = subtitle;
			return (A)this;
		}
		///<summary>
		///Sets horizontal alignment which determines the title position, relative to the left and right edges of the control.
		///</summary>
		public A TitleAlignment(HorizontalAlignment titleAlignment)
		{
			this.Model.TitleAlignment = titleAlignment;
			return (A)this;
		}
		///<summary>
		///Sets horizontal alignment which determines the subtitle position, relative to the left and right edges of the control.
		///</summary>
		public A SubtitleAlignment(HorizontalAlignment subtitleAlignment)
		{
			this.Model.SubtitleAlignment = subtitleAlignment;
			return (A)this;
		}
		///<summary>
		///Sets the behavior that determines how unknown values will be plotted on the chart.
		///</summary>
		///<remarks>
		///Null and Double.NaN are two examples of unknown values.
		///</remarks>
		public A UnknownValuePlotting(UnknownValuePlotting unknownValuePlotting)
		{
			this.Model.UnknownValuePlotting = unknownValuePlotting;
			return (A)this;
		}
		///<summary>
		///Sets the rendering resolution for all series in this chart.
		///</summary>
		///<remarks>
		///Where n = Resolution, for every n horizontal pixels, combine all items into a single datapoint.  When Resolution = 0, all datapoints will be rendered as graphical objects.  Charts with a higher resolution will have faster performance.
		///</remarks>
		public A Resolution(Double resolution)
		{
			this.Model.Resolution = resolution;
			return (A)this;
		}
		///<summary>
		///Sets the thickness for all series in this chart. Depending on the ChartType, this can be the main brush used, or just the outline.
		///</summary>
		public A Thickness(Double thickness)
		{
			this.Model.Thickness = thickness;
			return (A)this;
		}
		///<summary>
		///Sets the maximum number of markers displyed in the plot area of the chart.
		///</summary>
		public A MarkerMaxCount(Int32 markerMaxCount)
		{
			this.Model.MarkerMaxCount = markerMaxCount;
			return (A)this;
		}
		///<summary>
		///Sets the formula used for calculating trend lines in this chart.
		///</summary>
		///<remarks>This property applies only to these chart types: point, line, spline, and bubble </remarks>
		public A TrendLineType(TrendLineType trendLineType)
		{
			this.Model.TrendLineType = trendLineType;
			return (A)this;
		}
		///<summary>
		///Sets the thickness of the trend lines in this chart.
		///</summary>
		///<remarks>This property applies only to these chart types: point, line, spline, and bubble </remarks>
		public A TrendLineThickness(Double trendLineThickness)
		{
			this.Model.TrendLineThickness = trendLineThickness;
			return (A)this;
		}
		///<summary>
		///Sets a value indicating whether grid and tick lines are aligned to device pixels.
		///</summary>
		///<value>
		///<c>true</c> if grid and tick lines are aligned to device pixels; otherwise, <c>false</c>.
		///</value>
		public A AlignsGridLinesToPixels(bool alignsGridLinesToPixels)
		{
			this.Model.AlignsGridLinesToPixels = alignsGridLinesToPixels;
			return (A)this;
		}
		public A TrendLinePeriod(Int32 trendLinePeriod)
		{
			this.Model.TrendLinePeriod = trendLinePeriod;
			return (A)this;
		}
	}
}
