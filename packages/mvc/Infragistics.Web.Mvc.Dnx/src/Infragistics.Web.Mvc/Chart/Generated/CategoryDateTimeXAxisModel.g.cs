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
	///class describing category date time x axis object.
	///</summary>
	public partial class CategoryDateTimeXAxisModel
		: CategoryAxisBaseModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the axis display type. 
		///Continuous display type divides the axis into even intervals, where labels will not necessarily be aligned with data points.
		///Discrete display type will not use a constant interval, but will align each label with its data point.
		///</summary>
		public TimeAxisDisplayType? DisplayType
		{
			get
			{
				return GetStringEnum<TimeAxisDisplayType>("displayType");
			}
			set
			{
				this.SetCamelizedStringEnum("displayType", value);
			}
		}

		///<summary>
		///Gets or sets whether the data assigned to the date time axis should be considered pre-sorted by date/time.
		///</summary>
		public bool? IsDataPreSorted
		{
			get
			{
				return GetBool("isDataPreSorted");
			}
			set
			{
				SetBool("isDataPreSorted", value);
			}
		}

		///<summary>
		///Gets or sets the X axis time interval.
		///</summary>
		public Int64? Interval
		{
			get
			{
				return GetLong("interval");
			}
			set
			{
				SetLong("interval", value);
			}
		}

		///<summary>
		///Gets or sets the frequency of displayed minor lines.
		///</summary>
		///<remarks>
		///The set value is a factor that determines how the minor lines will be displayed.
		///</remarks>
		public Int64? MinorInterval
		{
			get
			{
				return GetLong("minorInterval");
			}
			set
			{
				SetLong("minorInterval", value);
			}
		}

		///<summary>
		///Gets or sets the DateTime mapping property for the CategoryDateTimeXAxis.
		///</summary>
		public string DateTimeMemberPath
		{
			get
			{
				return GetString("dateTimeMemberPath");
			}
			set
			{
				SetString("dateTimeMemberPath", value);
			}
		}

#endregion
	}
}
