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
	///wrapper around MassIndexIndicatorModel class
	///</summary>
	public partial class MassIndexIndicator<T>
		: StrategyBasedIndicator<T, MassIndexIndicatorModel, MassIndexIndicator<T>>
		where T : class
	{
	}
}
