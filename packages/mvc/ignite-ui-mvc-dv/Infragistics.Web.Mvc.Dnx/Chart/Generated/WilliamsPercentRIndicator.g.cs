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
	///wrapper around WilliamsPercentRIndicatorModel class
	///</summary>
	public partial class WilliamsPercentRIndicator<T>
		: StrategyBasedIndicator<T, WilliamsPercentRIndicatorModel, WilliamsPercentRIndicator<T>>
		where T : class
	{
		///<summary>
		///Sets the moving average period for the current StandardDeviationIndicator object.
		///<remarks>
		///The typical, and initial, value for Williams %R periods is 14.
		///</remarks>
		///</summary>
		public WilliamsPercentRIndicator<T> Period(Int32 period)
		{
			this.Model.Period = period;
			return (WilliamsPercentRIndicator<T>)this;
		}
	}
}
