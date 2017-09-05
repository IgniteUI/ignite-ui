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
	///wrapper around ItemwiseStrategyBasedIndicatorModel class
	///</summary>
	public abstract partial class ItemwiseStrategyBasedIndicator<T, M, A>
		: StrategyBasedIndicator<T, M, A>
		where T : class
		where M : ItemwiseStrategyBasedIndicatorModel, new()
		where A : ItemwiseStrategyBasedIndicator<T, M, A>
	{
	}
}
