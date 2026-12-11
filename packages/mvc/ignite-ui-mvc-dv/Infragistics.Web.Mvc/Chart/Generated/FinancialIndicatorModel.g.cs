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
	///class describing financial indicator object.
	///</summary>
	public abstract partial class FinancialIndicatorModel
		: FinancialSeriesModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the display for the current FinancialIndicator object.
		///<para />
		///This is a dependency property.
		///</summary>
		public IndicatorDisplayType? DisplayType
		{
			get
			{
				return GetStringEnum<IndicatorDisplayType>("displayType");
			}
			set
			{
				this.SetCamelizedStringEnum("displayType", value);
			}
		}

		///<summary>
		///Gets or sets the number of values to hide at the beginning of the indicator.
		///</summary>
		public Int32? IgnoreFirst
		{
			get
			{
				return GetInt("ignoreFirst");
			}
			set
			{
				SetInt("ignoreFirst", value);
			}
		}

		///<summary>
		///Gets or sets the trend type for the current indicator series.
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
		///Gets or sets the thickness of the current indicator object's trend line.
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
		///Gets or sets the trend line z index for the current series.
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

#endregion
	}
}
