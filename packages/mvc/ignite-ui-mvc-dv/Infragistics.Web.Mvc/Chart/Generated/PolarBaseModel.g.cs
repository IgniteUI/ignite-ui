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
	///class describing polar base object.
	///</summary>
	public abstract partial class PolarBaseModel
		: MarkerSeriesModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the path to use to find the angle values for the series.
		///<para>This is a dependency property.</para>
		///</summary>
		public string AngleMemberPath
		{
			get
			{
				return GetString("angleMemberPath");
			}
			set
			{
				SetString("angleMemberPath", value);
			}
		}

		///<summary>
		///Gets or sets the path to use to get the radius values for the series.
		///<para>This is a dependency property.</para>
		///</summary>
		public string RadiusMemberPath
		{
			get
			{
				return GetString("radiusMemberPath");
			}
			set
			{
				SetString("radiusMemberPath", value);
			}
		}

		///<summary>
		///Gets the effective angle axis for the current series object.
		///</summary>
		public string AngleAxis
		{
			get
			{
				return GetString("angleAxis");
			}
			set
			{
				SetString("angleAxis", value);
			}
		}

		///<summary>
		///Gets the effective radius axis for the current series object.
		///</summary>
		public string RadiusAxis
		{
			get
			{
				return GetString("radiusAxis");
			}
			set
			{
				SetString("radiusAxis", value);
			}
		}

		///<summary>
		///Gets or sets whether Cartesian Interpolation should be used rather than Archimedian 
		///spiral based interpolation.
		///</summary>
		public bool? UseCartesianInterpolation
		{
			get
			{
				return GetBool("useCartesianInterpolation");
			}
			set
			{
				SetBool("useCartesianInterpolation", value);
			}
		}

		///<summary>
		///Gets or sets the maximum number of markers displayed by the current series.
		///<para>If more than the specified number of markers are visible, the polar series will automatically
		///choose a representative set.</para>
		///<para>This is a dependency property.</para>
		///</summary>
		public Int32? MaximumMarkers
		{
			get
			{
				return GetInt("maximumMarkers");
			}
			set
			{
				SetInt("maximumMarkers", value);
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
		///Gets or sets the brush that specifies how the current series
		///object's trend line is drawn.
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
		///Gets or sets the moving average period for the current series object.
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
		///Sets or Gets the Trendline Z index.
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
		///Gets or sets whether to clip the series to the bounds.
		///</summary>
		///<remarks>
		///Setting this to true can effect performance.
		///</remarks>
		public bool? ClipSeriesToBounds
		{
			get
			{
				return GetBool("clipSeriesToBounds");
			}
			set
			{
				SetBool("clipSeriesToBounds", value);
			}
		}

#endregion
	}
}
