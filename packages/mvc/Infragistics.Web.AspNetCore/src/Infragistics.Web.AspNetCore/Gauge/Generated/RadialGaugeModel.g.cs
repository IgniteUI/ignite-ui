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
	///class describing radial gauge object.
	///</summary>
	public partial class RadialGaugeModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the minimum value of the scale.
		///</summary>
		public Double? MinimumValue
		{
			get
			{
				return GetDouble("minimumValue");
			}
			set
			{
				SetDouble("minimumValue", value);
			}
		}

		///<summary>
		///Gets or sets the maximum value of the scale.
		///</summary>
		public Double? MaximumValue
		{
			get
			{
				return GetDouble("maximumValue");
			}
			set
			{
				SetDouble("maximumValue", value);
			}
		}

		///<summary>
		///Gets or sets the interval to use for the scale.
		///</summary>
		public Double? Interval
		{
			get
			{
				return GetDouble("interval");
			}
			set
			{
				SetDouble("interval", value);
			}
		}

		///<summary>
		///Gets or sets the x position of the center of the gauge with the value ranging from 0 to 1.
		///</summary>
		public Double? CenterX
		{
			get
			{
				return GetDouble("centerX");
			}
			set
			{
				SetDouble("centerX", value);
			}
		}

		///<summary>
		///Gets or sets the y position of the center of the gauge with the value ranging from 0 to 1.
		///</summary>
		public Double? CenterY
		{
			get
			{
				return GetDouble("centerY");
			}
			set
			{
				SetDouble("centerY", value);
			}
		}

		///<summary>
		///Gets or sets the value at which to point the needle of the gauge.
		///</summary>
		public Double? Value
		{
			get
			{
				return GetDouble("value");
			}
			set
			{
				SetDouble("value", value);
			}
		}

		///<summary>
		///Gets or sets the start angle for the scale in degrees.
		///</summary>
		public Double? ScaleStartAngle
		{
			get
			{
				return GetDouble("scaleStartAngle");
			}
			set
			{
				SetDouble("scaleStartAngle", value);
			}
		}

		///<summary>
		///Gets or sets the end angle for the scale in degrees.
		///</summary>
		public Double? ScaleEndAngle
		{
			get
			{
				return GetDouble("scaleEndAngle");
			}
			set
			{
				SetDouble("scaleEndAngle", value);
			}
		}

		///<summary>
		///Gets or sets the direction in which the scale sweeps around the center from the start angle to end angle.
		///</summary>
		public SweepDirection? ScaleSweepDirection
		{
			get
			{
				return GetStringEnum<SweepDirection>("scaleSweepDirection");
			}
			set
			{
				this.SetCamelizedStringEnum("scaleSweepDirection", value);
			}
		}

		///<summary>
		///Gets or sets the number of milliseconds over which changes to the gauge should be animated.
		///</summary>
		public Int32? TransitionDuration
		{
			get
			{
				return GetInt("transitionDuration");
			}
			set
			{
				SetInt("transitionDuration", value);
			}
		}

		///<summary>
		///Gets or sets the brush to use when rendering the fill of the needle.
		///</summary>
		public string NeedleBrush
		{
			get
			{
				return GetJSLiteral("needleBrush");
			}
			set
			{
				SetBrush("needleBrush", value);
			}
		}

		///<summary>
		///Gets or sets the brush to use when rendering the outline of the needle.
		///</summary>
		public string NeedleOutline
		{
			get
			{
				return GetJSLiteral("needleOutline");
			}
			set
			{
				SetBrush("needleOutline", value);
			}
		}

		///<summary>
		///Gets or sets the extent (from -1 to 1) at which to start rendering the needle, measured from the center of the gauge. 
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public Double? NeedleStartExtent
		{
			get
			{
				return GetDouble("needleStartExtent");
			}
			set
			{
				SetDouble("needleStartExtent", value);
			}
		}

		///<summary>
		///Gets or sets the extent (from -1 to 1) at which to end rendering the needle, measured from the center of the gauge.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public Double? NeedleEndExtent
		{
			get
			{
				return GetDouble("needleEndExtent");
			}
			set
			{
				SetDouble("needleEndExtent", value);
			}
		}

		///<summary>
		///Gets or sets the shape to use when rendering the needle from a number of options.
		///</summary>
		public RadialGaugeNeedleShape? NeedleShape
		{
			get
			{
				return GetStringEnum<RadialGaugeNeedleShape>("needleShape");
			}
			set
			{
				this.SetCamelizedStringEnum("needleShape", value);
			}
		}

		///<summary>
		///Gets or sets the width of the needle at its point using a value from (0 to 1). Note: Only some needle shapes respect this property.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public Double? NeedleStartWidthRatio
		{
			get
			{
				return GetDouble("needleStartWidthRatio");
			}
			set
			{
				SetDouble("needleStartWidthRatio", value);
			}
		}

		///<summary>
		///Gets or sets the width of the needle at its point using a value from (0 to 1). Note: Only some needle shapes respect this property.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public Double? NeedleEndWidthRatio
		{
			get
			{
				return GetDouble("needleEndWidthRatio");
			}
			set
			{
				SetDouble("needleEndWidthRatio", value);
			}
		}

		///<summary>
		///Gets or sets the width of the needle at its feature which is closest to the base (e.g. a bulb) with a value from 0 to 1. Note: Only some needle shapes respect this property, namely: NeedleWithBulb, RectangleWithBulb, TrapezoidWithBulb, and TriangleWithBulb.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public Double? NeedleBaseFeatureWidthRatio
		{
			get
			{
				return GetDouble("needleBaseFeatureWidthRatio");
			}
			set
			{
				SetDouble("needleBaseFeatureWidthRatio", value);
			}
		}

		///<summary>
		///Gets or sets the extent of the feature which is closest to the base (e.g. a bulb) with a value from -1 to 1. Note: Only some needle shapes respect this property, namely: NeedleWithBulb, RectangleWithBulb, TrapezoidWithBulb, and TriangleWithBulb.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public Double? NeedleBaseFeatureExtent
		{
			get
			{
				return GetDouble("needleBaseFeatureExtent");
			}
			set
			{
				SetDouble("needleBaseFeatureExtent", value);
			}
		}

		///<summary>
		///Gets or sets the width of the needle at its feature which is closest to the point (e.g. the tapering point of a needle) with a value from 0 to 1. Note: Only some needle shapes respect this property.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public Double? NeedlePointFeatureWidthRatio
		{
			get
			{
				return GetDouble("needlePointFeatureWidthRatio");
			}
			set
			{
				SetDouble("needlePointFeatureWidthRatio", value);
			}
		}

		///<summary>
		///Gets or sets the extent of the feature which is closest to the point (e.g. the tapering point of a needle) with a value from -1 to 1. Note: Only some needle shapes respect this property.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public Double? NeedlePointFeatureExtent
		{
			get
			{
				return GetDouble("needlePointFeatureExtent");
			}
			set
			{
				SetDouble("needlePointFeatureExtent", value);
			}
		}

		///<summary>
		///Gets or sets the width of the cap of the needle with a value from 0 to 1. Note: Will only take effect if you have a cap set on the needle.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public Double? NeedlePivotWidthRatio
		{
			get
			{
				return GetDouble("needlePivotWidthRatio");
			}
			set
			{
				SetDouble("needlePivotWidthRatio", value);
			}
		}

		///<summary>
		///Gets or sets the width of the inner cutout section of the needle cap with a value from 0 to 1. Note: Will only take effect if you have a cap set on the needle that has a cutout section.
		///</summary>
		public Double? NeedlePivotInnerWidthRatio
		{
			get
			{
				return GetDouble("needlePivotInnerWidthRatio");
			}
			set
			{
				SetDouble("needlePivotInnerWidthRatio", value);
			}
		}

		///<summary>
		///Gets or sets the shape to use for the needle cap.
		///</summary>
		public RadialGaugePivotShape? NeedlePivotShape
		{
			get
			{
				return GetStringEnum<RadialGaugePivotShape>("needlePivotShape");
			}
			set
			{
				this.SetCamelizedStringEnum("needlePivotShape", value);
			}
		}

		///<summary>
		///Gets or sets the position at which to start rendering the scale, measured from the center of the gauge as a value from 0 to 1.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public Double? ScaleStartExtent
		{
			get
			{
				return GetDouble("scaleStartExtent");
			}
			set
			{
				SetDouble("scaleStartExtent", value);
			}
		}

		///<summary>
		///Gets or sets the brush to use for filling the needle cap. Note: this only applies to certain cap shapes.
		///</summary>
		public string NeedlePivotBrush
		{
			get
			{
				return GetJSLiteral("needlePivotBrush");
			}
			set
			{
				SetBrush("needlePivotBrush", value);
			}
		}

		///<summary>
		///Gets or sets the brush to use for the outlines of the needle cap.
		///</summary>
		public string NeedlePivotOutline
		{
			get
			{
				return GetJSLiteral("needlePivotOutline");
			}
			set
			{
				SetBrush("needlePivotOutline", value);
			}
		}

		///<summary>
		///Gets or sets the stroke thickness of the needle outline.
		///</summary>
		public Double? NeedleStrokeThickness
		{
			get
			{
				return GetDouble("needleStrokeThickness");
			}
			set
			{
				SetDouble("needleStrokeThickness", value);
			}
		}

		///<summary>
		///Gets or sets the stroke thickness to use for the outline of the needle cap.
		///</summary>
		public Double? NeedlePivotStrokeThickness
		{
			get
			{
				return GetDouble("needlePivotStrokeThickness");
			}
			set
			{
				SetDouble("needlePivotStrokeThickness", value);
			}
		}

		///<summary>
		///Gets or sets the position at which to stop rendering the scale as a value from 0 to 1 measured from the center of the gauge.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public Double? ScaleEndExtent
		{
			get
			{
				return GetDouble("scaleEndExtent");
			}
			set
			{
				SetDouble("scaleEndExtent", value);
			}
		}

		///<summary>
		///Gets or sets the position at which to put the labels as a value from 0 to 1, measured form the center of the gauge.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public Double? LabelExtent
		{
			get
			{
				return GetDouble("labelExtent");
			}
			set
			{
				SetDouble("labelExtent", value);
			}
		}

		///<summary>
		///Gets or sets the interval to use for rendering labels. This defaults to be the same interval as the tickmarks on the scale.
		///</summary>
		public Double? LabelInterval
		{
			get
			{
				return GetDouble("labelInterval");
			}
			set
			{
				SetDouble("labelInterval", value);
			}
		}

		///<summary>
		///Gets or sets the position at which to start rendering the major tickmarks as a value from 0 to 1, measured from the center of the gauge.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public Double? TickStartExtent
		{
			get
			{
				return GetDouble("tickStartExtent");
			}
			set
			{
				SetDouble("tickStartExtent", value);
			}
		}

		///<summary>
		///Gets or sets the position at which to stop rendering the major tickmarks as a value from 0 to 1, measured from the center of the gauge.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public Double? TickEndExtent
		{
			get
			{
				return GetDouble("tickEndExtent");
			}
			set
			{
				SetDouble("tickEndExtent", value);
			}
		}

		///<summary>
		///Gets or sets the stroke thickness to use when rendering ticks.
		///</summary>
		public Double? TickStrokeThickness
		{
			get
			{
				return GetDouble("tickStrokeThickness");
			}
			set
			{
				SetDouble("tickStrokeThickness", value);
			}
		}

		///<summary>
		///Gets or sets the brush to use for the major tickmarks.
		///</summary>
		public string TickBrush
		{
			get
			{
				return GetJSLiteral("tickBrush");
			}
			set
			{
				SetBrush("tickBrush", value);
			}
		}

		///<summary>
		///Gets or sets the brush to use for the label font.
		///</summary>
		public string FontBrush
		{
			get
			{
				return GetJSLiteral("fontBrush");
			}
			set
			{
				SetBrush("fontBrush", value);
			}
		}

		///<summary>
		///Gets or sets the position at which to start rendering the minor tickmarks as a value from 0 to 1, measured from the center of the gauge.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public Double? MinorTickStartExtent
		{
			get
			{
				return GetDouble("minorTickStartExtent");
			}
			set
			{
				SetDouble("minorTickStartExtent", value);
			}
		}

		///<summary>
		///Gets or sets the position at which to stop rendering the minor tickmarks as a value from 0 to 1, measured from the center of the gauge.
		///Values further from zero than 1 can be used to make this extend further than the normal radius of the gauge.
		///</summary>
		public Double? MinorTickEndExtent
		{
			get
			{
				return GetDouble("minorTickEndExtent");
			}
			set
			{
				SetDouble("minorTickEndExtent", value);
			}
		}

		///<summary>
		///Gets or sets the stroke thickness to use when rendering minor ticks.
		///</summary>
		public Double? MinorTickStrokeThickness
		{
			get
			{
				return GetDouble("minorTickStrokeThickness");
			}
			set
			{
				SetDouble("minorTickStrokeThickness", value);
			}
		}

		///<summary>
		///Gets or sets the brush to use for the minor tickmarks.
		///</summary>
		public string MinorTickBrush
		{
			get
			{
				return GetJSLiteral("minorTickBrush");
			}
			set
			{
				SetBrush("minorTickBrush", value);
			}
		}

		///<summary>
		///Gets or sets the number of minor tickmarks to place between major tickmarks.
		///</summary>
		public Double? MinorTickCount
		{
			get
			{
				return GetDouble("minorTickCount");
			}
			set
			{
				SetDouble("minorTickCount", value);
			}
		}

		///<summary>
		///Gets or sets the brush to use to fill the background of the scale.
		///</summary>
		public string ScaleBrush
		{
			get
			{
				return GetJSLiteral("scaleBrush");
			}
			set
			{
				SetBrush("scaleBrush", value);
			}
		}

		///<summary>
		///Gets or sets the brush to use to fill the backing of the gauge.
		///</summary>
		public string BackingBrush
		{
			get
			{
				return GetJSLiteral("backingBrush");
			}
			set
			{
				SetBrush("backingBrush", value);
			}
		}

		///<summary>
		///Gets or sets the brush to use for the outline of the backing.
		///</summary>
		public string BackingOutline
		{
			get
			{
				return GetJSLiteral("backingOutline");
			}
			set
			{
				SetBrush("backingOutline", value);
			}
		}

		///<summary>
		///Gets or sets the stroke thickness of the backing outline.
		///</summary>
		public Double? BackingStrokeThickness
		{
			get
			{
				return GetDouble("backingStrokeThickness");
			}
			set
			{
				SetDouble("backingStrokeThickness", value);
			}
		}

		///<summary>
		///Gets or sets the outer extent of the gauge backing.
		///</summary>
		public Double? BackingOuterExtent
		{
			get
			{
				return GetDouble("backingOuterExtent");
			}
			set
			{
				SetDouble("backingOuterExtent", value);
			}
		}

		///<summary>
		///Gets or sets the over sweep angle to apply to the backing if it is displaying fitted (in degrees). Must be greater or equal to 0.
		///</summary>
		public Double? BackingOversweep
		{
			get
			{
				return GetDouble("backingOversweep");
			}
			set
			{
				SetDouble("backingOversweep", value);
			}
		}

		///<summary>
		///Gets or sets the extra degrees of sweep to apply to the scale background. Must be greater or equal to 0.
		///</summary>
		public Double? ScaleOversweep
		{
			get
			{
				return GetDouble("scaleOversweep");
			}
			set
			{
				SetDouble("scaleOversweep", value);
			}
		}

		///<summary>
		///Gets or sets the oversweep shape to use for the excess fill area for the scale.
		///</summary>
		public RadialGaugeScaleOversweepShape? ScaleOversweepShape
		{
			get
			{
				return GetStringEnum<RadialGaugeScaleOversweepShape>("scaleOversweepShape");
			}
			set
			{
				this.SetCamelizedStringEnum("scaleOversweepShape", value);
			}
		}

		///<summary>
		///Gets or sets the corner rounding radius to use for the fitted scale backings.
		///</summary>
		public Double? BackingCornerRadius
		{
			get
			{
				return GetDouble("backingCornerRadius");
			}
			set
			{
				SetDouble("backingCornerRadius", value);
			}
		}

		///<summary>
		///Gets or sets the inner extent of the gauge backing.
		///</summary>
		public Double? BackingInnerExtent
		{
			get
			{
				return GetDouble("backingInnerExtent");
			}
			set
			{
				SetDouble("backingInnerExtent", value);
			}
		}

		///<summary>
		///Gets or sets the type of shape to use for the backing of the gauge.
		///</summary>
		public RadialGaugeBackingShape? BackingShape
		{
			get
			{
				return GetStringEnum<RadialGaugeBackingShape>("backingShape");
			}
			set
			{
				this.SetCamelizedStringEnum("backingShape", value);
			}
		}

		///<summary>
		///Gets or sets the multiplying factor to apply to the normal radius of the gauge. 
		///The radius of the gauge is defined by the minimum of the width and height of the control divided by 2.0. 
		///This introduces a multiplicative factor to that value.
		///</summary>
		public Double? RadiusMultiplier
		{
			get
			{
				return GetDouble("radiusMultiplier");
			}
			set
			{
				SetDouble("radiusMultiplier", value);
			}
		}

		///<summary>
		///Gets or sets the strategy to use for omitting labels if the first and last label have the same value.
		///</summary>
		public RadialGaugeDuplicateLabelOmissionStrategy? DuplicateLabelOmissionStrategy
		{
			get
			{
				return GetStringEnum<RadialGaugeDuplicateLabelOmissionStrategy>("duplicateLabelOmissionStrategy");
			}
			set
			{
				this.SetCamelizedStringEnum("duplicateLabelOmissionStrategy", value);
			}
		}

		///<summary>
		///Gets or sets whether needle dragging is enabled or not.
		///</summary>
		public bool? IsNeedleDraggingEnabled
		{
			get
			{
				return GetBool("isNeedleDraggingEnabled");
			}
			set
			{
				SetBool("isNeedleDraggingEnabled", value);
			}
		}

		///<summary>
		///Gets or sets whether the needle is constrained within the minimum and maximum value range during dragging.
		///</summary>
		public bool? IsNeedleDraggingConstrained
		{
			get
			{
				return GetBool("isNeedleDraggingConstrained");
			}
			set
			{
				SetBool("isNeedleDraggingConstrained", value);
			}
		}

		///<summary>
		///Gets or sets the font.
		///</summary>
		public string Font
		{
			get
			{
				return GetString("font");
			}
			set
			{
				SetString("font", value);
			}
		}

		///<summary>
		///Gets the transition progress of the animation when the control is animating.
		///</summary>
		public Double? TransitionProgress
		{
			get
			{
				return GetDouble("transitionProgress");
			}
			set
			{
				SetDouble("transitionProgress", value);
			}
		}

		///<summary>
		///Gets or sets the scaling value used to affect the pixel density of the control.
		///</summary>
		///<remarks>
		///A higher scaling ratio will produce crisper visuals at the expense of memory.  Lower values will cause the control
		///to appear blurry.
		///</remarks>
		public Double? PixelScalingRatio
		{
			get
			{
				return GetDouble("pixelScalingRatio");
			}
			set
			{
				SetDouble("pixelScalingRatio", value);
			}
		}

#endregion
	}
}
