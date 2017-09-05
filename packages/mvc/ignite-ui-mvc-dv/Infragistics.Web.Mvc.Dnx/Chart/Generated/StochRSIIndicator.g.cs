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
	///wrapper around StochRSIIndicatorModel class
	///</summary>
	public partial class StochRSIIndicator<T>
		: StrategyBasedIndicator<T, StochRSIIndicatorModel, StochRSIIndicator<T>>
		where T : class
	{
		///<summary>
		///Sets the moving average period for the current StochRSIIndicator object.
		///<remarks>
		///The typical, and initial, value for StochRSI periods is 14.
		///</remarks>
		///</summary>
		public StochRSIIndicator<T> Period(Int32 period)
		{
			this.Model.Period = period;
			return (StochRSIIndicator<T>)this;
		}
	}
}
