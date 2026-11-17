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
	///wrapper around FinancialOverlayModel class
	///</summary>
	public abstract partial class FinancialOverlay<T, M, A>
		: FinancialSeries<T, M, A>
		where T : class
		where M : FinancialOverlayModel, new()
		where A : FinancialOverlay<T, M, A>
	{
		///<summary>
		///Sets the number of values to hide at the beginning of the indicator.
		///</summary>
		public A IgnoreFirst(Int32 ignoreFirst)
		{
			this.Model.IgnoreFirst = ignoreFirst;
			return (A)this;
		}
	}
}
