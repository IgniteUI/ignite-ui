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
	///class describing anchored category series object.
	///</summary>
	public abstract partial class AnchoredCategorySeriesModel
		: CategorySeriesModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the value mapping property for the current series object.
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
		///The desired behavior for markers in this series which are placed too close together for the current view, resulting in a collision.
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
		///Determines the item returned in hit-testing when the pointer is over an object which represents several consolidated items.
		///</summary>
		public ConsolidatedItemHitTestBehavior? ConsolidatedItemHitTestBehavior
		{
			get
			{
				return GetStringEnum<ConsolidatedItemHitTestBehavior>("consolidatedItemHitTestBehavior");
			}
			set
			{
				this.SetCamelizedStringEnum("consolidatedItemHitTestBehavior", value);
			}
		}

#endregion
	}
}
