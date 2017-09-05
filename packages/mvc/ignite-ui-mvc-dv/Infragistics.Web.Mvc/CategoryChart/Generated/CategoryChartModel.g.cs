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
	{
#region Public Properties
		///<summary>
		///Gets or sets the left margin of chart title 
		///</summary>
		public Double? TitleLeftMargin
		{
			get
			{
				return GetDouble("titleLeftMargin");
			}
			set
			{
				SetDouble("titleLeftMargin", value);
			}
		}

		///<summary>
		///Gets or sets the right margin of chart title 
		///</summary>
		public Double? TitleRightMargin
		{
			get
			{
				return GetDouble("titleRightMargin");
			}
			set
			{
				SetDouble("titleRightMargin", value);
			}
		}

		///<summary>
		///Gets or sets the top margin of chart title 
		///</summary>
		public Double? TitleTopMargin
		{
			get
			{
				return GetDouble("titleTopMargin");
			}
			set
			{
				SetDouble("titleTopMargin", value);
			}
		}

		///<summary>
		///Gets or sets the bottom margin of chart title 
		///</summary>
		public Double? TitleBottomMargin
		{
			get
			{
				return GetDouble("titleBottomMargin");
			}
			set
			{
				SetDouble("titleBottomMargin", value);
			}
		}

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
		///Gets or sets the duration used for animating series plots when the data is changing
		///</summary>
		public Int32? TransitionDuration
		{
			get
			{
				return GetInt("transitionDuration");
			}
			set
			{
				SetInt("transitionDuration", value);
			}
		}

		///<summary>
		///Gets or sets the left margin of labels on the X-axis
		///</summary>
		public Double? XAxisLabelLeftMargin
		{
			get
			{
				return GetDouble("xAxisLabelLeftMargin");
			}
			set
			{
				SetDouble("xAxisLabelLeftMargin", value);
			}
		}

		///<summary>
		///Gets or sets the top margin of labels on the X-axis
		///</summary>
		public Double? XAxisLabelTopMargin
		{
			get
			{
				return GetDouble("xAxisLabelTopMargin");
			}
			set
			{
				SetDouble("xAxisLabelTopMargin", value);
			}
		}

		///<summary>
		///Gets or sets the right margin of labels on the X-axis
		///</summary>
		public Double? XAxisLabelRightMargin
		{
			get
			{
				return GetDouble("xAxisLabelRightMargin");
			}
			set
			{
				SetDouble("xAxisLabelRightMargin", value);
			}
		}

		///<summary>
		///Gets or sets the bottom margin of labels on the X-axis
		///</summary>
		public Double? XAxisLabelBottomMargin
		{
			get
			{
				return GetDouble("xAxisLabelBottomMargin");
			}
			set
			{
				SetDouble("xAxisLabelBottomMargin", value);
			}
		}

		///<summary>
		///Gets or sets the left margin of labels on the Y-axis
		///</summary>
		public Double? YAxisLabelLeftMargin
		{
			get
			{
				return GetDouble("yAxisLabelLeftMargin");
			}
			set
			{
				SetDouble("yAxisLabelLeftMargin", value);
			}
		}

		///<summary>
		///Gets or sets the top margin of labels on the Y-axis
		///</summary>
		public Double? YAxisLabelTopMargin
		{
			get
			{
				return GetDouble("yAxisLabelTopMargin");
			}
			set
			{
				SetDouble("yAxisLabelTopMargin", value);
			}
		}

		///<summary>
		///Gets or sets the right margin of labels on the Y-axis
		///</summary>
		public Double? YAxisLabelRightMargin
		{
			get
			{
				return GetDouble("yAxisLabelRightMargin");
			}
			set
			{
				SetDouble("yAxisLabelRightMargin", value);
			}
		}

		///<summary>
		///Gets or sets the bottom margin of labels on the Y-axis
		///</summary>
		public Double? YAxisLabelBottomMargin
		{
			get
			{
				return GetDouble("yAxisLabelBottomMargin");
			}
			set
			{
				SetDouble("yAxisLabelBottomMargin", value);
			}
		}

		///<summary>
		///Gets or sets color of labels on the X-axis
		///</summary>
		public string XAxisLabelTextColor
		{
			get
			{
				return GetJSLiteral("xAxisLabelTextColor");
			}
			set
			{
				SetBrush("xAxisLabelTextColor", value);
			}
		}

		///<summary>
		///Gets or sets color of labels on the Y-axis
		///</summary>
		public string YAxisLabelTextColor
		{
			get
			{
				return GetJSLiteral("yAxisLabelTextColor");
			}
			set
			{
				SetBrush("yAxisLabelTextColor", value);
			}
		}

		///<summary>
		///Gets or sets the left margin of chart subtitle 
		///</summary>
		public Double? SubtitleLeftMargin
		{
			get
			{
				return GetDouble("subtitleLeftMargin");
			}
			set
			{
				SetDouble("subtitleLeftMargin", value);
			}
		}

		///<summary>
		///Gets or sets the top margin of chart subtitle 
		///</summary>
		public Double? SubtitleTopMargin
		{
			get
			{
				return GetDouble("subtitleTopMargin");
			}
			set
			{
				SetDouble("subtitleTopMargin", value);
			}
		}

		///<summary>
		///Gets or sets the right margin of chart subtitle 
		///</summary>
		public Double? SubtitleRightMargin
		{
			get
			{
				return GetDouble("subtitleRightMargin");
			}
			set
			{
				SetDouble("subtitleRightMargin", value);
			}
		}

		///<summary>
		///Gets or sets the bottom margin of chart subtitle 
		///</summary>
		public Double? SubtitleBottomMargin
		{
			get
			{
				return GetDouble("subtitleBottomMargin");
			}
			set
			{
				SetDouble("subtitleBottomMargin", value);
			}
		}

		///<summary>
		///Gets or sets color of chart subtitle
		///</summary>
		public string SubtitleTextColor
		{
			get
			{
				return GetJSLiteral("subtitleTextColor");
			}
			set
			{
				SetBrush("subtitleTextColor", value);
			}
		}

		///<summary>
		///Gets or sets color of chart title
		///</summary>
		public string TitleTextColor
		{
			get
			{
				return GetJSLiteral("titleTextColor");
			}
			set
			{
				SetBrush("titleTextColor", value);
			}
		}

		///<summary>
		///Gets or sets the left margin of the chart content.
		///</summary>
		public Double? LeftMargin
		{
			get
			{
				return GetDouble("leftMargin");
			}
			set
			{
				SetDouble("leftMargin", value);
			}
		}

		///<summary>
		///Gets or sets the top margin of the chart content.
		///</summary>
		public Double? TopMargin
		{
			get
			{
				return GetDouble("topMargin");
			}
			set
			{
				SetDouble("topMargin", value);
			}
		}

		///<summary>
		///Gets or sets the right margin of the chart content.
		///</summary>
		public Double? RightMargin
		{
			get
			{
				return GetDouble("rightMargin");
			}
			set
			{
				SetDouble("rightMargin", value);
			}
		}

		///<summary>
		///Gets or sets the bottom margin around the chart content.
		///</summary>
		public Double? BottomMargin
		{
			get
			{
				return GetDouble("bottomMargin");
			}
			set
			{
				SetDouble("bottomMargin", value);
			}
		}

		///<summary>
		///Gets or sets the margin around a title on the X-axis
		///</summary>
		public Double? XAxisTitleMargin
		{
			get
			{
				return GetDouble("xAxisTitleMargin");
			}
			set
			{
				SetDouble("xAxisTitleMargin", value);
			}
		}

		///<summary>
		///Gets or sets the margin around a title on the Y-axis
		///</summary>
		public Double? YAxisTitleMargin
		{
			get
			{
				return GetDouble("yAxisTitleMargin");
			}
			set
			{
				SetDouble("yAxisTitleMargin", value);
			}
		}

		///<summary>
		///Gets or sets the left margin of a title on the X-axis
		///</summary>
		public Double? XAxisTitleLeftMargin
		{
			get
			{
				return GetDouble("xAxisTitleLeftMargin");
			}
			set
			{
				SetDouble("xAxisTitleLeftMargin", value);
			}
		}

		///<summary>
		///Gets or sets the left margin of a title on the Y-axis
		///</summary>
		public Double? YAxisTitleLeftMargin
		{
			get
			{
				return GetDouble("yAxisTitleLeftMargin");
			}
			set
			{
				SetDouble("yAxisTitleLeftMargin", value);
			}
		}

		///<summary>
		///Gets or sets the top margin of a title on the X-axis
		///</summary>
		public Double? XAxisTitleTopMargin
		{
			get
			{
				return GetDouble("xAxisTitleTopMargin");
			}
			set
			{
				SetDouble("xAxisTitleTopMargin", value);
			}
		}

		///<summary>
		///Gets or sets the top margin of a title on the Y-axis
		///</summary>
		public Double? YAxisTitleTopMargin
		{
			get
			{
				return GetDouble("yAxisTitleTopMargin");
			}
			set
			{
				SetDouble("yAxisTitleTopMargin", value);
			}
		}

		///<summary>
		///Gets or sets the right margin of a title on the X-axis
		///</summary>
		public Double? XAxisTitleRightMargin
		{
			get
			{
				return GetDouble("xAxisTitleRightMargin");
			}
			set
			{
				SetDouble("xAxisTitleRightMargin", value);
			}
		}

		///<summary>
		///Gets or sets the right margin of a title on the Y-axis
		///</summary>
		public Double? YAxisTitleRightMargin
		{
			get
			{
				return GetDouble("yAxisTitleRightMargin");
			}
			set
			{
				SetDouble("yAxisTitleRightMargin", value);
			}
		}

		///<summary>
		///Gets or sets the bottom margin of a title on the X-axis
		///</summary>
		public Double? XAxisTitleBottomMargin
		{
			get
			{
				return GetDouble("xAxisTitleBottomMargin");
			}
			set
			{
				SetDouble("xAxisTitleBottomMargin", value);
			}
		}

		///<summary>
		///Gets or sets the bottom margin of a title on the Y-axis
		///</summary>
		public Double? YAxisTitleBottomMargin
		{
			get
			{
				return GetDouble("yAxisTitleBottomMargin");
			}
			set
			{
				SetDouble("yAxisTitleBottomMargin", value);
			}
		}

		///<summary>
		///Gets or sets color of title on the X-axis 
		///</summary>
		public string XAxisTitleTextColor
		{
			get
			{
				return GetJSLiteral("xAxisTitleTextColor");
			}
			set
			{
				SetBrush("xAxisTitleTextColor", value);
			}
		}

		///<summary>
		///Gets or sets color of title on the Y-axis
		///</summary>
		public string YAxisTitleTextColor
		{
			get
			{
				return GetJSLiteral("yAxisTitleTextColor");
			}
			set
			{
				SetBrush("yAxisTitleTextColor", value);
			}
		}

		///<summary>
		///Gets or sets CSS font property for title on X-axis
		///</summary>
		public string XAxisTitleTextStyle
		{
			get
			{
				return GetString("xAxisTitleTextStyle");
			}
			set
			{
				SetString("xAxisTitleTextStyle", value);
			}
		}

		///<summary>
		///Gets or sets CSS font property for title on Y-axis
		///</summary>
		public string YAxisTitleTextStyle
		{
			get
			{
				return GetString("yAxisTitleTextStyle");
			}
			set
			{
				SetString("yAxisTitleTextStyle", value);
			}
		}

		///<summary>
		///Gets or sets CSS font property for labels on X-axis
		///</summary>
		public string XAxisLabelTextStyle
		{
			get
			{
				return GetString("xAxisLabelTextStyle");
			}
			set
			{
				SetString("xAxisLabelTextStyle", value);
			}
		}

		///<summary>
		///Gets or sets CSS font property for labels on Y-axis
		///</summary>
		public string YAxisLabelTextStyle
		{
			get
			{
				return GetString("yAxisLabelTextStyle");
			}
			set
			{
				SetString("yAxisLabelTextStyle", value);
			}
		}

		///<summary>
		///Gets or sets CSS font property for the chart subtitle
		///</summary>
		public string SubtitleTextStyle
		{
			get
			{
				return GetString("subtitleTextStyle");
			}
			set
			{
				SetString("subtitleTextStyle", value);
			}
		}

		///<summary>
		///Gets or sets CSS font property for the chart title
		///</summary>
		public string TitleTextStyle
		{
			get
			{
				return GetString("titleTextStyle");
			}
			set
			{
				SetString("titleTextStyle", value);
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
		///Gets or sets whether the chart can be horizontally zoomed through user interaction.
		///</summary>
		public bool? IsHorizontalZoomEnabled
		{
			get
			{
				return GetBool("isHorizontalZoomEnabled");
			}
			set
			{
				SetBool("isHorizontalZoomEnabled", value);
			}
		}

		///<summary>
		///Gets or sets whether the chart can be vertically zoomed through user interaction.
		///</summary>
		public bool? IsVerticalZoomEnabled
		{
			get
			{
				return GetBool("isVerticalZoomEnabled");
			}
			set
			{
				SetBool("isVerticalZoomEnabled", value);
			}
		}

		///<summary>
		///Gets or sets text to display above the plot area.
		///</summary>
		public string Title
		{
			get
			{
				return GetString("title");
			}
			set
			{
				SetString("title", value);
			}
		}

		///<summary>
		///Gets or sets text to display below the chart Title, above the plot area.
		///</summary>
		public string Subtitle
		{
			get
			{
				return GetString("subtitle");
			}
			set
			{
				SetString("subtitle", value);
			}
		}

		///<summary>
		///Gets or sets horizontal alignment which determines the title position, relative to the left and right edges of the chart.
		///</summary>
		public HorizontalAlignment? TitleAlignment
		{
			get
			{
				return GetStringEnum<HorizontalAlignment>("titleAlignment");
			}
			set
			{
				this.SetCamelizedStringEnum("titleAlignment", value);
			}
		}

		///<summary>
		///Gets or sets horizontal alignment which determines the subtitle position, relative to the left and right edges of the chart.
		///</summary>
		public HorizontalAlignment? SubtitleAlignment
		{
			get
			{
				return GetStringEnum<HorizontalAlignment>("subtitleAlignment");
			}
			set
			{
				this.SetCamelizedStringEnum("subtitleAlignment", value);
			}
		}

		///<summary>
		///Gets or sets the behavior that determines how unknown values will be plotted on the chart.
		///</summary>
		///<remarks>
		///Null and Double.NaN are two examples of unknown values.
		///</remarks>
		public UnknownValuePlotting? UnknownValuePlotting
		{
			get
			{
				return GetStringEnum<UnknownValuePlotting>("unknownValuePlotting");
			}
			set
			{
				this.SetCamelizedStringEnum("unknownValuePlotting", value);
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
		///Gets or sets the color to apply to major gridlines along the X-axis.
		///</summary>
		public string XAxisMajorStroke
		{
			get
			{
				return GetJSLiteral("xAxisMajorStroke");
			}
			set
			{
				SetBrush("xAxisMajorStroke", value);
			}
		}

		///<summary>
		///Gets or sets the color to apply to major gridlines along the Y-axis.
		///</summary>
		public string YAxisMajorStroke
		{
			get
			{
				return GetJSLiteral("yAxisMajorStroke");
			}
			set
			{
				SetBrush("yAxisMajorStroke", value);
			}
		}

		///<summary>
		///Gets or sets the thickness to apply to major gridlines along the X-axis.
		///</summary>
		public Double? XAxisMajorStrokeThickness
		{
			get
			{
				return GetDouble("xAxisMajorStrokeThickness");
			}
			set
			{
				SetDouble("xAxisMajorStrokeThickness", value);
			}
		}

		///<summary>
		///Gets or sets the thickness to apply to major gridlines along the Y-axis.
		///</summary>
		public Double? YAxisMajorStrokeThickness
		{
			get
			{
				return GetDouble("yAxisMajorStrokeThickness");
			}
			set
			{
				SetDouble("yAxisMajorStrokeThickness", value);
			}
		}

		///<summary>
		///Gets or sets the thickness to apply to minor gridlines along the X-axis.
		///</summary>
		public Double? XAxisMinorStrokeThickness
		{
			get
			{
				return GetDouble("xAxisMinorStrokeThickness");
			}
			set
			{
				SetDouble("xAxisMinorStrokeThickness", value);
			}
		}

		///<summary>
		///Gets or sets the thickness to apply to minor gridlines along the Y-axis.
		///</summary>
		public Double? YAxisMinorStrokeThickness
		{
			get
			{
				return GetDouble("yAxisMinorStrokeThickness");
			}
			set
			{
				SetDouble("yAxisMinorStrokeThickness", value);
			}
		}

		///<summary>
		///Gets or sets the color to apply to stripes along the X-axis.
		///</summary>
		public string XAxisStrip
		{
			get
			{
				return GetJSLiteral("xAxisStrip");
			}
			set
			{
				SetBrush("xAxisStrip", value);
			}
		}

		///<summary>
		///Gets or sets the color to apply to stripes along the Y-axis.
		///</summary>
		public string YAxisStrip
		{
			get
			{
				return GetJSLiteral("yAxisStrip");
			}
			set
			{
				SetBrush("yAxisStrip", value);
			}
		}

		///<summary>
		///Gets or sets the color to apply to the X-axis line.
		///</summary>
		public string XAxisStroke
		{
			get
			{
				return GetJSLiteral("xAxisStroke");
			}
			set
			{
				SetBrush("xAxisStroke", value);
			}
		}

		///<summary>
		///Gets or sets the color to apply to the Y-axis line.
		///</summary>
		public string YAxisStroke
		{
			get
			{
				return GetJSLiteral("yAxisStroke");
			}
			set
			{
				SetBrush("yAxisStroke", value);
			}
		}

		///<summary>
		///Gets or sets the thickness to apply to the X-axis line.
		///</summary>
		public Double? XAxisStrokeThickness
		{
			get
			{
				return GetDouble("xAxisStrokeThickness");
			}
			set
			{
				SetDouble("xAxisStrokeThickness", value);
			}
		}

		///<summary>
		///Gets or sets the thickness to apply to the Y-axis line.
		///</summary>
		public Double? YAxisStrokeThickness
		{
			get
			{
				return GetDouble("yAxisStrokeThickness");
			}
			set
			{
				SetDouble("yAxisStrokeThickness", value);
			}
		}

		///<summary>
		///Gets or sets the length of tickmarks along the X-axis.
		///</summary>
		public Double? XAxisTickLength
		{
			get
			{
				return GetDouble("xAxisTickLength");
			}
			set
			{
				SetDouble("xAxisTickLength", value);
			}
		}

		///<summary>
		///Gets or sets the length of tickmarks along the Y-axis.
		///</summary>
		public Double? YAxisTickLength
		{
			get
			{
				return GetDouble("yAxisTickLength");
			}
			set
			{
				SetDouble("yAxisTickLength", value);
			}
		}

		///<summary>
		///Gets or sets the color to apply to tickmarks along the X-axis.
		///</summary>
		public string XAxisTickStroke
		{
			get
			{
				return GetJSLiteral("xAxisTickStroke");
			}
			set
			{
				SetBrush("xAxisTickStroke", value);
			}
		}

		///<summary>
		///Gets or sets the color to apply to tickmarks along the Y-axis.
		///</summary>
		public string YAxisTickStroke
		{
			get
			{
				return GetJSLiteral("yAxisTickStroke");
			}
			set
			{
				SetBrush("yAxisTickStroke", value);
			}
		}

		///<summary>
		///Gets or sets the thickness to apply to tickmarks along the X-axis.
		///</summary>
		public Double? XAxisTickStrokeThickness
		{
			get
			{
				return GetDouble("xAxisTickStrokeThickness");
			}
			set
			{
				SetDouble("xAxisTickStrokeThickness", value);
			}
		}

		///<summary>
		///Gets or sets the thickness to apply to tickmarks along the Y-axis.
		///</summary>
		public Double? YAxisTickStrokeThickness
		{
			get
			{
				return GetDouble("yAxisTickStrokeThickness");
			}
			set
			{
				SetDouble("yAxisTickStrokeThickness", value);
			}
		}

		///<summary>
		///Text to display below the X-axis.
		///</summary>
		public string XAxisTitle
		{
			get
			{
				return GetString("xAxisTitle");
			}
			set
			{
				SetString("xAxisTitle", value);
			}
		}

		///<summary>
		///Text to display to the left of the Y-axis.
		///</summary>
		public string YAxisTitle
		{
			get
			{
				return GetString("yAxisTitle");
			}
			set
			{
				SetString("yAxisTitle", value);
			}
		}

		///<summary>
		///Gets or sets the color to apply to minor gridlines along the X-axis.
		///</summary>
		public string XAxisMinorStroke
		{
			get
			{
				return GetJSLiteral("xAxisMinorStroke");
			}
			set
			{
				SetBrush("xAxisMinorStroke", value);
			}
		}

		///<summary>
		///Gets or sets the color to apply to minor gridlines along the Y-axis.
		///</summary>
		public string YAxisMinorStroke
		{
			get
			{
				return GetJSLiteral("yAxisMinorStroke");
			}
			set
			{
				SetBrush("yAxisMinorStroke", value);
			}
		}

		///<summary>
		///Gets or sets the angle of rotation for labels along the X-axis.
		///</summary>
		public Double? XAxisLabelAngle
		{
			get
			{
				return GetDouble("xAxisLabelAngle");
			}
			set
			{
				SetDouble("xAxisLabelAngle", value);
			}
		}

		///<summary>
		///Gets or sets the angle of rotation for labels along the Y-axis.
		///</summary>
		public Double? YAxisLabelAngle
		{
			get
			{
				return GetDouble("yAxisLabelAngle");
			}
			set
			{
				SetDouble("yAxisLabelAngle", value);
			}
		}

		///<summary>
		///Gets or sets the angle of rotation for the X-axis title.
		///</summary>
		public Double? XAxisTitleAngle
		{
			get
			{
				return GetDouble("xAxisTitleAngle");
			}
			set
			{
				SetDouble("xAxisTitleAngle", value);
			}
		}

		///<summary>
		///Gets or sets the angle of rotation for the Y-axis title.
		///</summary>
		public Double? YAxisTitleAngle
		{
			get
			{
				return GetDouble("yAxisTitleAngle");
			}
			set
			{
				SetDouble("yAxisTitleAngle", value);
			}
		}

		///<summary>
		///Gets or sets the rendering resolution for series in this chart.
		///</summary>
		///<remarks>
		///Where n = Resolution, for every n horizontal pixels, combine all items into a single datapoint.  When Resolution = 0, all datapoints will be rendered as graphical objects.  Charts with a higher resolution will have faster performance.
		///</remarks>
		public Double? Resolution
		{
			get
			{
				return GetDouble("resolution");
			}
			set
			{
				SetDouble("resolution", value);
			}
		}

		///<summary>
		///Gets or sets the formula used for calculating trend lines in this chart.
		///</summary>
		public TrendLineType? TrendLineType
		{
			get
			{
				return GetStringEnum<TrendLineType>("trendLineType");
			}
			set
			{
				this.SetCamelizedStringEnum("trendLineType", value);
			}
		}

		///<summary>
		///Gets or sets the thickness of the chart series. Depending on the ChartType, this can be the main brush used, or just the outline.
		///</summary>
		public Double? Thickness
		{
			get
			{
				return GetDouble("thickness");
			}
			set
			{
				SetDouble("thickness", value);
			}
		}

		///<summary>
		///Gets or sets the thickness of the trend lines in this chart.
		///</summary>
		public Double? TrendLineThickness
		{
			get
			{
				return GetDouble("trendLineThickness");
			}
			set
			{
				SetDouble("trendLineThickness", value);
			}
		}

		///<summary>
		///Gets or sets whether the direction of the X-axis is inverted, placing the first data items on the right side instead of left side
		///</summary>
		public bool? XAxisInverted
		{
			get
			{
				return GetBool("xAxisInverted");
			}
			set
			{
				SetBool("xAxisInverted", value);
			}
		}

		///<summary>
		///Gets or sets whether the direction of the Y-axis is inverted, placing minimum numeric value at the top of the axis instead of bottom
		///</summary>
		public bool? YAxisInverted
		{
			get
			{
				return GetBool("yAxisInverted");
			}
			set
			{
				SetBool("yAxisInverted", value);
			}
		}

		///<summary>
		///Gets or sets the horizontal alignment of the X-axis title.
		///</summary>
		public HorizontalAlignment? XAxisTitleAlignment
		{
			get
			{
				return GetStringEnum<HorizontalAlignment>("xAxisTitleAlignment");
			}
			set
			{
				this.SetCamelizedStringEnum("xAxisTitleAlignment", value);
			}
		}

		///<summary>
		///Gets or sets the vertical alignment of the Y-axis title.
		///</summary>
		public VerticalAlignment? YAxisTitleAlignment
		{
			get
			{
				return GetStringEnum<VerticalAlignment>("yAxisTitleAlignment");
			}
			set
			{
				this.SetCamelizedStringEnum("yAxisTitleAlignment", value);
			}
		}

		///<summary>
		///Gets or sets the horizontal alignment of X-axis labels.
		///</summary>
		public HorizontalAlignment? XAxisLabelHorizontalAlignment
		{
			get
			{
				return GetStringEnum<HorizontalAlignment>("xAxisLabelHorizontalAlignment");
			}
			set
			{
				this.SetCamelizedStringEnum("xAxisLabelHorizontalAlignment", value);
			}
		}

		///<summary>
		///Gets or sets the horizontal alignment of Y-axis labels.
		///</summary>
		public HorizontalAlignment? YAxisLabelHorizontalAlignment
		{
			get
			{
				return GetStringEnum<HorizontalAlignment>("yAxisLabelHorizontalAlignment");
			}
			set
			{
				this.SetCamelizedStringEnum("yAxisLabelHorizontalAlignment", value);
			}
		}

		///<summary>
		///Gets or sets the vertical alignment of X-axis labels.
		///</summary>
		public VerticalAlignment? XAxisLabelVerticalAlignment
		{
			get
			{
				return GetStringEnum<VerticalAlignment>("xAxisLabelVerticalAlignment");
			}
			set
			{
				this.SetCamelizedStringEnum("xAxisLabelVerticalAlignment", value);
			}
		}

		///<summary>
		///Gets or sets the vertical alignment of Y-axis labels.
		///</summary>
		public VerticalAlignment? YAxisLabelVerticalAlignment
		{
			get
			{
				return GetStringEnum<VerticalAlignment>("yAxisLabelVerticalAlignment");
			}
			set
			{
				this.SetCamelizedStringEnum("yAxisLabelVerticalAlignment", value);
			}
		}

		///<summary>
		///Gets or sets the visibility of X-axis labels.
		///</summary>
		public Visibility? XAxisLabelVisibility
		{
			get
			{
				return GetStringEnum<Visibility>("xAxisLabelVisibility");
			}
			set
			{
				this.SetCamelizedStringEnum("xAxisLabelVisibility", value);
			}
		}

		///<summary>
		///Gets or sets the visibility of Y-axis labels.
		///</summary>
		public Visibility? YAxisLabelVisibility
		{
			get
			{
				return GetStringEnum<Visibility>("yAxisLabelVisibility");
			}
			set
			{
				this.SetCamelizedStringEnum("yAxisLabelVisibility", value);
			}
		}

		///<summary>
		///Gets or sets a value indicating whether grid and tick lines are aligned to device pixels.
		///</summary>
		///<value>
		///<c>true</c> if grid and tick lines are aligned to device pixels; otherwise, <c>false</c>.
		///</value>
		public bool? AlignsGridLinesToPixels
		{
			get
			{
				return GetBool("alignsGridLinesToPixels");
			}
			set
			{
				SetBool("alignsGridLinesToPixels", value);
			}
		}

#endregion
	}
}
