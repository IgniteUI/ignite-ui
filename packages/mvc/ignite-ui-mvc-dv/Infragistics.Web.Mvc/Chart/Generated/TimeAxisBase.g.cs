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
	///wrapper around TimeAxisBaseModel class
	///</summary>
	public abstract partial class TimeAxisBase<T, M, A>
		: CategoryAxisBase<T, M, A>
		where T : class
		where M : TimeAxisBaseModel, new()
		where A : TimeAxisBase<T, M, A>
	{
		///<summary>
		///Sets the DateTime mapping property for the axis.
		///</summary>
		public A DateTimeMemberPath(string dateTimeMemberPath)
		{
			this.Model.DateTimeMemberPath = dateTimeMemberPath;
			return (A)this;
		}
		///<summary>
		///Sets whether the data assigned to the date time axis should be considered pre-sorted by date/time.
		///</summary>
		public A IsDataPreSorted(bool isDataPreSorted)
		{
			this.Model.IsDataPreSorted = isDataPreSorted;
			return (A)this;
		}
	}
}
