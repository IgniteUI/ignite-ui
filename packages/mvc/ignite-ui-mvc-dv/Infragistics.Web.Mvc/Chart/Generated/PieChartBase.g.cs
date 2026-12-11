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
	///wrapper around PieChartBaseModel class
	///</summary>
	public abstract partial class PieChartBase<T, M, A>
		where T : class
		where M : PieChartBaseModel, new()
		where A : PieChartBase<T, M, A>
	{
		///<summary>
		///Sets the amount of space between the center and the start of the arc. This property should be set between 0 and 1.
		///</summary>
		///<remarks>
		///If InnerExtent is set to a value greater than 1, it will be interpreted as a percentage, effectively divided by 100.
		///</remarks>
		public A InnerExtent(Double innerExtent)
		{
			this.Model.InnerExtent = innerExtent;
			return (A)this;
		}
		///<summary>
		///Sets the property name that contains the values.
		///<para>This is a dependency property.</para>
		///</summary>
		public A ValueMemberPath(string valueMemberPath)
		{
			this.Model.ValueMemberPath = valueMemberPath;
			return (A)this;
		}
		///<summary>
		///Sets the property name that contains the labels.
		///<para>This is a dependency property.</para>
		///</summary>
		public A LabelMemberPath(string labelMemberPath)
		{
			this.Model.LabelMemberPath = labelMemberPath;
			return (A)this;
		}
		///<summary>
		///Sets the property name that contains the legend labels.
		///<para>This is a dependency property.</para>
		///</summary>
		public A LegendLabelMemberPath(string legendLabelMemberPath)
		{
			this.Model.LegendLabelMemberPath = legendLabelMemberPath;
			return (A)this;
		}
		///<summary>
		///Sets the position of chart labels.
		///<para>This is a dependency property.</para>
		///</summary>
		public A LabelsPosition(LabelsPosition labelsPosition)
		{
			this.Model.LabelsPosition = labelsPosition;
			return (A)this;
		}
		///<summary>
		///Sets the color for labels rendered outside of the pie chart.
		///<para>This is a dependency property.</para>
		///</summary>
		public A LabelOuterColor(string labelOuterColor)
		{
			this.Model.LabelOuterColor = labelOuterColor;
			return (A)this;
		}
		///<summary>
		///Sets the color for labels rendered outside of the pie chart.
		///<para>This is a dependency property.</para>
		///</summary>
		public A LabelOuterColor(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.LabelOuterColor = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets the color for labels rendered inside of the pie chart.
		///<para>This is a dependency property.</para>
		///</summary>
		public A LabelInnerColor(string labelInnerColor)
		{
			this.Model.LabelInnerColor = labelInnerColor;
			return (A)this;
		}
		///<summary>
		///Sets the color for labels rendered inside of the pie chart.
		///<para>This is a dependency property.</para>
		///</summary>
		public A LabelInnerColor(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.LabelInnerColor = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets whether the leader lines are visible.
		///<para>This is a dependency property.</para>
		///</summary>
		public A LeaderLineVisibility(Visibility leaderLineVisibility)
		{
			this.Model.LeaderLineVisibility = leaderLineVisibility;
			return (A)this;
		}
		///<summary>
		///Sets what type of leader lines will be used for the outside end labels.
		///<para>This is a dependency property.</para>
		///</summary>
		public A LeaderLineType(LeaderLineType leaderLineType)
		{
			this.Model.LeaderLineType = leaderLineType;
			return (A)this;
		}
		///<summary>
		///Sets the margin between a label and the end of its leader line. The default is 6 pixels.
		///<para>This is a dependency property.</para>
		///</summary>
		public A LeaderLineMargin(Double leaderLineMargin)
		{
			this.Model.LeaderLineMargin = leaderLineMargin;
			return (A)this;
		}
		///<summary>
		///Sets the threshold value that determines if slices are grouped into the Others slice.
		///<para>This is a dependency property.</para>
		///</summary>
		public A OthersCategoryThreshold(Double othersCategoryThreshold)
		{
			this.Model.OthersCategoryThreshold = othersCategoryThreshold;
			return (A)this;
		}
		///<summary>
		///Sets whether to use numeric or percent-based threshold value.
		///<para>This is a dependency property.</para>
		///</summary>
		public A OthersCategoryType(OthersCategoryType othersCategoryType)
		{
			this.Model.OthersCategoryType = othersCategoryType;
			return (A)this;
		}
		///<summary>
		///Sets the label of the Others slice.
		///<para>This is a dependency property.</para>
		///</summary>
		public A OthersCategoryText(string othersCategoryText)
		{
			this.Model.OthersCategoryText = othersCategoryText;
			return (A)this;
		}
		///<summary>
		///Determines how much the exploded slice is offset from the center. Value between 0 and 1.
		///<para>This is a dependency property.</para>
		///</summary>
		public A ExplodedRadius(Double explodedRadius)
		{
			this.Model.ExplodedRadius = explodedRadius;
			return (A)this;
		}
		///<summary>
		///Sets the scaling factor of the chart's radius. Value between 0 and 1.
		///<para>This is a dependency property.</para>
		///</summary>
		public A RadiusFactor(Double radiusFactor)
		{
			this.Model.RadiusFactor = radiusFactor;
			return (A)this;
		}
		///<summary>
		///Sets whether the slices can be selected.
		///<para>This is a dependency property.</para>
		///</summary>
		public A AllowSliceSelection(bool allowSliceSelection)
		{
			this.Model.AllowSliceSelection = allowSliceSelection;
			return (A)this;
		}
		///<summary>
		///Sets whether the slices can be exploded.
		///<para>This is a dependency property.</para>
		///</summary>
		public A AllowSliceExplosion(bool allowSliceExplosion)
		{
			this.Model.AllowSliceExplosion = allowSliceExplosion;
			return (A)this;
		}
		///<summary>
		///Sets the pixel amount by which the labels are offset from the edge of the slices.
		///</summary>
		public A LabelExtent(Double labelExtent)
		{
			this.Model.LabelExtent = labelExtent;
			return (A)this;
		}
		///<summary>
		///Sets the starting angle of the chart.
		///<para>This is a dependency property.</para>
		///</summary>
		///<remarks>
		///The default zero value is equivalent to 3 o'clock.
		///</remarks>
		public A StartAngle(Double startAngle)
		{
			this.Model.StartAngle = startAngle;
			return (A)this;
		}
		///<summary>
		///Sets the rotational direction of the chart.
		///<para>This is a dependency property.</para>
		///</summary>
		public A SweepDirection(SweepDirection sweepDirection)
		{
			this.Model.SweepDirection = sweepDirection;
			return (A)this;
		}
		///<summary>
		///Sets whether all surface interactions with the plot area should be disabled.
		///</summary>
		public A IsSurfaceInteractionDisabled(bool isSurfaceInteractionDisabled)
		{
			this.Model.IsSurfaceInteractionDisabled = isSurfaceInteractionDisabled;
			return (A)this;
		}
		///<summary>
		///Sets the scaling value used to affect the pixel density of the control.
		///</summary>
		///<remarks>
		///A higher scaling ratio will produce crisper visuals at the expense of memory.  Lower values will cause the control
		///to appear blurry.
		///</remarks>
		public A PixelScalingRatio(Double pixelScalingRatio)
		{
			this.Model.PixelScalingRatio = pixelScalingRatio;
			return (A)this;
		}
		///<summary>
		///Sets which mode to use for selecting slices.
		///</summary>
		public A SelectionMode(SliceSelectionMode selectionMode)
		{
			this.Model.SelectionMode = selectionMode;
			return (A)this;
		}
		///<summary>
		///Manually overrides the style to use for the labels.
		///</summary>
		public A TextStyle(string textStyle)
		{
			this.Model.TextStyle = textStyle;
			return (A)this;
		}
	}
}
