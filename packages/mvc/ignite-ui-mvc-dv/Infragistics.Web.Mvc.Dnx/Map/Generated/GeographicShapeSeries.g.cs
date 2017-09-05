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
	///wrapper around GeographicShapeSeriesModel class
	///</summary>
	public partial class GeographicShapeSeries<T>
		: GeographicShapeSeriesBase<T, GeographicShapeSeriesModel, GeographicShapeSeries<T>>
		where T : class
	{
		///<summary>
		///Sets the marker type for the current series object.
		///</summary>
		///<remarks>
		///If the MarkerTemplate property is set, the setting of the MarkerType property will be ignored.
		///</remarks>
		public GeographicShapeSeries<T> MarkerType(MarkerType markerType)
		{
			this.Model.MarkerType = markerType;
			return (GeographicShapeSeries<T>)this;
		}
		///<summary>
		///Sets the brush that specifies how the current series object's marker interiors are painted.
		///</summary>
		public GeographicShapeSeries<T> MarkerBrush(string markerBrush)
		{
			this.Model.MarkerBrush = markerBrush;
			return (GeographicShapeSeries<T>)this;
		}
		///<summary>
		///Sets the brush that specifies how the current series object's marker interiors are painted.
		///</summary>
		public GeographicShapeSeries<T> MarkerBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.MarkerBrush = brush.Model.ToJson();
			return (GeographicShapeSeries<T>)this;
		}
		///<summary>
		///Sets the brush that specifies how the current series object's marker outlines are painted.
		///</summary>
		public GeographicShapeSeries<T> MarkerOutline(string markerOutline)
		{
			this.Model.MarkerOutline = markerOutline;
			return (GeographicShapeSeries<T>)this;
		}
		///<summary>
		///Sets the brush that specifies how the current series object's marker outlines are painted.
		///</summary>
		public GeographicShapeSeries<T> MarkerOutline(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.MarkerOutline = brush.Model.ToJson();
			return (GeographicShapeSeries<T>)this;
		}
		///<summary>
		///The desired behavior for markers in this series which are placed too close together for the current view, resulting in a collision.
		///</summary>
		public GeographicShapeSeries<T> MarkerCollisionAvoidance(CollisionAvoidanceType markerCollisionAvoidance)
		{
			this.Model.MarkerCollisionAvoidance = markerCollisionAvoidance;
			return (GeographicShapeSeries<T>)this;
		}
	}
}
