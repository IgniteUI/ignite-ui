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
	///wrapper around FullStochasticOscillatorIndicatorModel class
	///</summary>
	public partial class FullStochasticOscillatorIndicator<T>
		: StrategyBasedIndicator<T, FullStochasticOscillatorIndicatorModel, FullStochasticOscillatorIndicator<T>>
		where T : class
	{
		///<summary>
		///Sets the moving average period for the current FullStochasticOscillatorIndicator object.
		///<remarks>
		///The typical, and initial, value for FullStochasticOscillatorIndicator periods is 14.
		///</remarks>
		///</summary>
		public FullStochasticOscillatorIndicator<T> Period(Int32 period)
		{
			this.Model.Period = period;
			return (FullStochasticOscillatorIndicator<T>)this;
		}
		///<summary>
		///Sets the moving average SmoothingPeriod for the current FullStochasticOscillatorIndicator object.
		///<remarks>
		///The typical, and initial, value for FullStochasticOscillatorIndicator SmoothingPeriod is 3.
		///</remarks>
		///</summary>
		public FullStochasticOscillatorIndicator<T> SmoothingPeriod(Int32 smoothingPeriod)
		{
			this.Model.SmoothingPeriod = smoothingPeriod;
			return (FullStochasticOscillatorIndicator<T>)this;
		}
		///<summary>
		///Sets the moving average TriggerPeriod for the current FullStochasticOscillatorIndicator object.
		///<remarks>
		///The typical, and initial, value for FullStochasticOscillatorIndicator TriggerPeriod is 3.
		///</remarks>
		///</summary>
		public FullStochasticOscillatorIndicator<T> TriggerPeriod(Int32 triggerPeriod)
		{
			this.Model.TriggerPeriod = triggerPeriod;
			return (FullStochasticOscillatorIndicator<T>)this;
		}
	}
}
