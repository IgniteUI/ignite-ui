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
	///wrapper around RadialGaugeModel class
	///</summary>
	public partial class RadialGauge<T>
		where T : class
	{
		///<summary>
		///Sets the minimum value of the scale.
		///</summary>
		public RadialGauge<T> MinimumValue(Double minimumValue)
		{
			this.Model.MinimumValue = minimumValue;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the maximum value of the scale.
		///</summary>
		public RadialGauge<T> MaximumValue(Double maximumValue)
		{
			this.Model.MaximumValue = maximumValue;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the interval to use for the scale.
		///</summary>
		public RadialGauge<T> Interval(Double interval)
		{
			this.Model.Interval = interval;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the x position of the center of the gauge with the value ranging from 0 to 1.
		///</summary>
		public RadialGauge<T> CenterX(Double centerX)
		{
			this.Model.CenterX = centerX;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the y position of the center of the gauge with the value ranging from 0 to 1.
		///</summary>
		public RadialGauge<T> CenterY(Double centerY)
		{
			this.Model.CenterY = centerY;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the value at which to point the needle of the gauge.
		///</summary>
		public RadialGauge<T> Value(Double value)
		{
			this.Model.Value = value;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the start angle for the scale in degrees.
		///</summary>
		public RadialGauge<T> ScaleStartAngle(Double scaleStartAngle)
		{
			this.Model.ScaleStartAngle = scaleStartAngle;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the end angle for the scale in degrees.
		///</summary>
		public RadialGauge<T> ScaleEndAngle(Double scaleEndAngle)
		{
			this.Model.ScaleEndAngle = scaleEndAngle;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the direction in which the scale sweeps around the center from the start angle to end angle.
		///</summary>
		public RadialGauge<T> ScaleSweepDirection(SweepDirection scaleSweepDirection)
		{
			this.Model.ScaleSweepDirection = scaleSweepDirection;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the number of milliseconds over which changes to the gauge should be animated.
		///</summary>
		public RadialGauge<T> TransitionDuration(Int32 transitionDuration)
		{
			this.Model.TransitionDuration = transitionDuration;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use when rendering the fill of the needle.
		///</summary>
		public RadialGauge<T> NeedleBrush(string needleBrush)
		{
			this.Model.NeedleBrush = needleBrush;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use when rendering the fill of the needle.
		///</summary>
		public RadialGauge<T> NeedleBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.NeedleBrush = brush.Model.ToJson();
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use when rendering the outline of the needle.
		///</summary>
		public RadialGauge<T> NeedleOutline(string needleOutline)
		{
			this.Model.NeedleOutline = needleOutline;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use when rendering the outline of the needle.
		///</summary>
		public RadialGauge<T> NeedleOutline(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.NeedleOutline = brush.Model.ToJson();
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the extent (from -1 to 1) at which to start rendering the needle, measured from the center of the gauge. 
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public RadialGauge<T> NeedleStartExtent(Double needleStartExtent)
		{
			this.Model.NeedleStartExtent = needleStartExtent;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the extent (from -1 to 1) at which to end rendering the needle, measured from the center of the gauge.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public RadialGauge<T> NeedleEndExtent(Double needleEndExtent)
		{
			this.Model.NeedleEndExtent = needleEndExtent;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the shape to use when rendering the needle from a number of options.
		///</summary>
		public RadialGauge<T> NeedleShape(RadialGaugeNeedleShape needleShape)
		{
			this.Model.NeedleShape = needleShape;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the width of the needle at its point using a value from (0 to 1). Note: Only some needle shapes respect this property.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public RadialGauge<T> NeedleStartWidthRatio(Double needleStartWidthRatio)
		{
			this.Model.NeedleStartWidthRatio = needleStartWidthRatio;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the width of the needle at its point using a value from (0 to 1). Note: Only some needle shapes respect this property.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public RadialGauge<T> NeedleEndWidthRatio(Double needleEndWidthRatio)
		{
			this.Model.NeedleEndWidthRatio = needleEndWidthRatio;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the width of the needle at its feature which is closest to the base (e.g. a bulb) with a value from 0 to 1. Note: Only some needle shapes respect this property, namely: NeedleWithBulb, RectangleWithBulb, TrapezoidWithBulb, and TriangleWithBulb.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public RadialGauge<T> NeedleBaseFeatureWidthRatio(Double needleBaseFeatureWidthRatio)
		{
			this.Model.NeedleBaseFeatureWidthRatio = needleBaseFeatureWidthRatio;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the extent of the feature which is closest to the base (e.g. a bulb) with a value from -1 to 1. Note: Only some needle shapes respect this property, namely: NeedleWithBulb, RectangleWithBulb, TrapezoidWithBulb, and TriangleWithBulb.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public RadialGauge<T> NeedleBaseFeatureExtent(Double needleBaseFeatureExtent)
		{
			this.Model.NeedleBaseFeatureExtent = needleBaseFeatureExtent;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the width of the needle at its feature which is closest to the point (e.g. the tapering point of a needle) with a value from 0 to 1. Note: Only some needle shapes respect this property.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public RadialGauge<T> NeedlePointFeatureWidthRatio(Double needlePointFeatureWidthRatio)
		{
			this.Model.NeedlePointFeatureWidthRatio = needlePointFeatureWidthRatio;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the extent of the feature which is closest to the point (e.g. the tapering point of a needle) with a value from -1 to 1. Note: Only some needle shapes respect this property.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public RadialGauge<T> NeedlePointFeatureExtent(Double needlePointFeatureExtent)
		{
			this.Model.NeedlePointFeatureExtent = needlePointFeatureExtent;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the width of the cap of the needle with a value from 0 to 1. Note: Will only take effect if you have a cap set on the needle.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public RadialGauge<T> NeedlePivotWidthRatio(Double needlePivotWidthRatio)
		{
			this.Model.NeedlePivotWidthRatio = needlePivotWidthRatio;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the width of the inner cutout section of the needle cap with a value from 0 to 1. Note: Will only take effect if you have a cap set on the needle that has a cutout section.
		///</summary>
		public RadialGauge<T> NeedlePivotInnerWidthRatio(Double needlePivotInnerWidthRatio)
		{
			this.Model.NeedlePivotInnerWidthRatio = needlePivotInnerWidthRatio;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the shape to use for the needle cap.
		///</summary>
		public RadialGauge<T> NeedlePivotShape(RadialGaugePivotShape needlePivotShape)
		{
			this.Model.NeedlePivotShape = needlePivotShape;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the position at which to start rendering the scale, measured from the center of the gauge as a value from 0 to 1.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public RadialGauge<T> ScaleStartExtent(Double scaleStartExtent)
		{
			this.Model.ScaleStartExtent = scaleStartExtent;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use for filling the needle cap. Note: this only applies to certain cap shapes.
		///</summary>
		public RadialGauge<T> NeedlePivotBrush(string needlePivotBrush)
		{
			this.Model.NeedlePivotBrush = needlePivotBrush;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use for filling the needle cap. Note: this only applies to certain cap shapes.
		///</summary>
		public RadialGauge<T> NeedlePivotBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.NeedlePivotBrush = brush.Model.ToJson();
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use for the outlines of the needle cap.
		///</summary>
		public RadialGauge<T> NeedlePivotOutline(string needlePivotOutline)
		{
			this.Model.NeedlePivotOutline = needlePivotOutline;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use for the outlines of the needle cap.
		///</summary>
		public RadialGauge<T> NeedlePivotOutline(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.NeedlePivotOutline = brush.Model.ToJson();
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the stroke thickness of the needle outline.
		///</summary>
		public RadialGauge<T> NeedleStrokeThickness(Double needleStrokeThickness)
		{
			this.Model.NeedleStrokeThickness = needleStrokeThickness;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the stroke thickness to use for the outline of the needle cap.
		///</summary>
		public RadialGauge<T> NeedlePivotStrokeThickness(Double needlePivotStrokeThickness)
		{
			this.Model.NeedlePivotStrokeThickness = needlePivotStrokeThickness;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the position at which to stop rendering the scale as a value from 0 to 1 measured from the center of the gauge.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public RadialGauge<T> ScaleEndExtent(Double scaleEndExtent)
		{
			this.Model.ScaleEndExtent = scaleEndExtent;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the position at which to put the labels as a value from 0 to 1, measured form the center of the gauge.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public RadialGauge<T> LabelExtent(Double labelExtent)
		{
			this.Model.LabelExtent = labelExtent;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the interval to use for rendering labels. This defaults to be the same interval as the tickmarks on the scale.
		///</summary>
		public RadialGauge<T> LabelInterval(Double labelInterval)
		{
			this.Model.LabelInterval = labelInterval;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the position at which to start rendering the major tickmarks as a value from 0 to 1, measured from the center of the gauge.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public RadialGauge<T> TickStartExtent(Double tickStartExtent)
		{
			this.Model.TickStartExtent = tickStartExtent;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the position at which to stop rendering the major tickmarks as a value from 0 to 1, measured from the center of the gauge.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public RadialGauge<T> TickEndExtent(Double tickEndExtent)
		{
			this.Model.TickEndExtent = tickEndExtent;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the stroke thickness to use when rendering ticks.
		///</summary>
		public RadialGauge<T> TickStrokeThickness(Double tickStrokeThickness)
		{
			this.Model.TickStrokeThickness = tickStrokeThickness;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use for the major tickmarks.
		///</summary>
		public RadialGauge<T> TickBrush(string tickBrush)
		{
			this.Model.TickBrush = tickBrush;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use for the major tickmarks.
		///</summary>
		public RadialGauge<T> TickBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.TickBrush = brush.Model.ToJson();
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use for the label font.
		///</summary>
		public RadialGauge<T> FontBrush(string fontBrush)
		{
			this.Model.FontBrush = fontBrush;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use for the label font.
		///</summary>
		public RadialGauge<T> FontBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.FontBrush = brush.Model.ToJson();
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the position at which to start rendering the minor tickmarks as a value from 0 to 1, measured from the center of the gauge.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public RadialGauge<T> MinorTickStartExtent(Double minorTickStartExtent)
		{
			this.Model.MinorTickStartExtent = minorTickStartExtent;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the position at which to stop rendering the minor tickmarks as a value from 0 to 1, measured from the center of the gauge.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public RadialGauge<T> MinorTickEndExtent(Double minorTickEndExtent)
		{
			this.Model.MinorTickEndExtent = minorTickEndExtent;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the stroke thickness to use when rendering minor ticks.
		///</summary>
		public RadialGauge<T> MinorTickStrokeThickness(Double minorTickStrokeThickness)
		{
			this.Model.MinorTickStrokeThickness = minorTickStrokeThickness;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use for the minor tickmarks.
		///</summary>
		public RadialGauge<T> MinorTickBrush(string minorTickBrush)
		{
			this.Model.MinorTickBrush = minorTickBrush;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use for the minor tickmarks.
		///</summary>
		public RadialGauge<T> MinorTickBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.MinorTickBrush = brush.Model.ToJson();
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the number of minor tickmarks to place between major tickmarks.
		///</summary>
		public RadialGauge<T> MinorTickCount(Double minorTickCount)
		{
			this.Model.MinorTickCount = minorTickCount;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use to fill the background of the scale.
		///</summary>
		public RadialGauge<T> ScaleBrush(string scaleBrush)
		{
			this.Model.ScaleBrush = scaleBrush;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use to fill the background of the scale.
		///</summary>
		public RadialGauge<T> ScaleBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.ScaleBrush = brush.Model.ToJson();
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use to fill the backing of the gauge.
		///</summary>
		public RadialGauge<T> BackingBrush(string backingBrush)
		{
			this.Model.BackingBrush = backingBrush;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use to fill the backing of the gauge.
		///</summary>
		public RadialGauge<T> BackingBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.BackingBrush = brush.Model.ToJson();
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use for the outline of the backing.
		///</summary>
		public RadialGauge<T> BackingOutline(string backingOutline)
		{
			this.Model.BackingOutline = backingOutline;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use for the outline of the backing.
		///</summary>
		public RadialGauge<T> BackingOutline(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.BackingOutline = brush.Model.ToJson();
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the stroke thickness of the backing outline.
		///</summary>
		public RadialGauge<T> BackingStrokeThickness(Double backingStrokeThickness)
		{
			this.Model.BackingStrokeThickness = backingStrokeThickness;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the outer extent of the gauge backing.
		///</summary>
		public RadialGauge<T> BackingOuterExtent(Double backingOuterExtent)
		{
			this.Model.BackingOuterExtent = backingOuterExtent;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the over sweep angle to apply to the backing if it is displaying fitted (in degrees). Must be greater or equal to 0.
		///</summary>
		public RadialGauge<T> BackingOversweep(Double backingOversweep)
		{
			this.Model.BackingOversweep = backingOversweep;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the extra degrees of sweep to apply to the scale background. Must be greater or equal to 0.
		///</summary>
		public RadialGauge<T> ScaleOversweep(Double scaleOversweep)
		{
			this.Model.ScaleOversweep = scaleOversweep;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the oversweep shape to use for the excess fill area for the scale.
		///</summary>
		public RadialGauge<T> ScaleOversweepShape(RadialGaugeScaleOversweepShape scaleOversweepShape)
		{
			this.Model.ScaleOversweepShape = scaleOversweepShape;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the corner rounding radius to use for the fitted scale backings.
		///</summary>
		public RadialGauge<T> BackingCornerRadius(Double backingCornerRadius)
		{
			this.Model.BackingCornerRadius = backingCornerRadius;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the inner extent of the gauge backing.
		///</summary>
		public RadialGauge<T> BackingInnerExtent(Double backingInnerExtent)
		{
			this.Model.BackingInnerExtent = backingInnerExtent;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the type of shape to use for the backing of the gauge.
		///</summary>
		public RadialGauge<T> BackingShape(RadialGaugeBackingShape backingShape)
		{
			this.Model.BackingShape = backingShape;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the multiplying factor to apply to the normal radius of the gauge. 
		///The radius of the gauge is defined by the minimum of the width and height of the control divided by 2.0. 
		///This introduces a multiplicative factor to that value.
		///</summary>
		public RadialGauge<T> RadiusMultiplier(Double radiusMultiplier)
		{
			this.Model.RadiusMultiplier = radiusMultiplier;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the strategy to use for omitting labels if the first and last label have the same value.
		///</summary>
		public RadialGauge<T> DuplicateLabelOmissionStrategy(RadialGaugeDuplicateLabelOmissionStrategy duplicateLabelOmissionStrategy)
		{
			this.Model.DuplicateLabelOmissionStrategy = duplicateLabelOmissionStrategy;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets whether needle dragging is enabled or not.
		///</summary>
		public RadialGauge<T> IsNeedleDraggingEnabled(bool isNeedleDraggingEnabled)
		{
			this.Model.IsNeedleDraggingEnabled = isNeedleDraggingEnabled;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets whether the needle is constrained within the minimum and maximum value range during dragging.
		///</summary>
		public RadialGauge<T> IsNeedleDraggingConstrained(bool isNeedleDraggingConstrained)
		{
			this.Model.IsNeedleDraggingConstrained = isNeedleDraggingConstrained;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the font.
		///</summary>
		public RadialGauge<T> Font(string font)
		{
			this.Model.Font = font;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Gets the transition progress of the animation when the control is animating.
		///</summary>
		public RadialGauge<T> TransitionProgress(Double transitionProgress)
		{
			this.Model.TransitionProgress = transitionProgress;
			return (RadialGauge<T>)this;
		}
		///<summary>
		///Sets the scaling value used to affect the pixel density of the control.
		///</summary>
		///<remarks>
		///A higher scaling ratio will produce crisper visuals at the expense of memory.  Lower values will cause the control
		///to appear blurry.
		///</remarks>
		public RadialGauge<T> PixelScalingRatio(Double pixelScalingRatio)
		{
			this.Model.PixelScalingRatio = pixelScalingRatio;
			return (RadialGauge<T>)this;
		}
	}
}
