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
	///class describing funnel chart object.
	///</summary>
	public partial class FunnelChartModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the value member path for the funnel chart.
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
		///Gets or sets the percentage (from near 0 to 1) of space the bottom edge of the funnel should take.
		///</summary>
		public Double? BottomEdgeWidth
		{
			get
			{
				return GetDouble("bottomEdgeWidth");
			}
			set
			{
				SetDouble("bottomEdgeWidth", value);
			}
		}

		///<summary>
		///Gets or sets the InnerLabel mapping property for the current series object.
		///</summary>
		public string InnerLabelMemberPath
		{
			get
			{
				return GetString("innerLabelMemberPath");
			}
			set
			{
				SetString("innerLabelMemberPath", value);
			}
		}

		///<summary>
		///Gets or sets the OuterLabel mapping property for the current series object.
		///</summary>
		public string OuterLabelMemberPath
		{
			get
			{
				return GetString("outerLabelMemberPath");
			}
			set
			{
				SetString("outerLabelMemberPath", value);
			}
		}

		///<summary>
		///Gets or sets whether the inner labels are visible.
		///</summary>
		public Visibility? InnerLabelVisibility
		{
			get
			{
				return GetStringEnum<Visibility>("innerLabelVisibility");
			}
			set
			{
				this.SetCamelizedStringEnum("innerLabelVisibility", value);
			}
		}

		///<summary>
		///Gets or sets whether the outer labels are visible.
		///</summary>
		public Visibility? OuterLabelVisibility
		{
			get
			{
				return GetStringEnum<Visibility>("outerLabelVisibility");
			}
			set
			{
				this.SetCamelizedStringEnum("outerLabelVisibility", value);
			}
		}

		///<summary>
		///Gets or sets which side of the chart the outer labels should appear.
		///</summary>
		public OuterLabelAlignment? OuterLabelAlignment
		{
			get
			{
				return GetStringEnum<OuterLabelAlignment>("outerLabelAlignment");
			}
			set
			{
				this.SetCamelizedStringEnum("outerLabelAlignment", value);
			}
		}

		///<summary>
		///Gets or sets how the heights of the funnel slices should be configured.
		///</summary>
		public FunnelSliceDisplay? FunnelSliceDisplay
		{
			get
			{
				return GetStringEnum<FunnelSliceDisplay>("funnelSliceDisplay");
			}
			set
			{
				this.SetCamelizedStringEnum("funnelSliceDisplay", value);
			}
		}

		///<summary>
		///Gets or sets how long the animations should take to run.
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
		///Gets or sets if the funnel should be rendered inverted.
		///</summary>
		public bool? IsInverted
		{
			get
			{
				return GetBool("isInverted");
			}
			set
			{
				SetBool("isInverted", value);
			}
		}

		///<summary>
		///Gets or sets whether to use a Bezier curve to define the funnel.
		///</summary>
		public bool? UseBezierCurve
		{
			get
			{
				return GetBool("useBezierCurve");
			}
			set
			{
				SetBool("useBezierCurve", value);
			}
		}

		///<summary>
		///Gets or sets whether to allow slices to be selected.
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
		///Gets or sets whether to use the unselected style on unselected slices.
		///</summary>
		public bool? UseUnselectedStyle
		{
			get
			{
				return GetBool("useUnselectedStyle");
			}
			set
			{
				SetBool("useUnselectedStyle", value);
			}
		}

		///<summary>
		///Gets or sets whether to use the outer labels to identify the legend items.
		///</summary>
		public bool? UseOuterLabelsForLegend
		{
			get
			{
				return GetBool("useOuterLabelsForLegend");
			}
			set
			{
				SetBool("useOuterLabelsForLegend", value);
			}
		}

		///<summary>
		///Gets or sets the text style for inner labels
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

		///<summary>
		///Gets or sets the text style for outer labels
		///</summary>
		public string OuterLabelTextStyle
		{
			get
			{
				return GetString("outerLabelTextStyle");
			}
			set
			{
				SetString("outerLabelTextStyle", value);
			}
		}

		///<summary>
		///Gets or sets the thickness of outline around slices.
		///</summary>
		public Double? OutlineThickness
		{
			get
			{
				return GetDouble("outlineThickness");
			}
			set
			{
				SetDouble("outlineThickness", value);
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
		///Gets or sets the brush used for the outer labels.
		///</summary>
		public string OuterLabelTextColor
		{
			get
			{
				return GetJSLiteral("outerLabelTextColor");
			}
			set
			{
				SetBrush("outerLabelTextColor", value);
			}
		}

		///<summary>
		///Gets or sets the brush used for the inner labels.
		///</summary>
		public string TextColor
		{
			get
			{
				return GetJSLiteral("textColor");
			}
			set
			{
				SetBrush("textColor", value);
			}
		}

#endregion
	}
}
