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
		where T : class
	{
		///<summary>
		///Sets the left margin of chart title 
		///</summary>
		public CategoryChart<T> TitleLeftMargin(Double titleLeftMargin)
		{
			this.Model.TitleLeftMargin = titleLeftMargin;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the right margin of chart title 
		///</summary>
		public CategoryChart<T> TitleRightMargin(Double titleRightMargin)
		{
			this.Model.TitleRightMargin = titleRightMargin;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the top margin of chart title 
		///</summary>
		public CategoryChart<T> TitleTopMargin(Double titleTopMargin)
		{
			this.Model.TitleTopMargin = titleTopMargin;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the bottom margin of chart title 
		///</summary>
		public CategoryChart<T> TitleBottomMargin(Double titleBottomMargin)
		{
			this.Model.TitleBottomMargin = titleBottomMargin;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the duration used for animating series plots when the chart is loading into view
		///</summary>
		public CategoryChart<T> TransitionInDuration(Int32 transitionInDuration)
		{
			this.Model.TransitionInDuration = transitionInDuration;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the duration used for animating series plots when the data is changing
		///</summary>
		public CategoryChart<T> TransitionDuration(Int32 transitionDuration)
		{
			this.Model.TransitionDuration = transitionDuration;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the left margin of labels on the X-axis
		///</summary>
		public CategoryChart<T> XAxisLabelLeftMargin(Double xAxisLabelLeftMargin)
		{
			this.Model.XAxisLabelLeftMargin = xAxisLabelLeftMargin;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the top margin of labels on the X-axis
		///</summary>
		public CategoryChart<T> XAxisLabelTopMargin(Double xAxisLabelTopMargin)
		{
			this.Model.XAxisLabelTopMargin = xAxisLabelTopMargin;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the right margin of labels on the X-axis
		///</summary>
		public CategoryChart<T> XAxisLabelRightMargin(Double xAxisLabelRightMargin)
		{
			this.Model.XAxisLabelRightMargin = xAxisLabelRightMargin;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the bottom margin of labels on the X-axis
		///</summary>
		public CategoryChart<T> XAxisLabelBottomMargin(Double xAxisLabelBottomMargin)
		{
			this.Model.XAxisLabelBottomMargin = xAxisLabelBottomMargin;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the left margin of labels on the Y-axis
		///</summary>
		public CategoryChart<T> YAxisLabelLeftMargin(Double yAxisLabelLeftMargin)
		{
			this.Model.YAxisLabelLeftMargin = yAxisLabelLeftMargin;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the top margin of labels on the Y-axis
		///</summary>
		public CategoryChart<T> YAxisLabelTopMargin(Double yAxisLabelTopMargin)
		{
			this.Model.YAxisLabelTopMargin = yAxisLabelTopMargin;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the right margin of labels on the Y-axis
		///</summary>
		public CategoryChart<T> YAxisLabelRightMargin(Double yAxisLabelRightMargin)
		{
			this.Model.YAxisLabelRightMargin = yAxisLabelRightMargin;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the bottom margin of labels on the Y-axis
		///</summary>
		public CategoryChart<T> YAxisLabelBottomMargin(Double yAxisLabelBottomMargin)
		{
			this.Model.YAxisLabelBottomMargin = yAxisLabelBottomMargin;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets color of labels on the X-axis
		///</summary>
		public CategoryChart<T> XAxisLabelTextColor(string xAxisLabelTextColor)
		{
			this.Model.XAxisLabelTextColor = xAxisLabelTextColor;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets color of labels on the X-axis
		///</summary>
		public CategoryChart<T> XAxisLabelTextColor(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.XAxisLabelTextColor = brush.Model.ToJson();
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets color of labels on the Y-axis
		///</summary>
		public CategoryChart<T> YAxisLabelTextColor(string yAxisLabelTextColor)
		{
			this.Model.YAxisLabelTextColor = yAxisLabelTextColor;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets color of labels on the Y-axis
		///</summary>
		public CategoryChart<T> YAxisLabelTextColor(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.YAxisLabelTextColor = brush.Model.ToJson();
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the left margin of chart subtitle 
		///</summary>
		public CategoryChart<T> SubtitleLeftMargin(Double subtitleLeftMargin)
		{
			this.Model.SubtitleLeftMargin = subtitleLeftMargin;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the top margin of chart subtitle 
		///</summary>
		public CategoryChart<T> SubtitleTopMargin(Double subtitleTopMargin)
		{
			this.Model.SubtitleTopMargin = subtitleTopMargin;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the right margin of chart subtitle 
		///</summary>
		public CategoryChart<T> SubtitleRightMargin(Double subtitleRightMargin)
		{
			this.Model.SubtitleRightMargin = subtitleRightMargin;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the bottom margin of chart subtitle 
		///</summary>
		public CategoryChart<T> SubtitleBottomMargin(Double subtitleBottomMargin)
		{
			this.Model.SubtitleBottomMargin = subtitleBottomMargin;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets color of chart subtitle
		///</summary>
		public CategoryChart<T> SubtitleTextColor(string subtitleTextColor)
		{
			this.Model.SubtitleTextColor = subtitleTextColor;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets color of chart subtitle
		///</summary>
		public CategoryChart<T> SubtitleTextColor(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.SubtitleTextColor = brush.Model.ToJson();
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets color of chart title
		///</summary>
		public CategoryChart<T> TitleTextColor(string titleTextColor)
		{
			this.Model.TitleTextColor = titleTextColor;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets color of chart title
		///</summary>
		public CategoryChart<T> TitleTextColor(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.TitleTextColor = brush.Model.ToJson();
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the left margin of the chart content.
		///</summary>
		public CategoryChart<T> LeftMargin(Double leftMargin)
		{
			this.Model.LeftMargin = leftMargin;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the top margin of the chart content.
		///</summary>
		public CategoryChart<T> TopMargin(Double topMargin)
		{
			this.Model.TopMargin = topMargin;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the right margin of the chart content.
		///</summary>
		public CategoryChart<T> RightMargin(Double rightMargin)
		{
			this.Model.RightMargin = rightMargin;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the bottom margin around the chart content.
		///</summary>
		public CategoryChart<T> BottomMargin(Double bottomMargin)
		{
			this.Model.BottomMargin = bottomMargin;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the margin around a title on the X-axis
		///</summary>
		public CategoryChart<T> XAxisTitleMargin(Double xAxisTitleMargin)
		{
			this.Model.XAxisTitleMargin = xAxisTitleMargin;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the margin around a title on the Y-axis
		///</summary>
		public CategoryChart<T> YAxisTitleMargin(Double yAxisTitleMargin)
		{
			this.Model.YAxisTitleMargin = yAxisTitleMargin;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the left margin of a title on the X-axis
		///</summary>
		public CategoryChart<T> XAxisTitleLeftMargin(Double xAxisTitleLeftMargin)
		{
			this.Model.XAxisTitleLeftMargin = xAxisTitleLeftMargin;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the left margin of a title on the Y-axis
		///</summary>
		public CategoryChart<T> YAxisTitleLeftMargin(Double yAxisTitleLeftMargin)
		{
			this.Model.YAxisTitleLeftMargin = yAxisTitleLeftMargin;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the top margin of a title on the X-axis
		///</summary>
		public CategoryChart<T> XAxisTitleTopMargin(Double xAxisTitleTopMargin)
		{
			this.Model.XAxisTitleTopMargin = xAxisTitleTopMargin;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the top margin of a title on the Y-axis
		///</summary>
		public CategoryChart<T> YAxisTitleTopMargin(Double yAxisTitleTopMargin)
		{
			this.Model.YAxisTitleTopMargin = yAxisTitleTopMargin;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the right margin of a title on the X-axis
		///</summary>
		public CategoryChart<T> XAxisTitleRightMargin(Double xAxisTitleRightMargin)
		{
			this.Model.XAxisTitleRightMargin = xAxisTitleRightMargin;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the right margin of a title on the Y-axis
		///</summary>
		public CategoryChart<T> YAxisTitleRightMargin(Double yAxisTitleRightMargin)
		{
			this.Model.YAxisTitleRightMargin = yAxisTitleRightMargin;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the bottom margin of a title on the X-axis
		///</summary>
		public CategoryChart<T> XAxisTitleBottomMargin(Double xAxisTitleBottomMargin)
		{
			this.Model.XAxisTitleBottomMargin = xAxisTitleBottomMargin;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the bottom margin of a title on the Y-axis
		///</summary>
		public CategoryChart<T> YAxisTitleBottomMargin(Double yAxisTitleBottomMargin)
		{
			this.Model.YAxisTitleBottomMargin = yAxisTitleBottomMargin;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets color of title on the X-axis 
		///</summary>
		public CategoryChart<T> XAxisTitleTextColor(string xAxisTitleTextColor)
		{
			this.Model.XAxisTitleTextColor = xAxisTitleTextColor;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets color of title on the X-axis 
		///</summary>
		public CategoryChart<T> XAxisTitleTextColor(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.XAxisTitleTextColor = brush.Model.ToJson();
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets color of title on the Y-axis
		///</summary>
		public CategoryChart<T> YAxisTitleTextColor(string yAxisTitleTextColor)
		{
			this.Model.YAxisTitleTextColor = yAxisTitleTextColor;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets color of title on the Y-axis
		///</summary>
		public CategoryChart<T> YAxisTitleTextColor(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.YAxisTitleTextColor = brush.Model.ToJson();
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets CSS font property for title on X-axis
		///</summary>
		public CategoryChart<T> XAxisTitleTextStyle(string xAxisTitleTextStyle)
		{
			this.Model.XAxisTitleTextStyle = xAxisTitleTextStyle;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets CSS font property for title on Y-axis
		///</summary>
		public CategoryChart<T> YAxisTitleTextStyle(string yAxisTitleTextStyle)
		{
			this.Model.YAxisTitleTextStyle = yAxisTitleTextStyle;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets CSS font property for labels on X-axis
		///</summary>
		public CategoryChart<T> XAxisLabelTextStyle(string xAxisLabelTextStyle)
		{
			this.Model.XAxisLabelTextStyle = xAxisLabelTextStyle;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets CSS font property for labels on Y-axis
		///</summary>
		public CategoryChart<T> YAxisLabelTextStyle(string yAxisLabelTextStyle)
		{
			this.Model.YAxisLabelTextStyle = yAxisLabelTextStyle;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets CSS font property for the chart subtitle
		///</summary>
		public CategoryChart<T> SubtitleTextStyle(string subtitleTextStyle)
		{
			this.Model.SubtitleTextStyle = subtitleTextStyle;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets CSS font property for the chart title
		///</summary>
		public CategoryChart<T> TitleTextStyle(string titleTextStyle)
		{
			this.Model.TitleTextStyle = titleTextStyle;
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
		///Sets whether the chart can be horizontally zoomed through user interaction.
		///</summary>
		public CategoryChart<T> IsHorizontalZoomEnabled(bool isHorizontalZoomEnabled)
		{
			this.Model.IsHorizontalZoomEnabled = isHorizontalZoomEnabled;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets whether the chart can be vertically zoomed through user interaction.
		///</summary>
		public CategoryChart<T> IsVerticalZoomEnabled(bool isVerticalZoomEnabled)
		{
			this.Model.IsVerticalZoomEnabled = isVerticalZoomEnabled;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets text to display above the plot area.
		///</summary>
		public CategoryChart<T> Title(string title)
		{
			this.Model.Title = title;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets text to display below the chart Title, above the plot area.
		///</summary>
		public CategoryChart<T> Subtitle(string subtitle)
		{
			this.Model.Subtitle = subtitle;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets horizontal alignment which determines the title position, relative to the left and right edges of the chart.
		///</summary>
		public CategoryChart<T> TitleAlignment(HorizontalAlignment titleAlignment)
		{
			this.Model.TitleAlignment = titleAlignment;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets horizontal alignment which determines the subtitle position, relative to the left and right edges of the chart.
		///</summary>
		public CategoryChart<T> SubtitleAlignment(HorizontalAlignment subtitleAlignment)
		{
			this.Model.SubtitleAlignment = subtitleAlignment;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the behavior that determines how unknown values will be plotted on the chart.
		///</summary>
		///<remarks>
		///Null and Double.NaN are two examples of unknown values.
		///</remarks>
		public CategoryChart<T> UnknownValuePlotting(UnknownValuePlotting unknownValuePlotting)
		{
			this.Model.UnknownValuePlotting = unknownValuePlotting;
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
		///Sets the frequency of displayed minor lines along the Y-axis.
		///</summary>
		public CategoryChart<T> YAxisMinorInterval(Double yAxisMinorInterval)
		{
			this.Model.YAxisMinorInterval = yAxisMinorInterval;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the color to apply to major gridlines along the X-axis.
		///</summary>
		public CategoryChart<T> XAxisMajorStroke(string xAxisMajorStroke)
		{
			this.Model.XAxisMajorStroke = xAxisMajorStroke;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the color to apply to major gridlines along the X-axis.
		///</summary>
		public CategoryChart<T> XAxisMajorStroke(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.XAxisMajorStroke = brush.Model.ToJson();
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the color to apply to major gridlines along the Y-axis.
		///</summary>
		public CategoryChart<T> YAxisMajorStroke(string yAxisMajorStroke)
		{
			this.Model.YAxisMajorStroke = yAxisMajorStroke;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the color to apply to major gridlines along the Y-axis.
		///</summary>
		public CategoryChart<T> YAxisMajorStroke(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.YAxisMajorStroke = brush.Model.ToJson();
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the thickness to apply to major gridlines along the X-axis.
		///</summary>
		public CategoryChart<T> XAxisMajorStrokeThickness(Double xAxisMajorStrokeThickness)
		{
			this.Model.XAxisMajorStrokeThickness = xAxisMajorStrokeThickness;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the thickness to apply to major gridlines along the Y-axis.
		///</summary>
		public CategoryChart<T> YAxisMajorStrokeThickness(Double yAxisMajorStrokeThickness)
		{
			this.Model.YAxisMajorStrokeThickness = yAxisMajorStrokeThickness;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the thickness to apply to minor gridlines along the X-axis.
		///</summary>
		public CategoryChart<T> XAxisMinorStrokeThickness(Double xAxisMinorStrokeThickness)
		{
			this.Model.XAxisMinorStrokeThickness = xAxisMinorStrokeThickness;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the thickness to apply to minor gridlines along the Y-axis.
		///</summary>
		public CategoryChart<T> YAxisMinorStrokeThickness(Double yAxisMinorStrokeThickness)
		{
			this.Model.YAxisMinorStrokeThickness = yAxisMinorStrokeThickness;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the color to apply to stripes along the X-axis.
		///</summary>
		public CategoryChart<T> XAxisStrip(string xAxisStrip)
		{
			this.Model.XAxisStrip = xAxisStrip;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the color to apply to stripes along the X-axis.
		///</summary>
		public CategoryChart<T> XAxisStrip(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.XAxisStrip = brush.Model.ToJson();
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the color to apply to stripes along the Y-axis.
		///</summary>
		public CategoryChart<T> YAxisStrip(string yAxisStrip)
		{
			this.Model.YAxisStrip = yAxisStrip;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the color to apply to stripes along the Y-axis.
		///</summary>
		public CategoryChart<T> YAxisStrip(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.YAxisStrip = brush.Model.ToJson();
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the color to apply to the X-axis line.
		///</summary>
		public CategoryChart<T> XAxisStroke(string xAxisStroke)
		{
			this.Model.XAxisStroke = xAxisStroke;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the color to apply to the X-axis line.
		///</summary>
		public CategoryChart<T> XAxisStroke(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.XAxisStroke = brush.Model.ToJson();
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the color to apply to the Y-axis line.
		///</summary>
		public CategoryChart<T> YAxisStroke(string yAxisStroke)
		{
			this.Model.YAxisStroke = yAxisStroke;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the color to apply to the Y-axis line.
		///</summary>
		public CategoryChart<T> YAxisStroke(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.YAxisStroke = brush.Model.ToJson();
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the thickness to apply to the X-axis line.
		///</summary>
		public CategoryChart<T> XAxisStrokeThickness(Double xAxisStrokeThickness)
		{
			this.Model.XAxisStrokeThickness = xAxisStrokeThickness;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the thickness to apply to the Y-axis line.
		///</summary>
		public CategoryChart<T> YAxisStrokeThickness(Double yAxisStrokeThickness)
		{
			this.Model.YAxisStrokeThickness = yAxisStrokeThickness;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the length of tickmarks along the X-axis.
		///</summary>
		public CategoryChart<T> XAxisTickLength(Double xAxisTickLength)
		{
			this.Model.XAxisTickLength = xAxisTickLength;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the length of tickmarks along the Y-axis.
		///</summary>
		public CategoryChart<T> YAxisTickLength(Double yAxisTickLength)
		{
			this.Model.YAxisTickLength = yAxisTickLength;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the color to apply to tickmarks along the X-axis.
		///</summary>
		public CategoryChart<T> XAxisTickStroke(string xAxisTickStroke)
		{
			this.Model.XAxisTickStroke = xAxisTickStroke;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the color to apply to tickmarks along the X-axis.
		///</summary>
		public CategoryChart<T> XAxisTickStroke(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.XAxisTickStroke = brush.Model.ToJson();
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the color to apply to tickmarks along the Y-axis.
		///</summary>
		public CategoryChart<T> YAxisTickStroke(string yAxisTickStroke)
		{
			this.Model.YAxisTickStroke = yAxisTickStroke;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the color to apply to tickmarks along the Y-axis.
		///</summary>
		public CategoryChart<T> YAxisTickStroke(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.YAxisTickStroke = brush.Model.ToJson();
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the thickness to apply to tickmarks along the X-axis.
		///</summary>
		public CategoryChart<T> XAxisTickStrokeThickness(Double xAxisTickStrokeThickness)
		{
			this.Model.XAxisTickStrokeThickness = xAxisTickStrokeThickness;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the thickness to apply to tickmarks along the Y-axis.
		///</summary>
		public CategoryChart<T> YAxisTickStrokeThickness(Double yAxisTickStrokeThickness)
		{
			this.Model.YAxisTickStrokeThickness = yAxisTickStrokeThickness;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Text to display below the X-axis.
		///</summary>
		public CategoryChart<T> XAxisTitle(string xAxisTitle)
		{
			this.Model.XAxisTitle = xAxisTitle;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Text to display to the left of the Y-axis.
		///</summary>
		public CategoryChart<T> YAxisTitle(string yAxisTitle)
		{
			this.Model.YAxisTitle = yAxisTitle;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the color to apply to minor gridlines along the X-axis.
		///</summary>
		public CategoryChart<T> XAxisMinorStroke(string xAxisMinorStroke)
		{
			this.Model.XAxisMinorStroke = xAxisMinorStroke;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the color to apply to minor gridlines along the X-axis.
		///</summary>
		public CategoryChart<T> XAxisMinorStroke(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.XAxisMinorStroke = brush.Model.ToJson();
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the color to apply to minor gridlines along the Y-axis.
		///</summary>
		public CategoryChart<T> YAxisMinorStroke(string yAxisMinorStroke)
		{
			this.Model.YAxisMinorStroke = yAxisMinorStroke;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the color to apply to minor gridlines along the Y-axis.
		///</summary>
		public CategoryChart<T> YAxisMinorStroke(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.YAxisMinorStroke = brush.Model.ToJson();
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the angle of rotation for labels along the X-axis.
		///</summary>
		public CategoryChart<T> XAxisLabelAngle(Double xAxisLabelAngle)
		{
			this.Model.XAxisLabelAngle = xAxisLabelAngle;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the angle of rotation for labels along the Y-axis.
		///</summary>
		public CategoryChart<T> YAxisLabelAngle(Double yAxisLabelAngle)
		{
			this.Model.YAxisLabelAngle = yAxisLabelAngle;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the angle of rotation for the X-axis title.
		///</summary>
		public CategoryChart<T> XAxisTitleAngle(Double xAxisTitleAngle)
		{
			this.Model.XAxisTitleAngle = xAxisTitleAngle;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the angle of rotation for the Y-axis title.
		///</summary>
		public CategoryChart<T> YAxisTitleAngle(Double yAxisTitleAngle)
		{
			this.Model.YAxisTitleAngle = yAxisTitleAngle;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the rendering resolution for series in this chart.
		///</summary>
		///<remarks>
		///Where n = Resolution, for every n horizontal pixels, combine all items into a single datapoint.  When Resolution = 0, all datapoints will be rendered as graphical objects.  Charts with a higher resolution will have faster performance.
		///</remarks>
		public CategoryChart<T> Resolution(Double resolution)
		{
			this.Model.Resolution = resolution;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the formula used for calculating trend lines in this chart.
		///</summary>
		public CategoryChart<T> TrendLineType(TrendLineType trendLineType)
		{
			this.Model.TrendLineType = trendLineType;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the thickness of the chart series. Depending on the ChartType, this can be the main brush used, or just the outline.
		///</summary>
		public CategoryChart<T> Thickness(Double thickness)
		{
			this.Model.Thickness = thickness;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the thickness of the trend lines in this chart.
		///</summary>
		public CategoryChart<T> TrendLineThickness(Double trendLineThickness)
		{
			this.Model.TrendLineThickness = trendLineThickness;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets whether the direction of the X-axis is inverted, placing the first data items on the right side instead of left side
		///</summary>
		public CategoryChart<T> XAxisInverted(bool xAxisInverted)
		{
			this.Model.XAxisInverted = xAxisInverted;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets whether the direction of the Y-axis is inverted, placing minimum numeric value at the top of the axis instead of bottom
		///</summary>
		public CategoryChart<T> YAxisInverted(bool yAxisInverted)
		{
			this.Model.YAxisInverted = yAxisInverted;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the horizontal alignment of the X-axis title.
		///</summary>
		public CategoryChart<T> XAxisTitleAlignment(HorizontalAlignment xAxisTitleAlignment)
		{
			this.Model.XAxisTitleAlignment = xAxisTitleAlignment;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the vertical alignment of the Y-axis title.
		///</summary>
		public CategoryChart<T> YAxisTitleAlignment(VerticalAlignment yAxisTitleAlignment)
		{
			this.Model.YAxisTitleAlignment = yAxisTitleAlignment;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the horizontal alignment of X-axis labels.
		///</summary>
		public CategoryChart<T> XAxisLabelHorizontalAlignment(HorizontalAlignment xAxisLabelHorizontalAlignment)
		{
			this.Model.XAxisLabelHorizontalAlignment = xAxisLabelHorizontalAlignment;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the horizontal alignment of Y-axis labels.
		///</summary>
		public CategoryChart<T> YAxisLabelHorizontalAlignment(HorizontalAlignment yAxisLabelHorizontalAlignment)
		{
			this.Model.YAxisLabelHorizontalAlignment = yAxisLabelHorizontalAlignment;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the vertical alignment of X-axis labels.
		///</summary>
		public CategoryChart<T> XAxisLabelVerticalAlignment(VerticalAlignment xAxisLabelVerticalAlignment)
		{
			this.Model.XAxisLabelVerticalAlignment = xAxisLabelVerticalAlignment;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the vertical alignment of Y-axis labels.
		///</summary>
		public CategoryChart<T> YAxisLabelVerticalAlignment(VerticalAlignment yAxisLabelVerticalAlignment)
		{
			this.Model.YAxisLabelVerticalAlignment = yAxisLabelVerticalAlignment;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the visibility of X-axis labels.
		///</summary>
		public CategoryChart<T> XAxisLabelVisibility(Visibility xAxisLabelVisibility)
		{
			this.Model.XAxisLabelVisibility = xAxisLabelVisibility;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets the visibility of Y-axis labels.
		///</summary>
		public CategoryChart<T> YAxisLabelVisibility(Visibility yAxisLabelVisibility)
		{
			this.Model.YAxisLabelVisibility = yAxisLabelVisibility;
			return (CategoryChart<T>)this;
		}
		///<summary>
		///Sets a value indicating whether grid and tick lines are aligned to device pixels.
		///</summary>
		///<value>
		///<c>true</c> if grid and tick lines are aligned to device pixels; otherwise, <c>false</c>.
		///</value>
		public CategoryChart<T> AlignsGridLinesToPixels(bool alignsGridLinesToPixels)
		{
			this.Model.AlignsGridLinesToPixels = alignsGridLinesToPixels;
			return (CategoryChart<T>)this;
		}
	}
}
