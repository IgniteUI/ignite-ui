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
	///wrapper around CategoryAngleAxisModel class
	///</summary>
	public partial class CategoryAngleAxis<T>
		: CategoryAxisBase<T, CategoryAngleAxisModel, CategoryAngleAxis<T>>
		where T : class
	{
		///<summary>
		///Indicates the angle in degress that the chart's 0th angle should be offset.
		///<para>This is a dependency property.</para>
		///</summary>
		public CategoryAngleAxis<T> StartAngleOffset(Double startAngleOffset)
		{
			this.Model.StartAngleOffset = startAngleOffset;
			return (CategoryAngleAxis<T>)this;
		}
		///<summary>
		///Sets the frequency of displayed labels.
		///</summary>
		///<remarks>
		///The set value is a factor that determines which labels will be hidden. For example, an interval of 2 will display every other label.
		///</remarks>
		public CategoryAngleAxis<T> Interval(Double interval)
		{
			this.Model.Interval = interval;
			return (CategoryAngleAxis<T>)this;
		}
		///<summary>
		///Sets the frequency of displayed minor lines.
		///</summary>
		///<remarks>
		///The set value is a factor that determines how the minor lines will be displayed.
		///</remarks>
		public CategoryAngleAxis<T> MinorInterval(Double minorInterval)
		{
			this.Model.MinorInterval = minorInterval;
			return (CategoryAngleAxis<T>)this;
		}
	}
}
