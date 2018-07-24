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
	///class describing x y chart object.
	///</summary>
	public abstract partial class XYChartModel
		: DomainChartModel
	{
#region Public Properties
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
		///Gets or sets the Text to display below the X-axis.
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
		///Gets or sets the Text to display to the left of the Y-axis.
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
		///Gets or sets the distance between the X-axis and the bottom of the chart.
		///</summary>
		public Double? XAxisExtent
		{
			get
			{
				return GetDouble("xAxisExtent");
			}
			set
			{
				SetDouble("xAxisExtent", value);
			}
		}

		///<summary>
		///Gets or sets the distance between the Y-axis and the left edge of the chart.
		///</summary>
		public Double? YAxisExtent
		{
			get
			{
				return GetDouble("yAxisExtent");
			}
			set
			{
				SetDouble("yAxisExtent", value);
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
		///Gets or sets whether to invert the direction of the X-axis by placing the first data items on the right side of the chart.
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
		///Gets or sets whether to invert the direction of the Y-axis by placing the minimum numeric value at the top of the chart.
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
		///Gets or sets Horizontal alignment of the X-axis title.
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
		///Gets or sets Vertical alignment of the Y-axis title.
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
		///Gets or sets Horizontal alignment of X-axis labels.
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
		///Gets or sets Horizontal alignment of Y-axis labels.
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
		///Gets or sets Vertical alignment of X-axis labels.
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
		///Gets or sets Vertical alignment of Y-axis labels.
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
		///Gets or sets Visibility of X-axis labels.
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
		///Gets or sets Visibility of Y-axis labels.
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
		///The location of Y-axis labels, relative to the plot area.
		///</summary>
		public AxisLabelsLocation? YAxisLabelLocation
		{
			get
			{
				return GetStringEnum<AxisLabelsLocation>("yAxisLabelLocation");
			}
			set
			{
				this.SetCamelizedStringEnum("yAxisLabelLocation", value);
			}
		}

#endregion
	}
}
