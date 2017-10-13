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
	///wrapper around CategoryDateTimeXAxisModel class
	///</summary>
	public partial class CategoryDateTimeXAxis<T>
		: CategoryAxisBase<T, CategoryDateTimeXAxisModel, CategoryDateTimeXAxis<T>>
		where T : class
	{
		///<summary>
		///Sets the axis display type. 
		///Continuous display type divides the axis into even intervals, where labels will not necessarily be aligned with data points.
		///Discrete display type will not use a constant interval, but will align each label with its data point.
		///</summary>
		public CategoryDateTimeXAxis<T> DisplayType(TimeAxisDisplayType displayType)
		{
			this.Model.DisplayType = displayType;
			return (CategoryDateTimeXAxis<T>)this;
		}
		///<summary>
		///Sets whether the data assigned to the date time axis should be considered pre-sorted by date/time.
		///</summary>
		public CategoryDateTimeXAxis<T> IsDataPreSorted(bool isDataPreSorted)
		{
			this.Model.IsDataPreSorted = isDataPreSorted;
			return (CategoryDateTimeXAxis<T>)this;
		}
		///<summary>
		///Sets the X axis time interval.
		///</summary>
		public CategoryDateTimeXAxis<T> Interval(Int64 interval)
		{
			this.Model.Interval = interval;
			return (CategoryDateTimeXAxis<T>)this;
		}
		///<summary>
		///Sets the frequency of displayed minor lines.
		///</summary>
		///<remarks>
		///The set value is a factor that determines how the minor lines will be displayed.
		///</remarks>
		public CategoryDateTimeXAxis<T> MinorInterval(Int64 minorInterval)
		{
			this.Model.MinorInterval = minorInterval;
			return (CategoryDateTimeXAxis<T>)this;
		}
		///<summary>
		///Sets the DateTime mapping property for the CategoryDateTimeXAxis.
		///</summary>
		public CategoryDateTimeXAxis<T> DateTimeMemberPath(string dateTimeMemberPath)
		{
			this.Model.DateTimeMemberPath = dateTimeMemberPath;
			return (CategoryDateTimeXAxis<T>)this;
		}
	}
}
