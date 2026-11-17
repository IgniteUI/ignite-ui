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
	///class describing sparkline object.
	///</summary>
	public partial class SparklineModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the sparkline brush.
		///</summary>
		public string Brush
		{
			get
			{
				return GetJSLiteral("brush");
			}
			set
			{
				SetBrush("brush", value);
			}
		}

		///<summary>
		///Gets or sets the negative brush of the sparkline.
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
		///Gets or sets the marker brush of the sparkline.
		///</summary>
		public string MarkerBrush
		{
			get
			{
				return GetJSLiteral("markerBrush");
			}
			set
			{
				SetBrush("markerBrush", value);
			}
		}

		///<summary>
		///Gets or sets the negative marker brush of the sparkline.
		///</summary>
		public string NegativeMarkerBrush
		{
			get
			{
				return GetJSLiteral("negativeMarkerBrush");
			}
			set
			{
				SetBrush("negativeMarkerBrush", value);
			}
		}

		///<summary>
		///Gets or sets the first marker brush of the sparkline.
		///</summary>
		public string FirstMarkerBrush
		{
			get
			{
				return GetJSLiteral("firstMarkerBrush");
			}
			set
			{
				SetBrush("firstMarkerBrush", value);
			}
		}

		///<summary>
		///Gets or sets the last marker brush of the sparkline.
		///</summary>
		public string LastMarkerBrush
		{
			get
			{
				return GetJSLiteral("lastMarkerBrush");
			}
			set
			{
				SetBrush("lastMarkerBrush", value);
			}
		}

		///<summary>
		///Gets or sets the high marker brush of the sparkline.
		///</summary>
		public string HighMarkerBrush
		{
			get
			{
				return GetJSLiteral("highMarkerBrush");
			}
			set
			{
				SetBrush("highMarkerBrush", value);
			}
		}

		///<summary>
		///Gets or sets the low marker brush of the sparkline.
		///</summary>
		public string LowMarkerBrush
		{
			get
			{
				return GetJSLiteral("lowMarkerBrush");
			}
			set
			{
				SetBrush("lowMarkerBrush", value);
			}
		}

		///<summary>
		///Gets or sets the trendline brush of the sparkline.
		///</summary>
		public string TrendLineBrush
		{
			get
			{
				return GetJSLiteral("trendLineBrush");
			}
			set
			{
				SetBrush("trendLineBrush", value);
			}
		}

		///<summary>
		///Gets or sets the horizontal axis line brush of the sparkline.
		///</summary>
		public string HorizontalAxisBrush
		{
			get
			{
				return GetJSLiteral("horizontalAxisBrush");
			}
			set
			{
				SetBrush("horizontalAxisBrush", value);
			}
		}

		///<summary>
		///Gets or sets the vertical axis line brush of the sparkline.
		///</summary>
		public string VerticalAxisBrush
		{
			get
			{
				return GetJSLiteral("verticalAxisBrush");
			}
			set
			{
				SetBrush("verticalAxisBrush", value);
			}
		}

		///<summary>
		///Gets or sets the normal range brush of the sparkline.
		///</summary>
		public string NormalRangeFill
		{
			get
			{
				return GetJSLiteral("normalRangeFill");
			}
			set
			{
				SetBrush("normalRangeFill", value);
			}
		}

		///<summary>
		///Gets or sets the display state of the horizontal axis.
		///</summary>
		public Visibility? HorizontalAxisVisibility
		{
			get
			{
				return GetStringEnum<Visibility>("horizontalAxisVisibility");
			}
			set
			{
				this.SetCamelizedStringEnum("horizontalAxisVisibility", value);
			}
		}

		///<summary>
		///Gets or sets the display state of the vertical axis.
		///</summary>
		public Visibility? VerticalAxisVisibility
		{
			get
			{
				return GetStringEnum<Visibility>("verticalAxisVisibility");
			}
			set
			{
				this.SetCamelizedStringEnum("verticalAxisVisibility", value);
			}
		}

		///<summary>
		///Gets or sets the marker visibility of the sparkline.
		///</summary>
		public Visibility? MarkerVisibility
		{
			get
			{
				return GetStringEnum<Visibility>("markerVisibility");
			}
			set
			{
				this.SetCamelizedStringEnum("markerVisibility", value);
			}
		}

		///<summary>
		///Gets or sets the negative marker visibility of the sparkline.
		///</summary>
		public Visibility? NegativeMarkerVisibility
		{
			get
			{
				return GetStringEnum<Visibility>("negativeMarkerVisibility");
			}
			set
			{
				this.SetCamelizedStringEnum("negativeMarkerVisibility", value);
			}
		}

		///<summary>
		///Gets or sets the first marker visibility of the sparkline.
		///</summary>
		public Visibility? FirstMarkerVisibility
		{
			get
			{
				return GetStringEnum<Visibility>("firstMarkerVisibility");
			}
			set
			{
				this.SetCamelizedStringEnum("firstMarkerVisibility", value);
			}
		}

		///<summary>
		///Gets or sets the last marker visibility of the sparkline.
		///</summary>
		public Visibility? LastMarkerVisibility
		{
			get
			{
				return GetStringEnum<Visibility>("lastMarkerVisibility");
			}
			set
			{
				this.SetCamelizedStringEnum("lastMarkerVisibility", value);
			}
		}

		///<summary>
		///Gets or sets the low marker visibility of the sparkline.
		///</summary>
		public Visibility? LowMarkerVisibility
		{
			get
			{
				return GetStringEnum<Visibility>("lowMarkerVisibility");
			}
			set
			{
				this.SetCamelizedStringEnum("lowMarkerVisibility", value);
			}
		}

		///<summary>
		///Gets or sets the high marker visibility of the sparkline.
		///</summary>
		public Visibility? HighMarkerVisibility
		{
			get
			{
				return GetStringEnum<Visibility>("highMarkerVisibility");
			}
			set
			{
				this.SetCamelizedStringEnum("highMarkerVisibility", value);
			}
		}

		///<summary>
		///Gets or sets the normal range visibility of the sparkline.
		///</summary>
		public Visibility? NormalRangeVisibility
		{
			get
			{
				return GetStringEnum<Visibility>("normalRangeVisibility");
			}
			set
			{
				this.SetCamelizedStringEnum("normalRangeVisibility", value);
			}
		}

		///<summary>
		///Gets or sets the position of the normal range on the sparkline.
		///</summary>
		public bool? DisplayNormalRangeInFront
		{
			get
			{
				return GetBool("displayNormalRangeInFront");
			}
			set
			{
				SetBool("displayNormalRangeInFront", value);
			}
		}

		///<summary>
		///Gets or sets the marker size of the sparkline.
		///</summary>
		public Double? MarkerSize
		{
			get
			{
				return GetDouble("markerSize");
			}
			set
			{
				SetDouble("markerSize", value);
			}
		}

		///<summary>
		///Gets or sets the first marker size of the sparkline.
		///</summary>
		public Double? FirstMarkerSize
		{
			get
			{
				return GetDouble("firstMarkerSize");
			}
			set
			{
				SetDouble("firstMarkerSize", value);
			}
		}

		///<summary>
		///Gets or sets the last marker size of the sparkline.
		///</summary>
		public Double? LastMarkerSize
		{
			get
			{
				return GetDouble("lastMarkerSize");
			}
			set
			{
				SetDouble("lastMarkerSize", value);
			}
		}

		///<summary>
		///Gets or sets the high marker size of the sparkline.
		///</summary>
		public Double? HighMarkerSize
		{
			get
			{
				return GetDouble("highMarkerSize");
			}
			set
			{
				SetDouble("highMarkerSize", value);
			}
		}

		///<summary>
		///Gets or sets the low marker size of the sparkline.
		///</summary>
		public Double? LowMarkerSize
		{
			get
			{
				return GetDouble("lowMarkerSize");
			}
			set
			{
				SetDouble("lowMarkerSize", value);
			}
		}

		///<summary>
		///Gets or sets the negative marker size of the sparkline.
		///</summary>
		public Double? NegativeMarkerSize
		{
			get
			{
				return GetDouble("negativeMarkerSize");
			}
			set
			{
				SetDouble("negativeMarkerSize", value);
			}
		}

		///<summary>
		///Gets or sets the line thickness of the sparkline.
		///</summary>
		public Double? LineThickness
		{
			get
			{
				return GetDouble("lineThickness");
			}
			set
			{
				SetDouble("lineThickness", value);
			}
		}

		///<summary>
		///Gets or sets the string path to the value column.
		///</summary>
		public string ValueMemberPath
		{
			get
			{
				return GetString("valueMemberPath");
			}
			set
			{
				SetString("valueMemberPath", value);
			}
		}

		///<summary>
		///String identifier of a column or property name to get labels from on each item in the data source.  These labels will be retrieved from the first and last item, and displayed by the horizontal axis.
		///</summary>
		public string LabelMemberPath
		{
			get
			{
				return GetString("labelMemberPath");
			}
			set
			{
				SetString("labelMemberPath", value);
			}
		}

		///<summary>
		///Gets or sets the type of trendline used by the sparkline.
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
		///Gets or sets the trendline period used by the sparkline.
		///</summary>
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

		///<summary>
		///Gets or sets the thickness of the sparkline's trendline.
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
		///Gets or sets the minimum value of the normal range.
		///</summary>
		public Double? NormalRangeMinimum
		{
			get
			{
				return GetDouble("normalRangeMinimum");
			}
			set
			{
				SetDouble("normalRangeMinimum", value);
			}
		}

		///<summary>
		///Gets or sets the maximum value of the normal range.
		///</summary>
		public Double? NormalRangeMaximum
		{
			get
			{
				return GetDouble("normalRangeMaximum");
			}
			set
			{
				SetDouble("normalRangeMaximum", value);
			}
		}

		///<summary>
		///Gets or sets the display type of the sparkline.
		///</summary>
		public SparklineDisplayType? DisplayType
		{
			get
			{
				return GetStringEnum<SparklineDisplayType>("displayType");
			}
			set
			{
				this.SetCamelizedStringEnum("displayType", value);
			}
		}

		///<summary>
		///Gets or sets the way null values are interpreted.
		///</summary>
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
		///Gets or sets the scaling value used to affect the pixel density of the control.
		///</summary>
		///<remarks>
		///A higher scaling ratio will produce crisper visuals at the expense of memory.  Lower values will cause the control
		///to appear blurry.
		///</remarks>
		public Double? PixelScalingRatio
		{
			get
			{
				return GetDouble("pixelScalingRatio");
			}
			set
			{
				SetDouble("pixelScalingRatio", value);
			}
		}

#endregion
	}
}
