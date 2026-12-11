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
	///wrapper around GeographicProportionalSymbolSeriesModel class
	///</summary>
	public partial class GeographicProportionalSymbolSeries<T>
		: GeographicMapSeriesHost<T, GeographicProportionalSymbolSeriesModel, GeographicProportionalSymbolSeries<T>>
		where T : class
	{
		///<summary>
		///The name of the property of ItemsSource items which contains the latitude coordinate of the symbol.
		///</summary>
		public GeographicProportionalSymbolSeries<T> LatitudeMemberPath(string latitudeMemberPath)
		{
			this.Model.LatitudeMemberPath = latitudeMemberPath;
			return (GeographicProportionalSymbolSeries<T>)this;
		}
		///<summary>
		///The name of the property of ItemsSource items which contains the longitude coordinate of the symbol.
		///</summary>
		public GeographicProportionalSymbolSeries<T> LongitudeMemberPath(string longitudeMemberPath)
		{
			this.Model.LongitudeMemberPath = longitudeMemberPath;
			return (GeographicProportionalSymbolSeries<T>)this;
		}
		///<summary>
		///Sets the marker type for the current series object.
		///</summary>
		///<remarks>
		///If the MarkerTemplate property is set, the setting of the MarkerType property will be ignored.
		///</remarks>
		public GeographicProportionalSymbolSeries<T> MarkerType(MarkerType markerType)
		{
			this.Model.MarkerType = markerType;
			return (GeographicProportionalSymbolSeries<T>)this;
		}
		///<summary>
		///Sets the brush that specifies how the current series object's marker interiors are painted.
		///</summary>
		public GeographicProportionalSymbolSeries<T> MarkerBrush(string markerBrush)
		{
			this.Model.MarkerBrush = markerBrush;
			return (GeographicProportionalSymbolSeries<T>)this;
		}
		///<summary>
		///Sets the brush that specifies how the current series object's marker interiors are painted.
		///</summary>
		public GeographicProportionalSymbolSeries<T> MarkerBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.MarkerBrush = brush.Model.ToJson();
			return (GeographicProportionalSymbolSeries<T>)this;
		}
		///<summary>
		///Sets the brush that specifies how the current series object's marker outlines are painted.
		///</summary>
		public GeographicProportionalSymbolSeries<T> MarkerOutline(string markerOutline)
		{
			this.Model.MarkerOutline = markerOutline;
			return (GeographicProportionalSymbolSeries<T>)this;
		}
		///<summary>
		///Sets the brush that specifies how the current series object's marker outlines are painted.
		///</summary>
		public GeographicProportionalSymbolSeries<T> MarkerOutline(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.MarkerOutline = brush.Model.ToJson();
			return (GeographicProportionalSymbolSeries<T>)this;
		}
		///<summary>
		///Sets the maximum number of markerItems displayed by the current series.
		///<para>If more than the specified number of markerItems are visible, the series will automatically
		///choose a representative set.</para>
		///<para>This is a dependency property.</para>
		///</summary>
		public GeographicProportionalSymbolSeries<T> MaximumMarkers(Int32 maximumMarkers)
		{
			this.Model.MaximumMarkers = maximumMarkers;
			return (GeographicProportionalSymbolSeries<T>)this;
		}
		///<summary>
		///Sets the radius mapping property for the current series object.
		///</summary>
		public GeographicProportionalSymbolSeries<T> RadiusMemberPath(string radiusMemberPath)
		{
			this.Model.RadiusMemberPath = radiusMemberPath;
			return (GeographicProportionalSymbolSeries<T>)this;
		}
		///<summary>
		///Sets the Label mapping property for the current series object.
		///</summary>
		public GeographicProportionalSymbolSeries<T> LabelMemberPath(string labelMemberPath)
		{
			this.Model.LabelMemberPath = labelMemberPath;
			return (GeographicProportionalSymbolSeries<T>)this;
		}
		///<summary>
		///Sets the fill mapping property for the current series object.
		///</summary>
		public GeographicProportionalSymbolSeries<T> FillMemberPath(string fillMemberPath)
		{
			this.Model.FillMemberPath = fillMemberPath;
			return (GeographicProportionalSymbolSeries<T>)this;
		}
	}
}
