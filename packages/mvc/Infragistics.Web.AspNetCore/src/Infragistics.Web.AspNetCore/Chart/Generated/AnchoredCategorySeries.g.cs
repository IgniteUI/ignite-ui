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
	///wrapper around AnchoredCategorySeriesModel class
	///</summary>
	public abstract partial class AnchoredCategorySeries<T, M, A>
		: CategorySeries<T, M, A>
		where T : class
		where M : AnchoredCategorySeriesModel, new()
		where A : AnchoredCategorySeries<T, M, A>
	{
		///<summary>
		///Sets the value mapping property for the current series object.
		///</summary>
		public A ValueMemberPath(string valueMemberPath)
		{
			this.Model.ValueMemberPath = valueMemberPath;
			return (A)this;
		}
		///<summary>
		///Sets the trend type for the current series object.
		///<para>This is a dependency property.</para>
		///</summary>
		public A TrendLineType(TrendLineType trendLineType)
		{
			this.Model.TrendLineType = trendLineType;
			return (A)this;
		}
		///<summary>
		///Sets the brush to use to draw the trend line.
		///</summary>
		public A TrendLineBrush(string trendLineBrush)
		{
			this.Model.TrendLineBrush = trendLineBrush;
			return (A)this;
		}
		///<summary>
		///Sets the brush to use to draw the trend line.
		///</summary>
		public A TrendLineBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.TrendLineBrush = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets the thickness of the current series object's trend line.
		///</summary>
		public A TrendLineThickness(Double trendLineThickness)
		{
			this.Model.TrendLineThickness = trendLineThickness;
			return (A)this;
		}
		///<summary>
		///Sets the trend line period for the current series.
		///</summary>
		///<remarks>
		///The typical, and initial, value for trend line period is 7.
		///</remarks>
		public A TrendLinePeriod(Int32 trendLinePeriod)
		{
			this.Model.TrendLinePeriod = trendLinePeriod;
			return (A)this;
		}
		///<summary>
		///Sets the trend line Z index for the current series.
		///<remarks>
		///The trend line renders over the series and markers by default, lower this value to shift it to the background.
		///</remarks>
		///</summary>
		public A TrendLineZIndex(Int32 trendLineZIndex)
		{
			this.Model.TrendLineZIndex = trendLineZIndex;
			return (A)this;
		}
		///<summary>
		///The desired behavior for markers in this series which are placed too close together for the current view, resulting in a collision.
		///</summary>
		public A MarkerCollisionAvoidance(CategorySeriesMarkerCollisionAvoidance markerCollisionAvoidance)
		{
			this.Model.MarkerCollisionAvoidance = markerCollisionAvoidance;
			return (A)this;
		}
		///<summary>
		///Determines the item returned in hit-testing when the pointer is over an object which represents several consolidated items.
		///</summary>
		public A ConsolidatedItemHitTestBehavior(ConsolidatedItemHitTestBehavior consolidatedItemHitTestBehavior)
		{
			this.Model.ConsolidatedItemHitTestBehavior = consolidatedItemHitTestBehavior;
			return (A)this;
		}
	}
}
