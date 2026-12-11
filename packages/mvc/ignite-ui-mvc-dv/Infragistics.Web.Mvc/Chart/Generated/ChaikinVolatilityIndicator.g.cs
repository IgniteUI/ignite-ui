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
	///wrapper around ChaikinVolatilityIndicatorModel class
	///</summary>
	public partial class ChaikinVolatilityIndicator<T>
		: StrategyBasedIndicator<T, ChaikinVolatilityIndicatorModel, ChaikinVolatilityIndicator<T>>
		where T : class
	{
		///<summary>
		///Sets the moving average period for the current ChaikinVolatilityIndicator object.
		///<remarks>
		///The typical, and initial, value for ChaikinVolatilityIndicator periods is 10.
		///</remarks>
		///</summary>
		public ChaikinVolatilityIndicator<T> Period(Int32 period)
		{
			this.Model.Period = period;
			return (ChaikinVolatilityIndicator<T>)this;
		}
	}
}
