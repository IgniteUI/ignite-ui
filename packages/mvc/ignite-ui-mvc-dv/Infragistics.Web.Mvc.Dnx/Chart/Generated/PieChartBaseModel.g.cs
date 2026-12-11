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
	///class describing pie chart base object.
	///</summary>
	public abstract partial class PieChartBaseModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the amount of space between the center and the start of the arc. This property should be set between 0 and 1.
		///</summary>
		///<remarks>
		///If InnerExtent is set to a value greater than 1, it will be interpreted as a percentage, effectively divided by 100.
		///</remarks>
		public Double? InnerExtent
		{
			get
			{
				return GetDouble("innerExtent");
			}
			set
			{
				SetDouble("innerExtent", value);
			}
		}

		///<summary>
		///Gets or Sets the property name that contains the values.
		///<para>This is a dependency property.</para>
		///</summary>
		public string ValueMemberPath
		{
			get
			{
				return GetString("valueMemberPath");
			}
			set
			{
				SetString("valueMemberPath", value);
			}
		}

		///<summary>
		///Gets or sets the property name that contains the labels.
		///<para>This is a dependency property.</para>
		///</summary>
		public string LabelMemberPath
		{
			get
			{
				return GetString("labelMemberPath");
			}
			set
			{
				SetString("labelMemberPath", value);
			}
		}

		///<summary>
		///Gets or sets the property name that contains the legend labels.
		///<para>This is a dependency property.</para>
		///</summary>
		public string LegendLabelMemberPath
		{
			get
			{
				return GetString("legendLabelMemberPath");
			}
			set
			{
				SetString("legendLabelMemberPath", value);
			}
		}

		///<summary>
		///Gets or sets the position of chart labels.
		///<para>This is a dependency property.</para>
		///</summary>
		public LabelsPosition? LabelsPosition
		{
			get
			{
				return GetStringEnum<LabelsPosition>("labelsPosition");
			}
			set
			{
				this.SetCamelizedStringEnum("labelsPosition", value);
			}
		}

		///<summary>
		///Gets or sets the color for labels rendered outside of the pie chart.
		///<para>This is a dependency property.</para>
		///</summary>
		public string LabelOuterColor
		{
			get
			{
				return GetJSLiteral("labelOuterColor");
			}
			set
			{
				SetBrush("labelOuterColor", value);
			}
		}

		///<summary>
		///Gets or sets the color for labels rendered inside of the pie chart.
		///<para>This is a dependency property.</para>
		///</summary>
		public string LabelInnerColor
		{
			get
			{
				return GetJSLiteral("labelInnerColor");
			}
			set
			{
				SetBrush("labelInnerColor", value);
			}
		}

		///<summary>
		///Gets or sets whether the leader lines are visible.
		///<para>This is a dependency property.</para>
		///</summary>
		public Visibility? LeaderLineVisibility
		{
			get
			{
				return GetStringEnum<Visibility>("leaderLineVisibility");
			}
			set
			{
				this.SetCamelizedStringEnum("leaderLineVisibility", value);
			}
		}

		///<summary>
		///Gets or sets what type of leader lines will be used for the outside end labels.
		///<para>This is a dependency property.</para>
		///</summary>
		public LeaderLineType? LeaderLineType
		{
			get
			{
				return GetStringEnum<LeaderLineType>("leaderLineType");
			}
			set
			{
				this.SetCamelizedStringEnum("leaderLineType", value);
			}
		}

		///<summary>
		///Gets or sets the margin between a label and the end of its leader line. The default is 6 pixels.
		///<para>This is a dependency property.</para>
		///</summary>
		public Double? LeaderLineMargin
		{
			get
			{
				return GetDouble("leaderLineMargin");
			}
			set
			{
				SetDouble("leaderLineMargin", value);
			}
		}

		///<summary>
		///Gets or sets the threshold value that determines if slices are grouped into the Others slice.
		///<para>This is a dependency property.</para>
		///</summary>
		public Double? OthersCategoryThreshold
		{
			get
			{
				return GetDouble("othersCategoryThreshold");
			}
			set
			{
				SetDouble("othersCategoryThreshold", value);
			}
		}

		///<summary>
		///Gets or sets whether to use numeric or percent-based threshold value.
		///<para>This is a dependency property.</para>
		///</summary>
		public OthersCategoryType? OthersCategoryType
		{
			get
			{
				return GetStringEnum<OthersCategoryType>("othersCategoryType");
			}
			set
			{
				this.SetCamelizedStringEnum("othersCategoryType", value);
			}
		}

		///<summary>
		///Gets or sets the label of the Others slice.
		///<para>This is a dependency property.</para>
		///</summary>
		public string OthersCategoryText
		{
			get
			{
				return GetString("othersCategoryText");
			}
			set
			{
				SetString("othersCategoryText", value);
			}
		}

		///<summary>
		///Determines how much the exploded slice is offset from the center. Value between 0 and 1.
		///<para>This is a dependency property.</para>
		///</summary>
		public Double? ExplodedRadius
		{
			get
			{
				return GetDouble("explodedRadius");
			}
			set
			{
				SetDouble("explodedRadius", value);
			}
		}

		///<summary>
		///Gets or sets the scaling factor of the chart's radius. Value between 0 and 1.
		///<para>This is a dependency property.</para>
		///</summary>
		public Double? RadiusFactor
		{
			get
			{
				return GetDouble("radiusFactor");
			}
			set
			{
				SetDouble("radiusFactor", value);
			}
		}

		///<summary>
		///Gets or sets whether the slices can be selected.
		///<para>This is a dependency property.</para>
		///</summary>
		public bool? AllowSliceSelection
		{
			get
			{
				return GetBool("allowSliceSelection");
			}
			set
			{
				SetBool("allowSliceSelection", value);
			}
		}

		///<summary>
		///Gets or sets whether the slices can be exploded.
		///<para>This is a dependency property.</para>
		///</summary>
		public bool? AllowSliceExplosion
		{
			get
			{
				return GetBool("allowSliceExplosion");
			}
			set
			{
				SetBool("allowSliceExplosion", value);
			}
		}

		///<summary>
		///Gets or sets the pixel amount by which the labels are offset from the edge of the slices.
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
		///Gets or sets the starting angle of the chart.
		///<para>This is a dependency property.</para>
		///</summary>
		///<remarks>
		///The default zero value is equivalent to 3 o'clock.
		///</remarks>
		public Double? StartAngle
		{
			get
			{
				return GetDouble("startAngle");
			}
			set
			{
				SetDouble("startAngle", value);
			}
		}

		///<summary>
		///Gets or sets the rotational direction of the chart.
		///<para>This is a dependency property.</para>
		///</summary>
		public SweepDirection? SweepDirection
		{
			get
			{
				return GetStringEnum<SweepDirection>("sweepDirection");
			}
			set
			{
				this.SetCamelizedStringEnum("sweepDirection", value);
			}
		}

		///<summary>
		///Gets or sets whether all surface interactions with the plot area should be disabled.
		///</summary>
		public bool? IsSurfaceInteractionDisabled
		{
			get
			{
				return GetBool("isSurfaceInteractionDisabled");
			}
			set
			{
				SetBool("isSurfaceInteractionDisabled", value);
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

		///<summary>
		///Gets or sets which mode to use for selecting slices.
		///</summary>
		public SliceSelectionMode? SelectionMode
		{
			get
			{
				return GetStringEnum<SliceSelectionMode>("selectionMode");
			}
			set
			{
				this.SetCamelizedStringEnum("selectionMode", value);
			}
		}

		///<summary>
		///Manually overrides the style to use for the labels.
		///</summary>
		public string TextStyle
		{
			get
			{
				return GetString("textStyle");
			}
			set
			{
				SetString("textStyle", value);
			}
		}

#endregion
	}
}
