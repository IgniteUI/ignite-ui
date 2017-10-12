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
	///wrapper around StandardDeviationIndicatorModel class
	///</summary>
	public partial class StandardDeviationIndicator<T>
		: StrategyBasedIndicator<T, StandardDeviationIndicatorModel, StandardDeviationIndicator<T>>
		where T : class
	{
		///<summary>
		///Sets the moving average period for the current StandardDeviationIndicator object.
		///<remarks>
		///The typical, and initial, value for STDEV periods is 20.
		///</remarks>
		///</summary>
		public StandardDeviationIndicator<T> Period(Int32 period)
		{
			this.Model.Period = period;
			return (StandardDeviationIndicator<T>)this;
		}
	}
}
