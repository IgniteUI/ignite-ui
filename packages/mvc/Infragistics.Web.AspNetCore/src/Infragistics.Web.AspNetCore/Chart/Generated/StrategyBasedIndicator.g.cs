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
	///wrapper around StrategyBasedIndicatorModel class
	///</summary>
	public abstract partial class StrategyBasedIndicator<T, M, A>
		: FinancialIndicator<T, M, A>
		where T : class
		where M : StrategyBasedIndicatorModel, new()
		where A : StrategyBasedIndicator<T, M, A>
	{
	}
}
