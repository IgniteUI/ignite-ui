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
	///class describing bullet graph object.
	///</summary>
	public partial class BulletGraphModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the orientation of the scale.
		///</summary>
		public LinearScaleOrientation? Orientation
		{
			get
			{
				return GetStringEnum<LinearScaleOrientation>("orientation");
			}
			set
			{
				this.SetCamelizedStringEnum("orientation", value);
			}
		}

		///<summary>
		///Gets or sets the background brush for the scale.
		///</summary>
		public string ScaleBackgroundBrush
		{
			get
			{
				return GetJSLiteral("scaleBackgroundBrush");
			}
			set
			{
				SetBrush("scaleBackgroundBrush", value);
			}
		}

		///<summary>
		///Gets or sets the background outline for the scale.
		///</summary>
		public string ScaleBackgroundOutline
		{
			get
			{
				return GetJSLiteral("scaleBackgroundOutline");
			}
			set
			{
				SetBrush("scaleBackgroundOutline", value);
			}
		}

		///<summary>
		///Gets or sets the background outline thickness for the scale.
		///</summary>
		public Double? ScaleBackgroundThickness
		{
			get
			{
				return GetDouble("scaleBackgroundThickness");
			}
			set
			{
				SetDouble("scaleBackgroundThickness", value);
			}
		}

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
		///Gets or sets the value indicated by the target value bar.
		///</summary>
		public Double? TargetValue
		{
			get
			{
				return GetDouble("targetValue");
			}
			set
			{
				SetDouble("targetValue", value);
			}
		}

		///<summary>
		///Gets or sets the name used for the target value. The name is displayed in the default target value tooltip.
		///</summary>
		public string TargetValueName
		{
			get
			{
				return GetString("targetValueName");
			}
			set
			{
				SetString("targetValueName", value);
			}
		}

		///<summary>
		///Gets or sets the value at which the bar ends.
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
		///Gets or sets the name used for actual value.
		///</summary>
		public string ValueName
		{
			get
			{
				return GetString("valueName");
			}
			set
			{
				SetString("valueName", value);
			}
		}

		///<summary>
		///Gets or sets the position at which to start rendering the ranges, measured from the front/bottom of the control as a value from 0 to 1.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the bullet graph.
		///</summary>
		public Double? RangeInnerExtent
		{
			get
			{
				return GetDouble("rangeInnerExtent");
			}
			set
			{
				SetDouble("rangeInnerExtent", value);
			}
		}

		///<summary>
		///Gets or sets the position at which to stop rendering the range as a value from 0 to 1 measured from the front/bottom of the bullet graph.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the bullet graph.
		///</summary>
		public Double? RangeOuterExtent
		{
			get
			{
				return GetDouble("rangeOuterExtent");
			}
			set
			{
				SetDouble("rangeOuterExtent", value);
			}
		}

		///<summary>
		///Gets or sets the position at which to start rendering the actual value geometries, measured from the front/bottom of the bullet graph as a value from 0 to 1.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the bullet graph.
		///</summary>
		public Double? ValueInnerExtent
		{
			get
			{
				return GetDouble("valueInnerExtent");
			}
			set
			{
				SetDouble("valueInnerExtent", value);
			}
		}

		///<summary>
		///Gets or sets the position at which to stop rendering the actual value geometries as a value from 0 to 1 measured from the front/bottom of the bullet graph.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the bullet graph.
		///</summary>
		public Double? ValueOuterExtent
		{
			get
			{
				return GetDouble("valueOuterExtent");
			}
			set
			{
				SetDouble("valueOuterExtent", value);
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
		///A value to start adding tickmarks, added to the scale's MinimumValue.
		///</summary>
		public Double? TicksPostInitial
		{
			get
			{
				return GetDouble("ticksPostInitial");
			}
			set
			{
				SetDouble("ticksPostInitial", value);
			}
		}

		///<summary>
		///A value to stop adding tickmarks, subtracted from the scale's MaximumValue.
		///</summary>
		public Double? TicksPreTerminal
		{
			get
			{
				return GetDouble("ticksPreTerminal");
			}
			set
			{
				SetDouble("ticksPreTerminal", value);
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
		///Gets or sets the position at which to put the labels as a value from 0 to 1, measured from the bottom of the scale.
		///Values further from zero than 1 can be used to hide the labels of the bullet graph.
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
		///A value to start adding labels, added to the scale's MinimumValue.
		///</summary>
		public Double? LabelsPostInitial
		{
			get
			{
				return GetDouble("labelsPostInitial");
			}
			set
			{
				SetDouble("labelsPostInitial", value);
			}
		}

		///<summary>
		///A value to stop adding labels, subtracted from the scale's MaximumValue.
		///</summary>
		public Double? LabelsPreTerminal
		{
			get
			{
				return GetDouble("labelsPreTerminal");
			}
			set
			{
				SetDouble("labelsPreTerminal", value);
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
		///Gets or sets the position at which to start rendering the major tickmarks as a value from 0 to 1, measured from the front/bottom of the bullet graph.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the bullet graph.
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
		///Gets or sets the position at which to stop rendering the major tickmarks as a value from 0 to 1, measured from the front/bottom of the bullet graph.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the bullet graph.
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
		///Gets or sets the brush to use for the actual value element.
		///</summary>
		public string ValueBrush
		{
			get
			{
				return GetJSLiteral("valueBrush");
			}
			set
			{
				SetBrush("valueBrush", value);
			}
		}

		///<summary>
		///Gets or sets the brush to use for the outline of actual value element.
		///</summary>
		public string ValueOutline
		{
			get
			{
				return GetJSLiteral("valueOutline");
			}
			set
			{
				SetBrush("valueOutline", value);
			}
		}

		///<summary>
		///Gets or sets the stroke thickness to use when rendering single actual value element.
		///</summary>
		public Double? ValueStrokeThickness
		{
			get
			{
				return GetDouble("valueStrokeThickness");
			}
			set
			{
				SetDouble("valueStrokeThickness", value);
			}
		}

		///<summary>
		///Gets or sets the position at which to start rendering the minor tickmarks as a value from 0 to 1, measured from the front/bottom of the bullet graph.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the bullet graph.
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
		///Gets or sets the position at which to stop rendering the minor tickmarks as a value from 0 to 1, measured from the front/bottom of the bullet graph.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the bullet graph.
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
		///Gets or sets a value indicating whether the scale is inverted.
		///When the scale is inverted the direction in which the scale values increase is right to left.
		///</summary>
		public bool? IsScaleInverted
		{
			get
			{
				return GetBool("isScaleInverted");
			}
			set
			{
				SetBool("isScaleInverted", value);
			}
		}

		///<summary>
		///Gets or sets the brush to use to fill the backing of the bullet graph.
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
		///Gets or sets the inner extent of the bullet graph backing.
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
		///Gets or sets the outer extent of the bullet graph backing.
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
		///Gets or sets the position at which to start rendering the scale, measured from the front/bottom of the bullet graph as a value from 0 to 1.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the bullet graph.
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
		///Gets or sets the position at which to stop rendering the scale as a value from 0 to 1, measured from the front/bottom of the bullet graph.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the bullet graph.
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
		///Gets or sets the brush to use when rendering the fill of the comparative marker.
		///</summary>
		public string TargetValueBrush
		{
			get
			{
				return GetJSLiteral("targetValueBrush");
			}
			set
			{
				SetBrush("targetValueBrush", value);
			}
		}

		///<summary>
		///Get or sets the breadth of the target value element.
		///</summary>
		public Double? TargetValueBreadth
		{
			get
			{
				return GetDouble("targetValueBreadth");
			}
			set
			{
				SetDouble("targetValueBreadth", value);
			}
		}

		///<summary>
		///Gets or sets the position at which to start rendering the target value, measured from the front/bottom of the control as a value from 0 to 1.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the bullet graph.
		///</summary>
		public Double? TargetValueInnerExtent
		{
			get
			{
				return GetDouble("targetValueInnerExtent");
			}
			set
			{
				SetDouble("targetValueInnerExtent", value);
			}
		}

		///<summary>
		///Gets or sets the position at which to start rendering the target value, measured from the front/bottom of the control as a value from 0 to 1.
		///Values further from zero than 1 can be used to make this extend further than the normal size of the bullet graph.
		///</summary>
		public Double? TargetValueOuterExtent
		{
			get
			{
				return GetDouble("targetValueOuterExtent");
			}
			set
			{
				SetDouble("targetValueOuterExtent", value);
			}
		}

		///<summary>
		///Gets or sets the brush to use when rendering the outline of the target value.
		///</summary>
		public string TargetValueOutline
		{
			get
			{
				return GetJSLiteral("targetValueOutline");
			}
			set
			{
				SetBrush("targetValueOutline", value);
			}
		}

		///<summary>
		///Gets or sets the stroke thickness of the outline of the target value bar.
		///</summary>
		public Double? TargetValueStrokeThickness
		{
			get
			{
				return GetDouble("targetValueStrokeThickness");
			}
			set
			{
				SetDouble("targetValueStrokeThickness", value);
			}
		}

		///<summary>
		///Gets or sets the number of milliseconds over which changes to the bullet graph should be animated.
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
		///Gets or sets the time in milliseconds that tooltip appearance is delayed with.
		///</summary>
		public Int32? ShowToolTipTimeout
		{
			get
			{
				return GetInt("showToolTipTimeout");
			}
			set
			{
				SetInt("showToolTipTimeout", value);
			}
		}

		///<summary>
		///Gets or sets a value indicating whether tooltips are enabled.
		///</summary>
		public bool? ShowToolTip
		{
			get
			{
				return GetBool("showToolTip");
			}
			set
			{
				SetBool("showToolTip", value);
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
