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
	///wrapper around UltimateOscillatorIndicatorModel class
	///</summary>
	public partial class UltimateOscillatorIndicator<T>
		: StrategyBasedIndicator<T, UltimateOscillatorIndicatorModel, UltimateOscillatorIndicator<T>>
		where T : class
	{
	}
}
