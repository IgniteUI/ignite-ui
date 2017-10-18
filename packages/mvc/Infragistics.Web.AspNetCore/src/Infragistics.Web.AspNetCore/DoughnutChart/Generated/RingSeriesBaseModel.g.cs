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
	///class describing ring series base object.
	///</summary>
	public abstract partial class RingSeriesBaseModel
	{
#region Public Properties
		///<summary>
		///Gets or Sets the property name that contains the values.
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
		///Gets or sets whether the leader lines are visible.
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
		///Gets or sets the margin between a label and its leader line. The default is 6 pixels.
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
		///Gets or sets the scaling factor of the chart's radius. Value between 0 and 1.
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

#endregion
	}
}
