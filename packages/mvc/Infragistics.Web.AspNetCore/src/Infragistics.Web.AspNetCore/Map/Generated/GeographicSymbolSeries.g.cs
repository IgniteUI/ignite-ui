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
	///wrapper around GeographicSymbolSeriesModel class
	///</summary>
	public partial class GeographicSymbolSeries<T>
		: GeographicMapSeriesHost<T, GeographicSymbolSeriesModel, GeographicSymbolSeries<T>>
		where T : class
	{
		///<summary>
		///The name of the property of ItemsSource items which contains the latitude coordinate of the symbol.
		///</summary>
		public GeographicSymbolSeries<T> LatitudeMemberPath(string latitudeMemberPath)
		{
			this.Model.LatitudeMemberPath = latitudeMemberPath;
			return (GeographicSymbolSeries<T>)this;
		}
		///<summary>
		///The name of the property of ItemsSource items which contains the longitude coordinate of the symbol.
		///</summary>
		public GeographicSymbolSeries<T> LongitudeMemberPath(string longitudeMemberPath)
		{
			this.Model.LongitudeMemberPath = longitudeMemberPath;
			return (GeographicSymbolSeries<T>)this;
		}
		///<summary>
		///Sets the marker type for the current series object.
		///</summary>
		///<remarks>
		///If the MarkerTemplate property is set, the setting of the MarkerType property will be ignored.
		///</remarks>
		public GeographicSymbolSeries<T> MarkerType(MarkerType markerType)
		{
			this.Model.MarkerType = markerType;
			return (GeographicSymbolSeries<T>)this;
		}
		///<summary>
		///The desired behavior for markers in this series which are placed too close together for the current view, resulting in a collision.
		///</summary>
		public GeographicSymbolSeries<T> MarkerCollisionAvoidance(CollisionAvoidanceType markerCollisionAvoidance)
		{
			this.Model.MarkerCollisionAvoidance = markerCollisionAvoidance;
			return (GeographicSymbolSeries<T>)this;
		}
		///<summary>
		///Sets the brush that specifies how the current series object's marker interiors are painted.
		///</summary>
		public GeographicSymbolSeries<T> MarkerBrush(string markerBrush)
		{
			this.Model.MarkerBrush = markerBrush;
			return (GeographicSymbolSeries<T>)this;
		}
		///<summary>
		///Sets the brush that specifies how the current series object's marker interiors are painted.
		///</summary>
		public GeographicSymbolSeries<T> MarkerBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.MarkerBrush = brush.Model.ToJson();
			return (GeographicSymbolSeries<T>)this;
		}
		///<summary>
		///Sets the brush that specifies how the current series object's marker outlines are painted.
		///</summary>
		public GeographicSymbolSeries<T> MarkerOutline(string markerOutline)
		{
			this.Model.MarkerOutline = markerOutline;
			return (GeographicSymbolSeries<T>)this;
		}
		///<summary>
		///Sets the brush that specifies how the current series object's marker outlines are painted.
		///</summary>
		public GeographicSymbolSeries<T> MarkerOutline(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.MarkerOutline = brush.Model.ToJson();
			return (GeographicSymbolSeries<T>)this;
		}
		///<summary>
		///Sets the maximum number of markerItems displayed by the current series.
		///<para>If more than the specified number of markerItems are visible, the series will automatically
		///choose a representative set.</para>
		///<para>This is a dependency property.</para>
		///</summary>
		public GeographicSymbolSeries<T> MaximumMarkers(Int32 maximumMarkers)
		{
			this.Model.MaximumMarkers = maximumMarkers;
			return (GeographicSymbolSeries<T>)this;
		}
	}
}
