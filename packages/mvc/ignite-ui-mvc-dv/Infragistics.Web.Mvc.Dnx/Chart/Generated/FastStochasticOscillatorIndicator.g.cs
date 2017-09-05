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
	///wrapper around FastStochasticOscillatorIndicatorModel class
	///</summary>
	public partial class FastStochasticOscillatorIndicator<T>
		: StrategyBasedIndicator<T, FastStochasticOscillatorIndicatorModel, FastStochasticOscillatorIndicator<T>>
		where T : class
	{
		///<summary>
		///Sets the moving average period for the current FastStochasticOscillatorIndicator object.
		///<remarks>
		///The typical, and initial, value for FastStochasticOscillatorIndicator periods is 14.
		///</remarks>
		///</summary>
		public FastStochasticOscillatorIndicator<T> Period(Int32 period)
		{
			this.Model.Period = period;
			return (FastStochasticOscillatorIndicator<T>)this;
		}
	}
}
