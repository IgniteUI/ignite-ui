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
	///wrapper around CategoryYAxisModel class
	///</summary>
	public partial class CategoryYAxis<T>
		: CategoryAxisBase<T, CategoryYAxisModel, CategoryYAxis<T>>
		where T : class
	{
		///<summary>
		///Sets the frequency of displayed labels.
		///</summary>
		///<remarks>
		///The set value is a factor that determines which labels will be hidden. For example, an interval of 2 will display every other label.
		///</remarks>
		public CategoryYAxis<T> Interval(Double interval)
		{
			this.Model.Interval = interval;
			return (CategoryYAxis<T>)this;
		}
		///<summary>
		///Sets the frequency of displayed minor lines.
		///</summary>
		///<remarks>
		///The set value is a factor that determines how the minor lines will be displayed.
		///</remarks>
		public CategoryYAxis<T> MinorInterval(Double minorInterval)
		{
			this.Model.MinorInterval = minorInterval;
			return (CategoryYAxis<T>)this;
		}
	}
}
