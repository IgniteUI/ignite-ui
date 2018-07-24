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
	///class describing domain chart object.
	///</summary>
	public abstract partial class DomainChartModel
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
		///Gets or sets whether the chart can be horizontally zoomed through user interactions. 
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
		///Gets or sets whether the chart can be vertically zoomed through user interactions.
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
		///Gets or sets text to display below the Title, above the plot area.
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
		///Gets or sets horizontal alignment which determines the title position, relative to the left and right edges of the control.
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
		///Gets or sets horizontal alignment which determines the subtitle position, relative to the left and right edges of the control.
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
		///Gets or sets the rendering resolution for all series in this chart.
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
		///Gets or sets the thickness for all series in this chart. Depending on the ChartType, this can be the main brush used, or just the outline.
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
		///Gets or sets the maximum number of markers displyed in the plot area of the chart.
		///</summary>
		public Int32? MarkerMaxCount
		{
			get
			{
				return GetInt("markerMaxCount");
			}
			set
			{
				SetInt("markerMaxCount", value);
			}
		}

		///<summary>
		///Gets or sets the formula used for calculating trend lines in this chart.
		///</summary>
		///<remarks>This property applies only to these chart types: point, line, spline, and bubble </remarks>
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
		///Gets or sets the thickness of the trend lines in this chart.
		///</summary>
		///<remarks>This property applies only to these chart types: point, line, spline, and bubble </remarks>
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

		public Int32? TrendLinePeriod
		{
			get
			{
				return GetInt("trendLinePeriod");
			}
			set
			{
				SetInt("trendLinePeriod", value);
			}
		}

#endregion
	}
}
