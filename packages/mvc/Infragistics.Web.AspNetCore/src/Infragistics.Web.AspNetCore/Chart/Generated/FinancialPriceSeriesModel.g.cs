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
	///class describing financial price series object.
	///</summary>
	public partial class FinancialPriceSeriesModel
		: FinancialSeriesModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the trend type for the current financial series.
		///<para>This is a dependency property.</para>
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
		///Gets or sets the brush to use to draw the trend line.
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
		///Gets or sets the thickness of the current FinancialPriceSeries object's trend line.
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
		///Gets or sets the trend line period for the current series.
		///</summary>
		///<remarks>
		///The typical, and initial, value for trend line period is 7.
		///</remarks>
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
		///Gets or sets the trend line Z index for the current series.
		///<remarks>
		///The trend line renders over the series and markers by default, lower this value to shift it to the background.
		///</remarks>
		///</summary>
		public Int32? TrendLineZIndex
		{
			get
			{
				return GetInt("trendLineZIndex");
			}
			set
			{
				SetInt("trendLineZIndex", value);
			}
		}

		///<summary>
		///Gets or sets the display type for the current FinancialPriceSeries object.
		///</summary>
		public PriceDisplayType? DisplayType
		{
			get
			{
				return GetStringEnum<PriceDisplayType>("displayType");
			}
			set
			{
				SetStringEnum<PriceDisplayType>("displayType", value);
			}
		}

		///<summary>
		///Brush to use for outlining negative elements in the series.
		///</summary>
		public string NegativeOutline
		{
			get
			{
				return GetJSLiteral("negativeOutline");
			}
			set
			{
				SetBrush("negativeOutline", value);
			}
		}

#endregion
	}
}
