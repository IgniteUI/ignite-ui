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
	///wrapper around RangeCategorySeriesModel class
	///</summary>
	public abstract partial class RangeCategorySeries<T, M, A>
		: CategorySeries<T, M, A>
		where T : class
		where M : RangeCategorySeriesModel, new()
		where A : RangeCategorySeries<T, M, A>
	{
		///<summary>
		///Sets the value mapping property for the current series object.
		///</summary>
		public A LowMemberPath(string lowMemberPath)
		{
			this.Model.LowMemberPath = lowMemberPath;
			return (A)this;
		}
		///<summary>
		///Sets the value mapping property for the current series object.
		///</summary>
		public A HighMemberPath(string highMemberPath)
		{
			this.Model.HighMemberPath = highMemberPath;
			return (A)this;
		}
	}
}
