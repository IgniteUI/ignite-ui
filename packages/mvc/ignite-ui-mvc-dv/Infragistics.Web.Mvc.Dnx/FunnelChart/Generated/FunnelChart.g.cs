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
	///wrapper around FunnelChartModel class
	///</summary>
	public partial class FunnelChart<T>
		where T : class
	{
		///<summary>
		///Sets the value member path for the funnel chart.
		///</summary>
		public FunnelChart<T> ValueMemberPath(string valueMemberPath)
		{
			this.Model.ValueMemberPath = valueMemberPath;
			return (FunnelChart<T>)this;
		}
		///<summary>
		///Sets the percentage (from near 0 to 1) of space the bottom edge of the funnel should take.
		///</summary>
		public FunnelChart<T> BottomEdgeWidth(Double bottomEdgeWidth)
		{
			this.Model.BottomEdgeWidth = bottomEdgeWidth;
			return (FunnelChart<T>)this;
		}
		///<summary>
		///Sets the InnerLabel mapping property for the current series object.
		///</summary>
		public FunnelChart<T> InnerLabelMemberPath(string innerLabelMemberPath)
		{
			this.Model.InnerLabelMemberPath = innerLabelMemberPath;
			return (FunnelChart<T>)this;
		}
		///<summary>
		///Sets the OuterLabel mapping property for the current series object.
		///</summary>
		public FunnelChart<T> OuterLabelMemberPath(string outerLabelMemberPath)
		{
			this.Model.OuterLabelMemberPath = outerLabelMemberPath;
			return (FunnelChart<T>)this;
		}
		///<summary>
		///Sets whether the inner labels are visible.
		///</summary>
		public FunnelChart<T> InnerLabelVisibility(Visibility innerLabelVisibility)
		{
			this.Model.InnerLabelVisibility = innerLabelVisibility;
			return (FunnelChart<T>)this;
		}
		///<summary>
		///Sets whether the outer labels are visible.
		///</summary>
		public FunnelChart<T> OuterLabelVisibility(Visibility outerLabelVisibility)
		{
			this.Model.OuterLabelVisibility = outerLabelVisibility;
			return (FunnelChart<T>)this;
		}
		///<summary>
		///Sets which side of the chart the outer labels should appear.
		///</summary>
		public FunnelChart<T> OuterLabelAlignment(OuterLabelAlignment outerLabelAlignment)
		{
			this.Model.OuterLabelAlignment = outerLabelAlignment;
			return (FunnelChart<T>)this;
		}
		///<summary>
		///Sets how the heights of the funnel slices should be configured.
		///</summary>
		public FunnelChart<T> FunnelSliceDisplay(FunnelSliceDisplay funnelSliceDisplay)
		{
			this.Model.FunnelSliceDisplay = funnelSliceDisplay;
			return (FunnelChart<T>)this;
		}
		///<summary>
		///Sets how long the animations should take to run.
		///</summary>
		public FunnelChart<T> TransitionDuration(Int32 transitionDuration)
		{
			this.Model.TransitionDuration = transitionDuration;
			return (FunnelChart<T>)this;
		}
		///<summary>
		///Sets if the funnel should be rendered inverted.
		///</summary>
		public FunnelChart<T> IsInverted(bool isInverted)
		{
			this.Model.IsInverted = isInverted;
			return (FunnelChart<T>)this;
		}
		///<summary>
		///Sets whether to use a Bezier curve to define the funnel.
		///</summary>
		public FunnelChart<T> UseBezierCurve(bool useBezierCurve)
		{
			this.Model.UseBezierCurve = useBezierCurve;
			return (FunnelChart<T>)this;
		}
		///<summary>
		///Sets whether to allow slices to be selected.
		///</summary>
		public FunnelChart<T> AllowSliceSelection(bool allowSliceSelection)
		{
			this.Model.AllowSliceSelection = allowSliceSelection;
			return (FunnelChart<T>)this;
		}
		///<summary>
		///Sets whether to use the unselected style on unselected slices.
		///</summary>
		public FunnelChart<T> UseUnselectedStyle(bool useUnselectedStyle)
		{
			this.Model.UseUnselectedStyle = useUnselectedStyle;
			return (FunnelChart<T>)this;
		}
		///<summary>
		///Sets whether to use the outer labels to identify the legend items.
		///</summary>
		public FunnelChart<T> UseOuterLabelsForLegend(bool useOuterLabelsForLegend)
		{
			this.Model.UseOuterLabelsForLegend = useOuterLabelsForLegend;
			return (FunnelChart<T>)this;
		}
		///<summary>
		///Sets the text style for inner labels
		///</summary>
		public FunnelChart<T> TextStyle(string textStyle)
		{
			this.Model.TextStyle = textStyle;
			return (FunnelChart<T>)this;
		}
		///<summary>
		///Sets the text style for outer labels
		///</summary>
		public FunnelChart<T> OuterLabelTextStyle(string outerLabelTextStyle)
		{
			this.Model.OuterLabelTextStyle = outerLabelTextStyle;
			return (FunnelChart<T>)this;
		}
		///<summary>
		///Sets the thickness of outline around slices.
		///</summary>
		public FunnelChart<T> OutlineThickness(Double outlineThickness)
		{
			this.Model.OutlineThickness = outlineThickness;
			return (FunnelChart<T>)this;
		}
		///<summary>
		///Sets the scaling value used to affect the pixel density of the control.
		///</summary>
		///<remarks>
		///A higher scaling ratio will produce crisper visuals at the expense of memory.  Lower values will cause the control
		///to appear blurry.
		///</remarks>
		public FunnelChart<T> PixelScalingRatio(Double pixelScalingRatio)
		{
			this.Model.PixelScalingRatio = pixelScalingRatio;
			return (FunnelChart<T>)this;
		}
		///<summary>
		///Sets the brush used for the outer labels.
		///</summary>
		public FunnelChart<T> OuterLabelTextColor(string outerLabelTextColor)
		{
			this.Model.OuterLabelTextColor = outerLabelTextColor;
			return (FunnelChart<T>)this;
		}
		///<summary>
		///Sets the brush used for the outer labels.
		///</summary>
		public FunnelChart<T> OuterLabelTextColor(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.OuterLabelTextColor = brush.Model.ToJson();
			return (FunnelChart<T>)this;
		}
		///<summary>
		///Sets the brush used for the inner labels.
		///</summary>
		public FunnelChart<T> TextColor(string textColor)
		{
			this.Model.TextColor = textColor;
			return (FunnelChart<T>)this;
		}
		///<summary>
		///Sets the brush used for the inner labels.
		///</summary>
		public FunnelChart<T> TextColor(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.TextColor = brush.Model.ToJson();
			return (FunnelChart<T>)this;
		}
	}
}
