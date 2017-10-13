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
	///wrapper around RingSeriesBaseModel class
	///</summary>
	public abstract partial class RingSeriesBase<T, M, A>
		where T : class
		where M : RingSeriesBaseModel, new()
		where A : RingSeriesBase<T, M, A>
	{
		///<summary>
		///Sets the property name that contains the values.
		///</summary>
		public A ValueMemberPath(string valueMemberPath)
		{
			this.Model.ValueMemberPath = valueMemberPath;
			return (A)this;
		}
		///<summary>
		///Sets the property name that contains the labels.
		///</summary>
		public A LabelMemberPath(string labelMemberPath)
		{
			this.Model.LabelMemberPath = labelMemberPath;
			return (A)this;
		}
		///<summary>
		///Sets the property name that contains the legend labels.
		///</summary>
		public A LegendLabelMemberPath(string legendLabelMemberPath)
		{
			this.Model.LegendLabelMemberPath = legendLabelMemberPath;
			return (A)this;
		}
		///<summary>
		///Sets the position of chart labels.
		///</summary>
		public A LabelsPosition(LabelsPosition labelsPosition)
		{
			this.Model.LabelsPosition = labelsPosition;
			return (A)this;
		}
		///<summary>
		///Sets whether the leader lines are visible.
		///</summary>
		public A LeaderLineVisibility(Visibility leaderLineVisibility)
		{
			this.Model.LeaderLineVisibility = leaderLineVisibility;
			return (A)this;
		}
		///<summary>
		///Sets what type of leader lines will be used for the outside end labels.
		///</summary>
		public A LeaderLineType(LeaderLineType leaderLineType)
		{
			this.Model.LeaderLineType = leaderLineType;
			return (A)this;
		}
		///<summary>
		///Sets the margin between a label and its leader line. The default is 6 pixels.
		///</summary>
		public A LeaderLineMargin(Double leaderLineMargin)
		{
			this.Model.LeaderLineMargin = leaderLineMargin;
			return (A)this;
		}
		///<summary>
		///Sets the threshold value that determines if slices are grouped into the Others slice.
		///</summary>
		public A OthersCategoryThreshold(Double othersCategoryThreshold)
		{
			this.Model.OthersCategoryThreshold = othersCategoryThreshold;
			return (A)this;
		}
		///<summary>
		///Sets whether to use numeric or percent-based threshold value.
		///</summary>
		public A OthersCategoryType(OthersCategoryType othersCategoryType)
		{
			this.Model.OthersCategoryType = othersCategoryType;
			return (A)this;
		}
		///<summary>
		///Sets the label of the Others slice.
		///</summary>
		public A OthersCategoryText(string othersCategoryText)
		{
			this.Model.OthersCategoryText = othersCategoryText;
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
		///Sets the scaling factor of the chart's radius. Value between 0 and 1.
		///</summary>
		public A RadiusFactor(Double radiusFactor)
		{
			this.Model.RadiusFactor = radiusFactor;
			return (A)this;
		}
	}
}
