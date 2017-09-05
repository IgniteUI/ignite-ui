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
	///class describing scatter base object.
	///</summary>
	public abstract partial class ScatterBaseModel
		: MarkerSeriesModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the effective x-axis for the current object.
		///</summary>
		public string XAxis
		{
			get
			{
				return GetString("xAxis");
			}
			set
			{
				SetString("xAxis", value);
			}
		}

		///<summary>
		///Gets or sets the effective y-axis for the current object.
		///</summary>
		public string YAxis
		{
			get
			{
				return GetString("yAxis");
			}
			set
			{
				SetString("yAxis", value);
			}
		}

		///<summary>
		///Gets or sets the value mapping property for the current series object.
		///</summary>
		public string XMemberPath
		{
			get
			{
				return GetString("xMemberPath");
			}
			set
			{
				SetString("xMemberPath", value);
			}
		}

		///<summary>
		///Gets or sets the value mapping property for the current series object.
		///</summary>
		public string YMemberPath
		{
			get
			{
				return GetString("yMemberPath");
			}
			set
			{
				SetString("yMemberPath", value);
			}
		}

		///<summary>
		///Gets or sets the trend type for the current scatter series.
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
		///Gets or sets the thickness of the current scatter series object's trend line.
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
		///Gets or sets the moving average period for the current scatter series object.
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
		///The desired behavior for markers in this series which are placed too close together for the current view, resulting in a collision.
		///</summary>
		public CollisionAvoidanceType? MarkerCollisionAvoidance
		{
			get
			{
				return GetStringEnum<CollisionAvoidanceType>("markerCollisionAvoidance");
			}
			set
			{
				this.SetCamelizedStringEnum("markerCollisionAvoidance", value);
			}
		}

		///<summary>
		///Gets or sets the Z-Index of the trend line.  Values greater than 1000 will result in the trend line being rendered in front of the series data.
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
		///Gets or sets the maximum number of markerItems displayed by the current series.
		///<para>If more than the specified number of markerItems are visible, the series will automatically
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

#endregion
	}
}
