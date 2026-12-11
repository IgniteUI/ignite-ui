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
	///wrapper around XYChartModel class
	///</summary>
	public abstract partial class XYChart<T, M, A>
		: DomainChart<T, M, A>
		where T : class
		where M : XYChartModel, new()
		where A : XYChart<T, M, A>
	{
		///<summary>
		///Sets the left margin of labels on the X-axis
		///</summary>
		public A XAxisLabelLeftMargin(Double xAxisLabelLeftMargin)
		{
			this.Model.XAxisLabelLeftMargin = xAxisLabelLeftMargin;
			return (A)this;
		}
		///<summary>
		///Sets the top margin of labels on the X-axis
		///</summary>
		public A XAxisLabelTopMargin(Double xAxisLabelTopMargin)
		{
			this.Model.XAxisLabelTopMargin = xAxisLabelTopMargin;
			return (A)this;
		}
		///<summary>
		///Sets the right margin of labels on the X-axis
		///</summary>
		public A XAxisLabelRightMargin(Double xAxisLabelRightMargin)
		{
			this.Model.XAxisLabelRightMargin = xAxisLabelRightMargin;
			return (A)this;
		}
		///<summary>
		///Sets the bottom margin of labels on the X-axis
		///</summary>
		public A XAxisLabelBottomMargin(Double xAxisLabelBottomMargin)
		{
			this.Model.XAxisLabelBottomMargin = xAxisLabelBottomMargin;
			return (A)this;
		}
		///<summary>
		///Sets the left margin of labels on the Y-axis
		///</summary>
		public A YAxisLabelLeftMargin(Double yAxisLabelLeftMargin)
		{
			this.Model.YAxisLabelLeftMargin = yAxisLabelLeftMargin;
			return (A)this;
		}
		///<summary>
		///Sets the top margin of labels on the Y-axis
		///</summary>
		public A YAxisLabelTopMargin(Double yAxisLabelTopMargin)
		{
			this.Model.YAxisLabelTopMargin = yAxisLabelTopMargin;
			return (A)this;
		}
		///<summary>
		///Sets the right margin of labels on the Y-axis
		///</summary>
		public A YAxisLabelRightMargin(Double yAxisLabelRightMargin)
		{
			this.Model.YAxisLabelRightMargin = yAxisLabelRightMargin;
			return (A)this;
		}
		///<summary>
		///Sets the bottom margin of labels on the Y-axis
		///</summary>
		public A YAxisLabelBottomMargin(Double yAxisLabelBottomMargin)
		{
			this.Model.YAxisLabelBottomMargin = yAxisLabelBottomMargin;
			return (A)this;
		}
		///<summary>
		///Sets color of labels on the X-axis
		///</summary>
		public A XAxisLabelTextColor(string xAxisLabelTextColor)
		{
			this.Model.XAxisLabelTextColor = xAxisLabelTextColor;
			return (A)this;
		}
		///<summary>
		///Sets color of labels on the X-axis
		///</summary>
		public A XAxisLabelTextColor(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.XAxisLabelTextColor = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets color of labels on the Y-axis
		///</summary>
		public A YAxisLabelTextColor(string yAxisLabelTextColor)
		{
			this.Model.YAxisLabelTextColor = yAxisLabelTextColor;
			return (A)this;
		}
		///<summary>
		///Sets color of labels on the Y-axis
		///</summary>
		public A YAxisLabelTextColor(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.YAxisLabelTextColor = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets the margin around a title on the X-axis
		///</summary>
		public A XAxisTitleMargin(Double xAxisTitleMargin)
		{
			this.Model.XAxisTitleMargin = xAxisTitleMargin;
			return (A)this;
		}
		///<summary>
		///Sets the margin around a title on the Y-axis
		///</summary>
		public A YAxisTitleMargin(Double yAxisTitleMargin)
		{
			this.Model.YAxisTitleMargin = yAxisTitleMargin;
			return (A)this;
		}
		///<summary>
		///Sets the left margin of a title on the X-axis
		///</summary>
		public A XAxisTitleLeftMargin(Double xAxisTitleLeftMargin)
		{
			this.Model.XAxisTitleLeftMargin = xAxisTitleLeftMargin;
			return (A)this;
		}
		///<summary>
		///Sets the left margin of a title on the Y-axis
		///</summary>
		public A YAxisTitleLeftMargin(Double yAxisTitleLeftMargin)
		{
			this.Model.YAxisTitleLeftMargin = yAxisTitleLeftMargin;
			return (A)this;
		}
		///<summary>
		///Sets the top margin of a title on the X-axis
		///</summary>
		public A XAxisTitleTopMargin(Double xAxisTitleTopMargin)
		{
			this.Model.XAxisTitleTopMargin = xAxisTitleTopMargin;
			return (A)this;
		}
		///<summary>
		///Sets the top margin of a title on the Y-axis
		///</summary>
		public A YAxisTitleTopMargin(Double yAxisTitleTopMargin)
		{
			this.Model.YAxisTitleTopMargin = yAxisTitleTopMargin;
			return (A)this;
		}
		///<summary>
		///Sets the right margin of a title on the X-axis
		///</summary>
		public A XAxisTitleRightMargin(Double xAxisTitleRightMargin)
		{
			this.Model.XAxisTitleRightMargin = xAxisTitleRightMargin;
			return (A)this;
		}
		///<summary>
		///Sets the right margin of a title on the Y-axis
		///</summary>
		public A YAxisTitleRightMargin(Double yAxisTitleRightMargin)
		{
			this.Model.YAxisTitleRightMargin = yAxisTitleRightMargin;
			return (A)this;
		}
		///<summary>
		///Sets the bottom margin of a title on the X-axis
		///</summary>
		public A XAxisTitleBottomMargin(Double xAxisTitleBottomMargin)
		{
			this.Model.XAxisTitleBottomMargin = xAxisTitleBottomMargin;
			return (A)this;
		}
		///<summary>
		///Sets the bottom margin of a title on the Y-axis
		///</summary>
		public A YAxisTitleBottomMargin(Double yAxisTitleBottomMargin)
		{
			this.Model.YAxisTitleBottomMargin = yAxisTitleBottomMargin;
			return (A)this;
		}
		///<summary>
		///Sets color of title on the X-axis 
		///</summary>
		public A XAxisTitleTextColor(string xAxisTitleTextColor)
		{
			this.Model.XAxisTitleTextColor = xAxisTitleTextColor;
			return (A)this;
		}
		///<summary>
		///Sets color of title on the X-axis 
		///</summary>
		public A XAxisTitleTextColor(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.XAxisTitleTextColor = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets color of title on the Y-axis
		///</summary>
		public A YAxisTitleTextColor(string yAxisTitleTextColor)
		{
			this.Model.YAxisTitleTextColor = yAxisTitleTextColor;
			return (A)this;
		}
		///<summary>
		///Sets color of title on the Y-axis
		///</summary>
		public A YAxisTitleTextColor(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.YAxisTitleTextColor = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets CSS font property for labels on X-axis
		///</summary>
		public A XAxisLabelTextStyle(string xAxisLabelTextStyle)
		{
			this.Model.XAxisLabelTextStyle = xAxisLabelTextStyle;
			return (A)this;
		}
		///<summary>
		///Sets CSS font property for labels on Y-axis
		///</summary>
		public A YAxisLabelTextStyle(string yAxisLabelTextStyle)
		{
			this.Model.YAxisLabelTextStyle = yAxisLabelTextStyle;
			return (A)this;
		}
		///<summary>
		///Sets CSS font property for title on X-axis
		///</summary>
		public A XAxisTitleTextStyle(string xAxisTitleTextStyle)
		{
			this.Model.XAxisTitleTextStyle = xAxisTitleTextStyle;
			return (A)this;
		}
		///<summary>
		///Sets CSS font property for title on Y-axis
		///</summary>
		public A YAxisTitleTextStyle(string yAxisTitleTextStyle)
		{
			this.Model.YAxisTitleTextStyle = yAxisTitleTextStyle;
			return (A)this;
		}
		///<summary>
		///Sets the color to apply to major gridlines along the X-axis.
		///</summary>
		public A XAxisMajorStroke(string xAxisMajorStroke)
		{
			this.Model.XAxisMajorStroke = xAxisMajorStroke;
			return (A)this;
		}
		///<summary>
		///Sets the color to apply to major gridlines along the X-axis.
		///</summary>
		public A XAxisMajorStroke(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.XAxisMajorStroke = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets the color to apply to major gridlines along the Y-axis.
		///</summary>
		public A YAxisMajorStroke(string yAxisMajorStroke)
		{
			this.Model.YAxisMajorStroke = yAxisMajorStroke;
			return (A)this;
		}
		///<summary>
		///Sets the color to apply to major gridlines along the Y-axis.
		///</summary>
		public A YAxisMajorStroke(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.YAxisMajorStroke = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets the thickness to apply to major gridlines along the X-axis.
		///</summary>
		public A XAxisMajorStrokeThickness(Double xAxisMajorStrokeThickness)
		{
			this.Model.XAxisMajorStrokeThickness = xAxisMajorStrokeThickness;
			return (A)this;
		}
		///<summary>
		///Sets the thickness to apply to major gridlines along the Y-axis.
		///</summary>
		public A YAxisMajorStrokeThickness(Double yAxisMajorStrokeThickness)
		{
			this.Model.YAxisMajorStrokeThickness = yAxisMajorStrokeThickness;
			return (A)this;
		}
		///<summary>
		///Sets the thickness to apply to minor gridlines along the X-axis.
		///</summary>
		public A XAxisMinorStrokeThickness(Double xAxisMinorStrokeThickness)
		{
			this.Model.XAxisMinorStrokeThickness = xAxisMinorStrokeThickness;
			return (A)this;
		}
		///<summary>
		///Sets the thickness to apply to minor gridlines along the Y-axis.
		///</summary>
		public A YAxisMinorStrokeThickness(Double yAxisMinorStrokeThickness)
		{
			this.Model.YAxisMinorStrokeThickness = yAxisMinorStrokeThickness;
			return (A)this;
		}
		///<summary>
		///Sets the color to apply to stripes along the X-axis.
		///</summary>
		public A XAxisStrip(string xAxisStrip)
		{
			this.Model.XAxisStrip = xAxisStrip;
			return (A)this;
		}
		///<summary>
		///Sets the color to apply to stripes along the X-axis.
		///</summary>
		public A XAxisStrip(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.XAxisStrip = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets the color to apply to stripes along the Y-axis.
		///</summary>
		public A YAxisStrip(string yAxisStrip)
		{
			this.Model.YAxisStrip = yAxisStrip;
			return (A)this;
		}
		///<summary>
		///Sets the color to apply to stripes along the Y-axis.
		///</summary>
		public A YAxisStrip(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.YAxisStrip = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets the color to apply to the X-axis line.
		///</summary>
		public A XAxisStroke(string xAxisStroke)
		{
			this.Model.XAxisStroke = xAxisStroke;
			return (A)this;
		}
		///<summary>
		///Sets the color to apply to the X-axis line.
		///</summary>
		public A XAxisStroke(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.XAxisStroke = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets the color to apply to the Y-axis line.
		///</summary>
		public A YAxisStroke(string yAxisStroke)
		{
			this.Model.YAxisStroke = yAxisStroke;
			return (A)this;
		}
		///<summary>
		///Sets the color to apply to the Y-axis line.
		///</summary>
		public A YAxisStroke(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.YAxisStroke = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets the thickness to apply to the X-axis line.
		///</summary>
		public A XAxisStrokeThickness(Double xAxisStrokeThickness)
		{
			this.Model.XAxisStrokeThickness = xAxisStrokeThickness;
			return (A)this;
		}
		///<summary>
		///Sets the thickness to apply to the Y-axis line.
		///</summary>
		public A YAxisStrokeThickness(Double yAxisStrokeThickness)
		{
			this.Model.YAxisStrokeThickness = yAxisStrokeThickness;
			return (A)this;
		}
		///<summary>
		///Sets the length of tickmarks along the X-axis.
		///</summary>
		public A XAxisTickLength(Double xAxisTickLength)
		{
			this.Model.XAxisTickLength = xAxisTickLength;
			return (A)this;
		}
		///<summary>
		///Sets the length of tickmarks along the Y-axis.
		///</summary>
		public A YAxisTickLength(Double yAxisTickLength)
		{
			this.Model.YAxisTickLength = yAxisTickLength;
			return (A)this;
		}
		///<summary>
		///Sets the color to apply to tickmarks along the X-axis.
		///</summary>
		public A XAxisTickStroke(string xAxisTickStroke)
		{
			this.Model.XAxisTickStroke = xAxisTickStroke;
			return (A)this;
		}
		///<summary>
		///Sets the color to apply to tickmarks along the X-axis.
		///</summary>
		public A XAxisTickStroke(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.XAxisTickStroke = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets the color to apply to tickmarks along the Y-axis.
		///</summary>
		public A YAxisTickStroke(string yAxisTickStroke)
		{
			this.Model.YAxisTickStroke = yAxisTickStroke;
			return (A)this;
		}
		///<summary>
		///Sets the color to apply to tickmarks along the Y-axis.
		///</summary>
		public A YAxisTickStroke(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.YAxisTickStroke = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets the thickness to apply to tickmarks along the X-axis.
		///</summary>
		public A XAxisTickStrokeThickness(Double xAxisTickStrokeThickness)
		{
			this.Model.XAxisTickStrokeThickness = xAxisTickStrokeThickness;
			return (A)this;
		}
		///<summary>
		///Sets the thickness to apply to tickmarks along the Y-axis.
		///</summary>
		public A YAxisTickStrokeThickness(Double yAxisTickStrokeThickness)
		{
			this.Model.YAxisTickStrokeThickness = yAxisTickStrokeThickness;
			return (A)this;
		}
		///<summary>
		///Sets the Text to display below the X-axis.
		///</summary>
		public A XAxisTitle(string xAxisTitle)
		{
			this.Model.XAxisTitle = xAxisTitle;
			return (A)this;
		}
		///<summary>
		///Sets the Text to display to the left of the Y-axis.
		///</summary>
		public A YAxisTitle(string yAxisTitle)
		{
			this.Model.YAxisTitle = yAxisTitle;
			return (A)this;
		}
		///<summary>
		///Sets the color to apply to minor gridlines along the X-axis.
		///</summary>
		public A XAxisMinorStroke(string xAxisMinorStroke)
		{
			this.Model.XAxisMinorStroke = xAxisMinorStroke;
			return (A)this;
		}
		///<summary>
		///Sets the color to apply to minor gridlines along the X-axis.
		///</summary>
		public A XAxisMinorStroke(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.XAxisMinorStroke = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets the color to apply to minor gridlines along the Y-axis.
		///</summary>
		public A YAxisMinorStroke(string yAxisMinorStroke)
		{
			this.Model.YAxisMinorStroke = yAxisMinorStroke;
			return (A)this;
		}
		///<summary>
		///Sets the color to apply to minor gridlines along the Y-axis.
		///</summary>
		public A YAxisMinorStroke(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.YAxisMinorStroke = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets the angle of rotation for labels along the X-axis.
		///</summary>
		public A XAxisLabelAngle(Double xAxisLabelAngle)
		{
			this.Model.XAxisLabelAngle = xAxisLabelAngle;
			return (A)this;
		}
		///<summary>
		///Sets the angle of rotation for labels along the Y-axis.
		///</summary>
		public A YAxisLabelAngle(Double yAxisLabelAngle)
		{
			this.Model.YAxisLabelAngle = yAxisLabelAngle;
			return (A)this;
		}
		///<summary>
		///Sets the distance between the X-axis and the bottom of the chart.
		///</summary>
		public A XAxisExtent(Double xAxisExtent)
		{
			this.Model.XAxisExtent = xAxisExtent;
			return (A)this;
		}
		///<summary>
		///Sets the distance between the Y-axis and the left edge of the chart.
		///</summary>
		public A YAxisExtent(Double yAxisExtent)
		{
			this.Model.YAxisExtent = yAxisExtent;
			return (A)this;
		}
		///<summary>
		///Sets the angle of rotation for the X-axis title.
		///</summary>
		public A XAxisTitleAngle(Double xAxisTitleAngle)
		{
			this.Model.XAxisTitleAngle = xAxisTitleAngle;
			return (A)this;
		}
		///<summary>
		///Sets the angle of rotation for the Y-axis title.
		///</summary>
		public A YAxisTitleAngle(Double yAxisTitleAngle)
		{
			this.Model.YAxisTitleAngle = yAxisTitleAngle;
			return (A)this;
		}
		///<summary>
		///Sets whether to invert the direction of the X-axis by placing the first data items on the right side of the chart.
		///</summary>
		public A XAxisInverted(bool xAxisInverted)
		{
			this.Model.XAxisInverted = xAxisInverted;
			return (A)this;
		}
		///<summary>
		///Sets whether to invert the direction of the Y-axis by placing the minimum numeric value at the top of the chart.
		///</summary>
		public A YAxisInverted(bool yAxisInverted)
		{
			this.Model.YAxisInverted = yAxisInverted;
			return (A)this;
		}
		///<summary>
		///Sets Horizontal alignment of the X-axis title.
		///</summary>
		public A XAxisTitleAlignment(HorizontalAlignment xAxisTitleAlignment)
		{
			this.Model.XAxisTitleAlignment = xAxisTitleAlignment;
			return (A)this;
		}
		///<summary>
		///Sets Vertical alignment of the Y-axis title.
		///</summary>
		public A YAxisTitleAlignment(VerticalAlignment yAxisTitleAlignment)
		{
			this.Model.YAxisTitleAlignment = yAxisTitleAlignment;
			return (A)this;
		}
		///<summary>
		///Sets Horizontal alignment of X-axis labels.
		///</summary>
		public A XAxisLabelHorizontalAlignment(HorizontalAlignment xAxisLabelHorizontalAlignment)
		{
			this.Model.XAxisLabelHorizontalAlignment = xAxisLabelHorizontalAlignment;
			return (A)this;
		}
		///<summary>
		///Sets Horizontal alignment of Y-axis labels.
		///</summary>
		public A YAxisLabelHorizontalAlignment(HorizontalAlignment yAxisLabelHorizontalAlignment)
		{
			this.Model.YAxisLabelHorizontalAlignment = yAxisLabelHorizontalAlignment;
			return (A)this;
		}
		///<summary>
		///Sets Vertical alignment of X-axis labels.
		///</summary>
		public A XAxisLabelVerticalAlignment(VerticalAlignment xAxisLabelVerticalAlignment)
		{
			this.Model.XAxisLabelVerticalAlignment = xAxisLabelVerticalAlignment;
			return (A)this;
		}
		///<summary>
		///Sets Vertical alignment of Y-axis labels.
		///</summary>
		public A YAxisLabelVerticalAlignment(VerticalAlignment yAxisLabelVerticalAlignment)
		{
			this.Model.YAxisLabelVerticalAlignment = yAxisLabelVerticalAlignment;
			return (A)this;
		}
		///<summary>
		///Sets Visibility of X-axis labels.
		///</summary>
		public A XAxisLabelVisibility(Visibility xAxisLabelVisibility)
		{
			this.Model.XAxisLabelVisibility = xAxisLabelVisibility;
			return (A)this;
		}
		///<summary>
		///Sets Visibility of Y-axis labels.
		///</summary>
		public A YAxisLabelVisibility(Visibility yAxisLabelVisibility)
		{
			this.Model.YAxisLabelVisibility = yAxisLabelVisibility;
			return (A)this;
		}
		///<summary>
		///The location of Y-axis labels, relative to the plot area.
		///</summary>
		public A YAxisLabelLocation(AxisLabelsLocation yAxisLabelLocation)
		{
			this.Model.YAxisLabelLocation = yAxisLabelLocation;
			return (A)this;
		}
	}
}
