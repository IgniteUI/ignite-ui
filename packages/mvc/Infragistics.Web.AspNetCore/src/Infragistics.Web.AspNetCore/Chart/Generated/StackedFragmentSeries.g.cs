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
	///wrapper around StackedFragmentSeriesModel class
	///</summary>
	public partial class StackedFragmentSeries<T>
		where T : class
	{
		///<summary>
		///Sets the brush of the stacked fragment.
		///</summary>
		public StackedFragmentSeries<T> Brush(string brush)
		{
			this.Model.Brush = brush;
			return (StackedFragmentSeries<T>)this;
		}
		///<summary>
		///Sets the brush of the stacked fragment.
		///</summary>
		public StackedFragmentSeries<T> Brush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.Brush = brush.Model.ToJson();
			return (StackedFragmentSeries<T>)this;
		}
		///<summary>
		///Sets the PenLineCap enumeration value that specifies how the current series object's dash ends are drawn. 
		///</summary>
		public StackedFragmentSeries<T> DashCap(PenLineCap dashCap)
		{
			this.Model.DashCap = dashCap;
			return (StackedFragmentSeries<T>)this;
		}
		///<summary>
		///Sets whether drop shadow should be enabled for this series.
		///</summary>
		public StackedFragmentSeries<T> IsDropShadowEnabled(bool isDropShadowEnabled)
		{
			this.Model.IsDropShadowEnabled = isDropShadowEnabled;
			return (StackedFragmentSeries<T>)this;
		}
		///<summary>
		///Sets the shadow blur.
		///</summary>
		///<remarks>
		///This property is ignored when <see cref="P:Infragistics.Controls.Charts.StackedFragmentSeries.UseSingleShadow" /> is set to true.
		///</remarks>
		public StackedFragmentSeries<T> ShadowBlur(Double shadowBlur)
		{
			this.Model.ShadowBlur = shadowBlur;
			return (StackedFragmentSeries<T>)this;
		}
		///<summary>
		///Sets whether drop shadow is applied to the whole StackedFragmentSeries visual or to each of the individual shapes forming the StackedFragmentSeries.
		///</summary>
		///<remarks>
		///When this property is set to true, no <see cref="P:Infragistics.Controls.Charts.StackedFragmentSeries.ShadowBlur" /> is applied.
		///</remarks>
		public StackedFragmentSeries<T> UseSingleShadow(bool useSingleShadow)
		{
			this.Model.UseSingleShadow = useSingleShadow;
			return (StackedFragmentSeries<T>)this;
		}
		///<summary>
		///Sets the drop shadow x-offset.
		///</summary>
		public StackedFragmentSeries<T> ShadowOffsetX(Double shadowOffsetX)
		{
			this.Model.ShadowOffsetX = shadowOffsetX;
			return (StackedFragmentSeries<T>)this;
		}
		///<summary>
		///Sets the drop shadow y-offset.
		///</summary>
		public StackedFragmentSeries<T> ShadowOffsetY(Double shadowOffsetY)
		{
			this.Model.ShadowOffsetY = shadowOffsetY;
			return (StackedFragmentSeries<T>)this;
		}
		///<summary>
		///The style of the end point of any lines or polylines representing this series.
		///</summary>
		///<remarks>
		///Not every series type has a line at which it would be appropriate to display an end cap, so this property does not affect every series type.  LineSeries, for example, is affected by EndCap, but ColumnSeries is not.
		///</remarks>
		public StackedFragmentSeries<T> EndCap(PenLineCap endCap)
		{
			this.Model.EndCap = endCap;
			return (StackedFragmentSeries<T>)this;
		}
		///<summary>
		///Sets whether the series receives mouse events.
		///</summary>
		public StackedFragmentSeries<T> IsHitTestVisible(bool isHitTestVisible)
		{
			this.Model.IsHitTestVisible = isHitTestVisible;
			return (StackedFragmentSeries<T>)this;
		}
		///<summary>
		///Sets the legend item visibility for the current series object.
		///</summary>
		public StackedFragmentSeries<T> LegendItemVisibility(Visibility legendItemVisibility)
		{
			this.Model.LegendItemVisibility = legendItemVisibility;
			return (StackedFragmentSeries<T>)this;
		}
		///<summary>
		///Sets the brush that specifies how the current series object's marker interiors are painted.
		///</summary>
		public StackedFragmentSeries<T> MarkerBrush(string markerBrush)
		{
			this.Model.MarkerBrush = markerBrush;
			return (StackedFragmentSeries<T>)this;
		}
		///<summary>
		///Sets the brush that specifies how the current series object's marker interiors are painted.
		///</summary>
		public StackedFragmentSeries<T> MarkerBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.MarkerBrush = brush.Model.ToJson();
			return (StackedFragmentSeries<T>)this;
		}
		///<summary>
		///Sets the brush that specifies how the current series object's marker outlines are painted.
		///</summary>
		public StackedFragmentSeries<T> MarkerOutline(string markerOutline)
		{
			this.Model.MarkerOutline = markerOutline;
			return (StackedFragmentSeries<T>)this;
		}
		///<summary>
		///Sets the brush that specifies how the current series object's marker outlines are painted.
		///</summary>
		public StackedFragmentSeries<T> MarkerOutline(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.MarkerOutline = brush.Model.ToJson();
			return (StackedFragmentSeries<T>)this;
		}
		///<summary>
		///Sets the marker type for the current series object.
		///</summary>
		///<remarks>
		///If the MarkerTemplate property is set, the setting of the MarkerType property will be ignored.
		///</remarks>
		public StackedFragmentSeries<T> MarkerType(MarkerType markerType)
		{
			this.Model.MarkerType = markerType;
			return (StackedFragmentSeries<T>)this;
		}
		///<summary>
		///Sets the Name of the stacked fragment.
		///</summary>
		public StackedFragmentSeries<T> Name(string name)
		{
			this.Model.Name = name;
			return (StackedFragmentSeries<T>)this;
		}
		///<summary>
		///Sets the Opacity of the stacked fragment.
		///</summary>
		public StackedFragmentSeries<T> Opacity(Double opacity)
		{
			this.Model.Opacity = opacity;
			return (StackedFragmentSeries<T>)this;
		}
		///<summary>
		///Sets the OpacityMask of the stacked fragment.
		///</summary>
		public StackedFragmentSeries<T> OpacityMask(string opacityMask)
		{
			this.Model.OpacityMask = opacityMask;
			return (StackedFragmentSeries<T>)this;
		}
		///<summary>
		///Sets the OpacityMask of the stacked fragment.
		///</summary>
		public StackedFragmentSeries<T> OpacityMask(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.OpacityMask = brush.Model.ToJson();
			return (StackedFragmentSeries<T>)this;
		}
		///<summary>
		///Sets the brush to use for the outline of the series.
		///</summary>
		///<remarks>Some series types, such as LineSeries, do not display outlines.  Therefore, this property does not affect some charts.</remarks>
		public StackedFragmentSeries<T> Outline(string outline)
		{
			this.Model.Outline = outline;
			return (StackedFragmentSeries<T>)this;
		}
		///<summary>
		///Sets the brush to use for the outline of the series.
		///</summary>
		///<remarks>Some series types, such as LineSeries, do not display outlines.  Therefore, this property does not affect some charts.</remarks>
		public StackedFragmentSeries<T> Outline(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.Outline = brush.Model.ToJson();
			return (StackedFragmentSeries<T>)this;
		}
		///<summary>
		///Sets the AreaFillOpacity of the stacked fragment. This property only applies for area-like series.
		///</summary>
		public StackedFragmentSeries<T> AreaFillOpacity(Double areaFillOpacity)
		{
			this.Model.AreaFillOpacity = areaFillOpacity;
			return (StackedFragmentSeries<T>)this;
		}
		///<summary>
		///Sets the x-radius of the ellipse that is used to round the corners of the column. This only applies to Bar and Column series.
		///</summary>
		public StackedFragmentSeries<T> RadiusX(Double radiusX)
		{
			this.Model.RadiusX = radiusX;
			return (StackedFragmentSeries<T>)this;
		}
		///<summary>
		///Sets the y-radius of the ellipse that is used to round the corners of the column. This only applies to Bar and Column series.
		///</summary>
		public StackedFragmentSeries<T> RadiusY(Double radiusY)
		{
			this.Model.RadiusY = radiusY;
			return (StackedFragmentSeries<T>)this;
		}
		///<summary>
		///The style of the starting point of any lines or polylines representing this series.
		///</summary>
		///<remarks>
		///Not every series type has a line at which it would be appropriate to display a start cap, so this property does not affect every series type.  LineSeries, for example, is affected by StartCap, but ColumnSeries is not.
		///</remarks>
		public StackedFragmentSeries<T> StartCap(PenLineCap startCap)
		{
			this.Model.StartCap = startCap;
			return (StackedFragmentSeries<T>)this;
		}
		///<summary>
		///Sets the width of the current series object's line thickness.
		///</summary>
		public StackedFragmentSeries<T> Thickness(Double thickness)
		{
			this.Model.Thickness = thickness;
			return (StackedFragmentSeries<T>)this;
		}
		///<summary>
		///Sets the marker type for the current series object.
		///</summary>
		public StackedFragmentSeries<T> UseLightweightMarkers(bool useLightweightMarkers)
		{
			this.Model.UseLightweightMarkers = useLightweightMarkers;
			return (StackedFragmentSeries<T>)this;
		}
		///<summary>
		///Sets the value mapping property for the current series object.
		///</summary>
		public StackedFragmentSeries<T> ValueMemberPath(string valueMemberPath)
		{
			this.Model.ValueMemberPath = valueMemberPath;
			return (StackedFragmentSeries<T>)this;
		}
		///<summary>
		///Sets the Visibility of the stacked fragment.
		///</summary>
		public StackedFragmentSeries<T> Visibility(Visibility visibility)
		{
			this.Model.Visibility = visibility;
			return (StackedFragmentSeries<T>)this;
		}
	}
}
