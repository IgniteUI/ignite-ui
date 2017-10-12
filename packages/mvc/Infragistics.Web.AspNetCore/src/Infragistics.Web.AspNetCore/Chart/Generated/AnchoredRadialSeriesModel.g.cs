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
	///class describing anchored radial series object.
	///</summary>
	public abstract partial class AnchoredRadialSeriesModel
		: RadialBaseModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the item path that provides the values for the current series.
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
		///Gets or sets the trend type for the current series object.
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
		///Gets or sets the brush that specifies how to the current series
		///object's Trend line is drawn.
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
		///Gets or sets the thickness of the current series object's trend line.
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
		///<remarks>
		///The typical, and initial, value for bollinger band periods is 20.
		///</remarks>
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
		///Sets or Gets the Z index of the trendline.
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
