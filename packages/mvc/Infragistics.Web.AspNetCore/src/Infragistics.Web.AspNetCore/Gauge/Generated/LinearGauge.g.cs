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
	///wrapper around LinearGaugeModel class
	///</summary>
	public partial class LinearGauge<T>
		where T : class
	{
		///<summary>
		///Sets the orientation of the scale.
		///</summary>
		public LinearGauge<T> Orientation(LinearScaleOrientation orientation)
		{
			this.Model.Orientation = orientation;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the minimum value of the scale.
		///</summary>
		public LinearGauge<T> MinimumValue(Double minimumValue)
		{
			this.Model.MinimumValue = minimumValue;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the maximum value of the scale.
		///</summary>
		public LinearGauge<T> MaximumValue(Double maximumValue)
		{
			this.Model.MaximumValue = maximumValue;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the value at which the needle is positioned.
		///</summary>
		public LinearGauge<T> Value(Double value)
		{
			this.Model.Value = value;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the shape to use when rendering the needle from a number of options.
		///</summary>
		public LinearGauge<T> NeedleShape(LinearGraphNeedleShape needleShape)
		{
			this.Model.NeedleShape = needleShape;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the name used for needle.
		///</summary>
		public LinearGauge<T> NeedleName(string needleName)
		{
			this.Model.NeedleName = needleName;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the position at which to start rendering the ranges, measured from the front/bottom of the control as a value from 0 to 1.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the linear gauge.
		///</summary>
		public LinearGauge<T> RangeInnerExtent(Double rangeInnerExtent)
		{
			this.Model.RangeInnerExtent = rangeInnerExtent;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the position at which to start rendering the scale, measured from the bottom/front (when orientation is horizontal/vertical) of the control as a value from 0 to 1.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the linear gauge.
		///</summary>
		public LinearGauge<T> ScaleInnerExtent(Double scaleInnerExtent)
		{
			this.Model.ScaleInnerExtent = scaleInnerExtent;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the position at which to stop rendering the range as a value from 0 to 1 measured from the front/bottom of the linear gauge.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the linear gauge.
		///</summary>
		public LinearGauge<T> RangeOuterExtent(Double rangeOuterExtent)
		{
			this.Model.RangeOuterExtent = rangeOuterExtent;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the position at which to stop rendering the scale as a value from 0 to 1 measured from the bottom/front (when orientation is horizontal/vertical) of the linear gauge.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the linear gauge.
		///</summary>
		public LinearGauge<T> ScaleOuterExtent(Double scaleOuterExtent)
		{
			this.Model.ScaleOuterExtent = scaleOuterExtent;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the position at which to start rendering the needle geometry, measured from the front/bottom of the linear gauge as a value from 0 to 1.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the linear gauge.
		///</summary>
		public LinearGauge<T> NeedleInnerExtent(Double needleInnerExtent)
		{
			this.Model.NeedleInnerExtent = needleInnerExtent;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the position at which to stop rendering the needle geometry as a value from 0 to 1 measured from the front/bottom of the linear gauge.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the linear gauge.
		///</summary>
		public LinearGauge<T> NeedleOuterExtent(Double needleOuterExtent)
		{
			this.Model.NeedleOuterExtent = needleOuterExtent;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the width of the needle's inner base.
		///</summary>
		public LinearGauge<T> NeedleInnerBaseWidth(Double needleInnerBaseWidth)
		{
			this.Model.NeedleInnerBaseWidth = needleInnerBaseWidth;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the width of the needle's outer base.
		///</summary>
		public LinearGauge<T> NeedleOuterBaseWidth(Double needleOuterBaseWidth)
		{
			this.Model.NeedleOuterBaseWidth = needleOuterBaseWidth;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the width of the needle's inner point.
		///</summary>
		public LinearGauge<T> NeedleInnerPointWidth(Double needleInnerPointWidth)
		{
			this.Model.NeedleInnerPointWidth = needleInnerPointWidth;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the width of the needle's outer point.
		///</summary>
		public LinearGauge<T> NeedleOuterPointWidth(Double needleOuterPointWidth)
		{
			this.Model.NeedleOuterPointWidth = needleOuterPointWidth;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the extent of the needle's inner point.
		///</summary>
		public LinearGauge<T> NeedleInnerPointExtent(Double needleInnerPointExtent)
		{
			this.Model.NeedleInnerPointExtent = needleInnerPointExtent;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the extent of the needle's outer point.
		///</summary>
		public LinearGauge<T> NeedleOuterPointExtent(Double needleOuterPointExtent)
		{
			this.Model.NeedleOuterPointExtent = needleOuterPointExtent;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the interval to use for the scale.
		///</summary>
		public LinearGauge<T> Interval(Double interval)
		{
			this.Model.Interval = interval;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///A value to start adding tickmarks, added to the scale's MinimumValue.
		///</summary>
		public LinearGauge<T> TicksPostInitial(Double ticksPostInitial)
		{
			this.Model.TicksPostInitial = ticksPostInitial;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///A value to stop adding tickmarks, subtracted from the scale's MaximumValue.
		///</summary>
		public LinearGauge<T> TicksPreTerminal(Double ticksPreTerminal)
		{
			this.Model.TicksPreTerminal = ticksPreTerminal;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the interval to use for rendering labels. This defaults to be the same interval as the tickmarks on the scale.
		///</summary>
		public LinearGauge<T> LabelInterval(Double labelInterval)
		{
			this.Model.LabelInterval = labelInterval;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the position at which to put the labels as a value from 0 to 1, measured from the bottom of the scale.
		///Values further from zero than 1 can be used to hide the labels of the linear gauge.
		///</summary>
		public LinearGauge<T> LabelExtent(Double labelExtent)
		{
			this.Model.LabelExtent = labelExtent;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///A value to start adding labels, added to the scale's MinimumValue.
		///</summary>
		public LinearGauge<T> LabelsPostInitial(Double labelsPostInitial)
		{
			this.Model.LabelsPostInitial = labelsPostInitial;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///A value to stop adding labels, subtracted from the scale's MaximumValue.
		///</summary>
		public LinearGauge<T> LabelsPreTerminal(Double labelsPreTerminal)
		{
			this.Model.LabelsPreTerminal = labelsPreTerminal;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the number of minor tickmarks to place between major tickmarks.
		///</summary>
		public LinearGauge<T> MinorTickCount(Double minorTickCount)
		{
			this.Model.MinorTickCount = minorTickCount;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the position at which to start rendering the major tickmarks as a value from 0 to 1, measured from the front/bottom of the linear gauge.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the linear gauge.
		///</summary>
		public LinearGauge<T> TickStartExtent(Double tickStartExtent)
		{
			this.Model.TickStartExtent = tickStartExtent;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the position at which to stop rendering the major tickmarks as a value from 0 to 1, measured from the front/bottom of the linear gauge.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the linear gauge.
		///</summary>
		public LinearGauge<T> TickEndExtent(Double tickEndExtent)
		{
			this.Model.TickEndExtent = tickEndExtent;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the stroke thickness to use when rendering ticks.
		///</summary>
		public LinearGauge<T> TickStrokeThickness(Double tickStrokeThickness)
		{
			this.Model.TickStrokeThickness = tickStrokeThickness;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use for the major tickmarks.
		///</summary>
		public LinearGauge<T> TickBrush(string tickBrush)
		{
			this.Model.TickBrush = tickBrush;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use for the major tickmarks.
		///</summary>
		public LinearGauge<T> TickBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.TickBrush = brush.Model.ToJson();
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use for the label font.
		///</summary>
		public LinearGauge<T> FontBrush(string fontBrush)
		{
			this.Model.FontBrush = fontBrush;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use for the label font.
		///</summary>
		public LinearGauge<T> FontBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.FontBrush = brush.Model.ToJson();
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the needle breadth.
		///</summary>
		public LinearGauge<T> NeedleBreadth(Double needleBreadth)
		{
			this.Model.NeedleBreadth = needleBreadth;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use for needle element.
		///</summary>
		public LinearGauge<T> NeedleBrush(string needleBrush)
		{
			this.Model.NeedleBrush = needleBrush;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use for needle element.
		///</summary>
		public LinearGauge<T> NeedleBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.NeedleBrush = brush.Model.ToJson();
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use for the outline of needle element.
		///</summary>
		public LinearGauge<T> NeedleOutline(string needleOutline)
		{
			this.Model.NeedleOutline = needleOutline;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use for the outline of needle element.
		///</summary>
		public LinearGauge<T> NeedleOutline(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.NeedleOutline = brush.Model.ToJson();
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the stroke thickness to use when rendering single actual value element.
		///</summary>
		public LinearGauge<T> NeedleStrokeThickness(Double needleStrokeThickness)
		{
			this.Model.NeedleStrokeThickness = needleStrokeThickness;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the position at which to start rendering the minor tickmarks as a value from 0 to 1, measured from the front/bottom of the linear gauge.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the linear gauge.
		///</summary>
		public LinearGauge<T> MinorTickStartExtent(Double minorTickStartExtent)
		{
			this.Model.MinorTickStartExtent = minorTickStartExtent;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the position at which to stop rendering the minor tickmarks as a value from 0 to 1, measured from the front/bottom of the linear gauge.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the linear gauge.
		///</summary>
		public LinearGauge<T> MinorTickEndExtent(Double minorTickEndExtent)
		{
			this.Model.MinorTickEndExtent = minorTickEndExtent;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the stroke thickness to use when rendering minor ticks.
		///</summary>
		public LinearGauge<T> MinorTickStrokeThickness(Double minorTickStrokeThickness)
		{
			this.Model.MinorTickStrokeThickness = minorTickStrokeThickness;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use for the minor tickmarks.
		///</summary>
		public LinearGauge<T> MinorTickBrush(string minorTickBrush)
		{
			this.Model.MinorTickBrush = minorTickBrush;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use for the minor tickmarks.
		///</summary>
		public LinearGauge<T> MinorTickBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.MinorTickBrush = brush.Model.ToJson();
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets a value indicating whether the scale is inverted.
		///When the scale is inverted the direction in which the scale values increase is right to left.
		///</summary>
		public LinearGauge<T> IsScaleInverted(bool isScaleInverted)
		{
			this.Model.IsScaleInverted = isScaleInverted;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use to fill the backing of the linear gauge.
		///</summary>
		public LinearGauge<T> BackingBrush(string backingBrush)
		{
			this.Model.BackingBrush = backingBrush;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use to fill the backing of the linear gauge.
		///</summary>
		public LinearGauge<T> BackingBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.BackingBrush = brush.Model.ToJson();
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use for the outline of the backing.
		///</summary>
		public LinearGauge<T> BackingOutline(string backingOutline)
		{
			this.Model.BackingOutline = backingOutline;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use for the outline of the backing.
		///</summary>
		public LinearGauge<T> BackingOutline(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.BackingOutline = brush.Model.ToJson();
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the stroke thickness of the backing outline.
		///</summary>
		public LinearGauge<T> BackingStrokeThickness(Double backingStrokeThickness)
		{
			this.Model.BackingStrokeThickness = backingStrokeThickness;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the inner extent of the linear gauge backing.
		///</summary>
		public LinearGauge<T> BackingInnerExtent(Double backingInnerExtent)
		{
			this.Model.BackingInnerExtent = backingInnerExtent;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the outer extent of the linear gauge backing.
		///</summary>
		public LinearGauge<T> BackingOuterExtent(Double backingOuterExtent)
		{
			this.Model.BackingOuterExtent = backingOuterExtent;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the position at which to start rendering the scale, measured from the front/bottom of the linear gauge as a value from 0 to 1.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the linear gauge.
		///</summary>
		public LinearGauge<T> ScaleStartExtent(Double scaleStartExtent)
		{
			this.Model.ScaleStartExtent = scaleStartExtent;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the position at which to stop rendering the scale as a value from 0 to 1, measured from the front/bottom of the linear gauge.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the linear gauge.
		///</summary>
		public LinearGauge<T> ScaleEndExtent(Double scaleEndExtent)
		{
			this.Model.ScaleEndExtent = scaleEndExtent;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use to fill the scale of the linear gauge.
		///</summary>
		public LinearGauge<T> ScaleBrush(string scaleBrush)
		{
			this.Model.ScaleBrush = scaleBrush;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use to fill the scale of the linear gauge.
		///</summary>
		public LinearGauge<T> ScaleBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.ScaleBrush = brush.Model.ToJson();
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use for the outline of the scale.
		///</summary>
		public LinearGauge<T> ScaleOutline(string scaleOutline)
		{
			this.Model.ScaleOutline = scaleOutline;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the brush to use for the outline of the scale.
		///</summary>
		public LinearGauge<T> ScaleOutline(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.ScaleOutline = brush.Model.ToJson();
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the stroke thickness of the scale outline.
		///</summary>
		public LinearGauge<T> ScaleStrokeThickness(Double scaleStrokeThickness)
		{
			this.Model.ScaleStrokeThickness = scaleStrokeThickness;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets whether needle dragging is enabled or not.
		///</summary>
		public LinearGauge<T> IsNeedleDraggingEnabled(bool isNeedleDraggingEnabled)
		{
			this.Model.IsNeedleDraggingEnabled = isNeedleDraggingEnabled;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the number of milliseconds over which changes to the linear gauge should be animated.
		///</summary>
		public LinearGauge<T> TransitionDuration(Int32 transitionDuration)
		{
			this.Model.TransitionDuration = transitionDuration;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the time in milliseconds that tooltip appearance is delayed with.
		///</summary>
		public LinearGauge<T> ShowToolTipTimeout(Int32 showToolTipTimeout)
		{
			this.Model.ShowToolTipTimeout = showToolTipTimeout;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets a value indicating whether tooltips are enabled.
		///</summary>
		public LinearGauge<T> ShowToolTip(bool showToolTip)
		{
			this.Model.ShowToolTip = showToolTip;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the font.
		///</summary>
		public LinearGauge<T> Font(string font)
		{
			this.Model.Font = font;
			return (LinearGauge<T>)this;
		}
		///<summary>
		///Sets the scaling value used to affect the pixel density of the control.
		///</summary>
		///<remarks>
		///A higher scaling ratio will produce crisper visuals at the expense of memory.  Lower values will cause the control
		///to appear blurry.
		///</remarks>
		public LinearGauge<T> PixelScalingRatio(Double pixelScalingRatio)
		{
			this.Model.PixelScalingRatio = pixelScalingRatio;
			return (LinearGauge<T>)this;
		}
	}
}
