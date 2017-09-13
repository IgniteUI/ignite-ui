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
	///wrapper around SlowStochasticOscillatorIndicatorModel class
	///</summary>
	public partial class SlowStochasticOscillatorIndicator<T>
		: StrategyBasedIndicator<T, SlowStochasticOscillatorIndicatorModel, SlowStochasticOscillatorIndicator<T>>
		where T : class
	{
		///<summary>
		///Sets the moving average period for the current SlowStochasticOscillatorIndicator object.
		///<remarks>
		///The typical, and initial, value for SlowStochasticOscillatorIndicator periods is 14.
		///</remarks>
		///</summary>
		public SlowStochasticOscillatorIndicator<T> Period(Int32 period)
		{
			this.Model.Period = period;
			return (SlowStochasticOscillatorIndicator<T>)this;
		}
	}
}
