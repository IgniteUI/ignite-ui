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
	///wrapper around ShapeSeriesModel class
	///</summary>
	public partial class ShapeSeries<T>
		: ShapeSeriesBase<T, ShapeSeriesModel, ShapeSeries<T>>
		where T : class
	{
		///<summary>
		///Sets the marker type for the current series object.
		///</summary>
		///<remarks>
		///If the MarkerTemplate property is set, the setting of the MarkerType property will be ignored.
		///</remarks>
		public ShapeSeries<T> MarkerType(MarkerType markerType)
		{
			this.Model.MarkerType = markerType;
			return (ShapeSeries<T>)this;
		}
		///<summary>
		///Sets the brush that specifies how the current series object's marker interiors are painted.
		///</summary>
		public ShapeSeries<T> MarkerBrush(string markerBrush)
		{
			this.Model.MarkerBrush = markerBrush;
			return (ShapeSeries<T>)this;
		}
		///<summary>
		///Sets the brush that specifies how the current series object's marker interiors are painted.
		///</summary>
		public ShapeSeries<T> MarkerBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.MarkerBrush = brush.Model.ToJson();
			return (ShapeSeries<T>)this;
		}
		///<summary>
		///Sets the brush that specifies how the current series object's marker outlines are painted.
		///</summary>
		public ShapeSeries<T> MarkerOutline(string markerOutline)
		{
			this.Model.MarkerOutline = markerOutline;
			return (ShapeSeries<T>)this;
		}
		///<summary>
		///Sets the brush that specifies how the current series object's marker outlines are painted.
		///</summary>
		public ShapeSeries<T> MarkerOutline(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.MarkerOutline = brush.Model.ToJson();
			return (ShapeSeries<T>)this;
		}
		///<summary>
		///The desired behavior for markers in this series which are placed too close together for the current view, resulting in a collision.
		///</summary>
		public ShapeSeries<T> MarkerCollisionAvoidance(CollisionAvoidanceType markerCollisionAvoidance)
		{
			this.Model.MarkerCollisionAvoidance = markerCollisionAvoidance;
			return (ShapeSeries<T>)this;
		}
	}
}
