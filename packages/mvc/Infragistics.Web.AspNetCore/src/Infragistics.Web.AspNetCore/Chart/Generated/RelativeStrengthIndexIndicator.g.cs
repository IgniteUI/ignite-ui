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
	///wrapper around RelativeStrengthIndexIndicatorModel class
	///</summary>
	public partial class RelativeStrengthIndexIndicator<T>
		: StrategyBasedIndicator<T, RelativeStrengthIndexIndicatorModel, RelativeStrengthIndexIndicator<T>>
		where T : class
	{
		///<summary>
		///Sets the moving average period for the current RelativeStrengthIndexIndicator object.
		///<remarks>
		///The typical, and initial, value for RSI periods is 14.
		///</remarks>
		///</summary>
		public RelativeStrengthIndexIndicator<T> Period(Int32 period)
		{
			this.Model.Period = period;
			return (RelativeStrengthIndexIndicator<T>)this;
		}
	}
}
