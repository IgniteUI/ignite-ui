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
	///wrapper around SeriesModel class
	///</summary>
	public abstract partial class Series<T, M, A>
		where T : class
		where M : SeriesModel, new()
		where A : Series<T, M, A>
	{
		///<summary>
		///Sets the legend item visibility for the current series object.
		///</summary>
		public A LegendItemVisibility(Visibility legendItemVisibility)
		{
			this.Model.LegendItemVisibility = legendItemVisibility;
			return (A)this;
		}
		///<summary>
		///Sets the duration of the current series's morph.
		///<para>This is a dependency property.</para>
		///</summary>
		public A TransitionDuration(Int32 transitionDuration)
		{
			this.Model.TransitionDuration = transitionDuration;
			return (A)this;
		}
		///<summary>
		///Sets the current series object's rendering resolution.
		///</summary>
		public A Resolution(Double resolution)
		{
			this.Model.Resolution = resolution;
			return (A)this;
		}
		///<summary>
		///Sets the brush to use for the series.
		///</summary>
		public A Brush(string brush)
		{
			this.Model.Brush = brush;
			return (A)this;
		}
		///<summary>
		///Sets the brush to use for the series.
		///</summary>
		public A Brush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.Brush = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets the brush to use for the outline of the series.
		///</summary>
		///<remarks>Some series types, such as LineSeries, do not display outlines.  Therefore, this property does not affect some charts.</remarks>
		public A Outline(string outline)
		{
			this.Model.Outline = outline;
			return (A)this;
		}
		///<summary>
		///Sets the brush to use for the outline of the series.
		///</summary>
		///<remarks>Some series types, such as LineSeries, do not display outlines.  Therefore, this property does not affect some charts.</remarks>
		public A Outline(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.Outline = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets the width of the current series object's line thickness.
		///</summary>
		public A Thickness(Double thickness)
		{
			this.Model.Thickness = thickness;
			return (A)this;
		}
		///<summary>
		///Sets whether highlighting should be enabled for this series, if this type of series supports highlighting.
		///</summary>
		public A IsHighlightingEnabled(bool isHighlightingEnabled)
		{
			this.Model.IsHighlightingEnabled = isHighlightingEnabled;
			return (A)this;
		}
		///<summary>
		///Sets whether drop shadow should be enabled for this series.
		///</summary>
		public A IsDropShadowEnabled(bool isDropShadowEnabled)
		{
			this.Model.IsDropShadowEnabled = isDropShadowEnabled;
			return (A)this;
		}
		///<summary>
		///Sets the shadow blur.
		///</summary>
		///<remarks>
		///This property is ignored when <see cref="P:Infragistics.Controls.Charts.Series.UseSingleShadow" /> is set to true.
		///</remarks>
		public A ShadowBlur(Double shadowBlur)
		{
			this.Model.ShadowBlur = shadowBlur;
			return (A)this;
		}
		///<summary>
		///Sets whether drop shadow is applied to the whole series visual or to each of the individual shapes forming the series.
		///</summary>
		///<remarks>
		///When this property is set to true, no <see cref="P:Infragistics.Controls.Charts.Series.ShadowBlur" /> is applied.
		///</remarks>
		public A UseSingleShadow(bool useSingleShadow)
		{
			this.Model.UseSingleShadow = useSingleShadow;
			return (A)this;
		}
		///<summary>
		///Sets the drop shadow x-offset.
		///</summary>
		public A ShadowOffsetX(Double shadowOffsetX)
		{
			this.Model.ShadowOffsetX = shadowOffsetX;
			return (A)this;
		}
		///<summary>
		///Sets the drop shadow y-offset.
		///</summary>
		public A ShadowOffsetY(Double shadowOffsetY)
		{
			this.Model.ShadowOffsetY = shadowOffsetY;
			return (A)this;
		}
		///<summary>
		///Sets the opacity applied to the area fill visual.
		///</summary>
		///<value>
		///A double in the range 0, 1. The default is NaN.
		///</value>
		///<remarks>
		///This property only applies to series that have area visual.
		///</remarks>
		public A AreaFillOpacity(Double areaFillOpacity)
		{
			this.Model.AreaFillOpacity = areaFillOpacity;
			return (A)this;
		}
		///<summary>
		///Gets if the default tooltip has been selected for display.
		///</summary>
		public A IsDefaultToolTipSelected(bool isDefaultToolTipSelected)
		{
			this.Model.IsDefaultToolTipSelected = isDefaultToolTipSelected;
			return (A)this;
		}
		///<summary>
		///Sets the duration of the current series's transition in morph.
		///<para>This is a dependency property.</para>
		///</summary>
		public A TransitionInDuration(Int32 transitionInDuration)
		{
			this.Model.TransitionInDuration = transitionInDuration;
			return (A)this;
		}
		///<summary>
		///Sets the duration of the current series's transition in morph.
		///<para>This is a dependency property.</para>
		///</summary>
		public A TransitionInSpeedType(TransitionInSpeedType transitionInSpeedType)
		{
			this.Model.TransitionInSpeedType = transitionInSpeedType;
			return (A)this;
		}
		///<summary>
		///Sets whether the series should expect that properties in its items source may be functions that need to be
		///evaluated to yield their value. This defaults to false, as there will be a subtle performance impact to using this feature.
		///This value must be set before assigning an item's source to take effect.
		///</summary>
		public A ExpectFunctions(bool expectFunctions)
		{
			this.Model.ExpectFunctions = expectFunctions;
			return (A)this;
		}
		///<summary>
		///Method of hit testing to use when pointing to items in this series.
		///</summary>
		public A HitTestMode(SeriesHitTestMode hitTestMode)
		{
			this.Model.HitTestMode = hitTestMode;
			return (A)this;
		}
	}
}
