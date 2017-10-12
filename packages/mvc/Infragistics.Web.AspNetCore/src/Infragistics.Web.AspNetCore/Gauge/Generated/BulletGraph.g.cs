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
	///wrapper around BulletGraphModel class
	///</summary>
	public partial class BulletGraph<T>
		where T : class
	{
		///<summary>
		///Sets the orientation of the scale.
		///</summary>
		public BulletGraph<T> Orientation(LinearScaleOrientation orientation)
		{
			this.Model.Orientation = orientation;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the background brush for the scale.
		///</summary>
		public BulletGraph<T> ScaleBackgroundBrush(string scaleBackgroundBrush)
		{
			this.Model.ScaleBackgroundBrush = scaleBackgroundBrush;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the background brush for the scale.
		///</summary>
		public BulletGraph<T> ScaleBackgroundBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.ScaleBackgroundBrush = brush.Model.ToJson();
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the background outline for the scale.
		///</summary>
		public BulletGraph<T> ScaleBackgroundOutline(string scaleBackgroundOutline)
		{
			this.Model.ScaleBackgroundOutline = scaleBackgroundOutline;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the background outline for the scale.
		///</summary>
		public BulletGraph<T> ScaleBackgroundOutline(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.ScaleBackgroundOutline = brush.Model.ToJson();
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the background outline thickness for the scale.
		///</summary>
		public BulletGraph<T> ScaleBackgroundThickness(Double scaleBackgroundThickness)
		{
			this.Model.ScaleBackgroundThickness = scaleBackgroundThickness;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the minimum value of the scale.
		///</summary>
		public BulletGraph<T> MinimumValue(Double minimumValue)
		{
			this.Model.MinimumValue = minimumValue;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the maximum value of the scale.
		///</summary>
		public BulletGraph<T> MaximumValue(Double maximumValue)
		{
			this.Model.MaximumValue = maximumValue;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the value indicated by the target value bar.
		///</summary>
		public BulletGraph<T> TargetValue(Double targetValue)
		{
			this.Model.TargetValue = targetValue;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the name used for the target value. The name is displayed in the default target value tooltip.
		///</summary>
		public BulletGraph<T> TargetValueName(string targetValueName)
		{
			this.Model.TargetValueName = targetValueName;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the value at which the bar ends.
		///</summary>
		public BulletGraph<T> Value(Double value)
		{
			this.Model.Value = value;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the name used for actual value.
		///</summary>
		public BulletGraph<T> ValueName(string valueName)
		{
			this.Model.ValueName = valueName;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the position at which to start rendering the ranges, measured from the front/bottom of the control as a value from 0 to 1.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the bullet graph.
		///</summary>
		public BulletGraph<T> RangeInnerExtent(Double rangeInnerExtent)
		{
			this.Model.RangeInnerExtent = rangeInnerExtent;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the position at which to stop rendering the range as a value from 0 to 1 measured from the front/bottom of the bullet graph.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the bullet graph.
		///</summary>
		public BulletGraph<T> RangeOuterExtent(Double rangeOuterExtent)
		{
			this.Model.RangeOuterExtent = rangeOuterExtent;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the position at which to start rendering the actual value geometries, measured from the front/bottom of the bullet graph as a value from 0 to 1.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the bullet graph.
		///</summary>
		public BulletGraph<T> ValueInnerExtent(Double valueInnerExtent)
		{
			this.Model.ValueInnerExtent = valueInnerExtent;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the position at which to stop rendering the actual value geometries as a value from 0 to 1 measured from the front/bottom of the bullet graph.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the bullet graph.
		///</summary>
		public BulletGraph<T> ValueOuterExtent(Double valueOuterExtent)
		{
			this.Model.ValueOuterExtent = valueOuterExtent;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the interval to use for the scale.
		///</summary>
		public BulletGraph<T> Interval(Double interval)
		{
			this.Model.Interval = interval;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///A value to start adding tickmarks, added to the scale's MinimumValue.
		///</summary>
		public BulletGraph<T> TicksPostInitial(Double ticksPostInitial)
		{
			this.Model.TicksPostInitial = ticksPostInitial;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///A value to stop adding tickmarks, subtracted from the scale's MaximumValue.
		///</summary>
		public BulletGraph<T> TicksPreTerminal(Double ticksPreTerminal)
		{
			this.Model.TicksPreTerminal = ticksPreTerminal;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the interval to use for rendering labels. This defaults to be the same interval as the tickmarks on the scale.
		///</summary>
		public BulletGraph<T> LabelInterval(Double labelInterval)
		{
			this.Model.LabelInterval = labelInterval;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the position at which to put the labels as a value from 0 to 1, measured from the bottom of the scale.
		///Values further from zero than 1 can be used to hide the labels of the bullet graph.
		///</summary>
		public BulletGraph<T> LabelExtent(Double labelExtent)
		{
			this.Model.LabelExtent = labelExtent;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///A value to start adding labels, added to the scale's MinimumValue.
		///</summary>
		public BulletGraph<T> LabelsPostInitial(Double labelsPostInitial)
		{
			this.Model.LabelsPostInitial = labelsPostInitial;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///A value to stop adding labels, subtracted from the scale's MaximumValue.
		///</summary>
		public BulletGraph<T> LabelsPreTerminal(Double labelsPreTerminal)
		{
			this.Model.LabelsPreTerminal = labelsPreTerminal;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the number of minor tickmarks to place between major tickmarks.
		///</summary>
		public BulletGraph<T> MinorTickCount(Double minorTickCount)
		{
			this.Model.MinorTickCount = minorTickCount;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the position at which to start rendering the major tickmarks as a value from 0 to 1, measured from the front/bottom of the bullet graph.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the bullet graph.
		///</summary>
		public BulletGraph<T> TickStartExtent(Double tickStartExtent)
		{
			this.Model.TickStartExtent = tickStartExtent;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the position at which to stop rendering the major tickmarks as a value from 0 to 1, measured from the front/bottom of the bullet graph.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the bullet graph.
		///</summary>
		public BulletGraph<T> TickEndExtent(Double tickEndExtent)
		{
			this.Model.TickEndExtent = tickEndExtent;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the stroke thickness to use when rendering ticks.
		///</summary>
		public BulletGraph<T> TickStrokeThickness(Double tickStrokeThickness)
		{
			this.Model.TickStrokeThickness = tickStrokeThickness;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the brush to use for the major tickmarks.
		///</summary>
		public BulletGraph<T> TickBrush(string tickBrush)
		{
			this.Model.TickBrush = tickBrush;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the brush to use for the major tickmarks.
		///</summary>
		public BulletGraph<T> TickBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.TickBrush = brush.Model.ToJson();
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the brush to use for the label font.
		///</summary>
		public BulletGraph<T> FontBrush(string fontBrush)
		{
			this.Model.FontBrush = fontBrush;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the brush to use for the label font.
		///</summary>
		public BulletGraph<T> FontBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.FontBrush = brush.Model.ToJson();
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the brush to use for the actual value element.
		///</summary>
		public BulletGraph<T> ValueBrush(string valueBrush)
		{
			this.Model.ValueBrush = valueBrush;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the brush to use for the actual value element.
		///</summary>
		public BulletGraph<T> ValueBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.ValueBrush = brush.Model.ToJson();
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the brush to use for the outline of actual value element.
		///</summary>
		public BulletGraph<T> ValueOutline(string valueOutline)
		{
			this.Model.ValueOutline = valueOutline;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the brush to use for the outline of actual value element.
		///</summary>
		public BulletGraph<T> ValueOutline(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.ValueOutline = brush.Model.ToJson();
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the stroke thickness to use when rendering single actual value element.
		///</summary>
		public BulletGraph<T> ValueStrokeThickness(Double valueStrokeThickness)
		{
			this.Model.ValueStrokeThickness = valueStrokeThickness;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the position at which to start rendering the minor tickmarks as a value from 0 to 1, measured from the front/bottom of the bullet graph.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the bullet graph.
		///</summary>
		public BulletGraph<T> MinorTickStartExtent(Double minorTickStartExtent)
		{
			this.Model.MinorTickStartExtent = minorTickStartExtent;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the position at which to stop rendering the minor tickmarks as a value from 0 to 1, measured from the front/bottom of the bullet graph.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the bullet graph.
		///</summary>
		public BulletGraph<T> MinorTickEndExtent(Double minorTickEndExtent)
		{
			this.Model.MinorTickEndExtent = minorTickEndExtent;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the stroke thickness to use when rendering minor ticks.
		///</summary>
		public BulletGraph<T> MinorTickStrokeThickness(Double minorTickStrokeThickness)
		{
			this.Model.MinorTickStrokeThickness = minorTickStrokeThickness;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the brush to use for the minor tickmarks.
		///</summary>
		public BulletGraph<T> MinorTickBrush(string minorTickBrush)
		{
			this.Model.MinorTickBrush = minorTickBrush;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the brush to use for the minor tickmarks.
		///</summary>
		public BulletGraph<T> MinorTickBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.MinorTickBrush = brush.Model.ToJson();
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets a value indicating whether the scale is inverted.
		///When the scale is inverted the direction in which the scale values increase is right to left.
		///</summary>
		public BulletGraph<T> IsScaleInverted(bool isScaleInverted)
		{
			this.Model.IsScaleInverted = isScaleInverted;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the brush to use to fill the backing of the bullet graph.
		///</summary>
		public BulletGraph<T> BackingBrush(string backingBrush)
		{
			this.Model.BackingBrush = backingBrush;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the brush to use to fill the backing of the bullet graph.
		///</summary>
		public BulletGraph<T> BackingBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.BackingBrush = brush.Model.ToJson();
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the brush to use for the outline of the backing.
		///</summary>
		public BulletGraph<T> BackingOutline(string backingOutline)
		{
			this.Model.BackingOutline = backingOutline;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the brush to use for the outline of the backing.
		///</summary>
		public BulletGraph<T> BackingOutline(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.BackingOutline = brush.Model.ToJson();
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the stroke thickness of the backing outline.
		///</summary>
		public BulletGraph<T> BackingStrokeThickness(Double backingStrokeThickness)
		{
			this.Model.BackingStrokeThickness = backingStrokeThickness;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the inner extent of the bullet graph backing.
		///</summary>
		public BulletGraph<T> BackingInnerExtent(Double backingInnerExtent)
		{
			this.Model.BackingInnerExtent = backingInnerExtent;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the outer extent of the bullet graph backing.
		///</summary>
		public BulletGraph<T> BackingOuterExtent(Double backingOuterExtent)
		{
			this.Model.BackingOuterExtent = backingOuterExtent;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the position at which to start rendering the scale, measured from the front/bottom of the bullet graph as a value from 0 to 1.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the bullet graph.
		///</summary>
		public BulletGraph<T> ScaleStartExtent(Double scaleStartExtent)
		{
			this.Model.ScaleStartExtent = scaleStartExtent;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the position at which to stop rendering the scale as a value from 0 to 1, measured from the front/bottom of the bullet graph.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the bullet graph.
		///</summary>
		public BulletGraph<T> ScaleEndExtent(Double scaleEndExtent)
		{
			this.Model.ScaleEndExtent = scaleEndExtent;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the brush to use when rendering the fill of the comparative marker.
		///</summary>
		public BulletGraph<T> TargetValueBrush(string targetValueBrush)
		{
			this.Model.TargetValueBrush = targetValueBrush;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the brush to use when rendering the fill of the comparative marker.
		///</summary>
		public BulletGraph<T> TargetValueBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.TargetValueBrush = brush.Model.ToJson();
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Get or sets the breadth of the target value element.
		///</summary>
		public BulletGraph<T> TargetValueBreadth(Double targetValueBreadth)
		{
			this.Model.TargetValueBreadth = targetValueBreadth;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the position at which to start rendering the target value, measured from the front/bottom of the control as a value from 0 to 1.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the bullet graph.
		///</summary>
		public BulletGraph<T> TargetValueInnerExtent(Double targetValueInnerExtent)
		{
			this.Model.TargetValueInnerExtent = targetValueInnerExtent;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the position at which to start rendering the target value, measured from the front/bottom of the control as a value from 0 to 1.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the bullet graph.
		///</summary>
		public BulletGraph<T> TargetValueOuterExtent(Double targetValueOuterExtent)
		{
			this.Model.TargetValueOuterExtent = targetValueOuterExtent;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the brush to use when rendering the outline of the target value.
		///</summary>
		public BulletGraph<T> TargetValueOutline(string targetValueOutline)
		{
			this.Model.TargetValueOutline = targetValueOutline;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the brush to use when rendering the outline of the target value.
		///</summary>
		public BulletGraph<T> TargetValueOutline(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.TargetValueOutline = brush.Model.ToJson();
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the stroke thickness of the outline of the target value bar.
		///</summary>
		public BulletGraph<T> TargetValueStrokeThickness(Double targetValueStrokeThickness)
		{
			this.Model.TargetValueStrokeThickness = targetValueStrokeThickness;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the number of milliseconds over which changes to the bullet graph should be animated.
		///</summary>
		public BulletGraph<T> TransitionDuration(Int32 transitionDuration)
		{
			this.Model.TransitionDuration = transitionDuration;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the time in milliseconds that tooltip appearance is delayed with.
		///</summary>
		public BulletGraph<T> ShowToolTipTimeout(Int32 showToolTipTimeout)
		{
			this.Model.ShowToolTipTimeout = showToolTipTimeout;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets a value indicating whether tooltips are enabled.
		///</summary>
		public BulletGraph<T> ShowToolTip(bool showToolTip)
		{
			this.Model.ShowToolTip = showToolTip;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the font.
		///</summary>
		public BulletGraph<T> Font(string font)
		{
			this.Model.Font = font;
			return (BulletGraph<T>)this;
		}
		///<summary>
		///Sets the scaling value used to affect the pixel density of the control.
		///</summary>
		///<remarks>
		///A higher scaling ratio will produce crisper visuals at the expense of memory.  Lower values will cause the control
		///to appear blurry.
		///</remarks>
		public BulletGraph<T> PixelScalingRatio(Double pixelScalingRatio)
		{
			this.Model.PixelScalingRatio = pixelScalingRatio;
			return (BulletGraph<T>)this;
		}
	}
}
