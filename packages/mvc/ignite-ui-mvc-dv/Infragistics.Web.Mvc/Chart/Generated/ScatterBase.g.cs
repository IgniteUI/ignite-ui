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
	///wrapper around ScatterBaseModel class
	///</summary>
	public abstract partial class ScatterBase<T, M, A>
		: MarkerSeries<T, M, A>
		where T : class
		where M : ScatterBaseModel, new()
		where A : ScatterBase<T, M, A>
	{
		///<summary>
		///Sets the effective x-axis for the current object.
		///</summary>
		public A XAxis(string xAxis)
		{
			this.Model.XAxis = xAxis;
			return (A)this;
		}
		///<summary>
		///Sets the effective y-axis for the current object.
		///</summary>
		public A YAxis(string yAxis)
		{
			this.Model.YAxis = yAxis;
			return (A)this;
		}
		///<summary>
		///Sets the value mapping property for the current series object.
		///</summary>
		public A XMemberPath(string xMemberPath)
		{
			this.Model.XMemberPath = xMemberPath;
			return (A)this;
		}
		///<summary>
		///Sets the value mapping property for the current series object.
		///</summary>
		public A YMemberPath(string yMemberPath)
		{
			this.Model.YMemberPath = yMemberPath;
			return (A)this;
		}
		///<summary>
		///Sets the trend type for the current scatter series.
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
		///Sets the thickness of the current scatter series object's trend line.
		///</summary>
		public A TrendLineThickness(Double trendLineThickness)
		{
			this.Model.TrendLineThickness = trendLineThickness;
			return (A)this;
		}
		///<summary>
		///Sets the moving average period for the current scatter series object.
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
		///The desired behavior for markers in this series which are placed too close together for the current view, resulting in a collision.
		///</summary>
		public A MarkerCollisionAvoidance(CollisionAvoidanceType markerCollisionAvoidance)
		{
			this.Model.MarkerCollisionAvoidance = markerCollisionAvoidance;
			return (A)this;
		}
		///<summary>
		///Sets the Z-Index of the trend line.  Values greater than 1000 will result in the trend line being rendered in front of the series data.
		///</summary>
		public A TrendLineZIndex(Int32 trendLineZIndex)
		{
			this.Model.TrendLineZIndex = trendLineZIndex;
			return (A)this;
		}
		///<summary>
		///Sets the maximum number of markerItems displayed by the current series.
		///<para>If more than the specified number of markerItems are visible, the series will automatically
		///choose a representative set.</para>
		///<para>This is a dependency property.</para>
		///</summary>
		public A MaximumMarkers(Int32 maximumMarkers)
		{
			this.Model.MaximumMarkers = maximumMarkers;
			return (A)this;
		}
	}
}
