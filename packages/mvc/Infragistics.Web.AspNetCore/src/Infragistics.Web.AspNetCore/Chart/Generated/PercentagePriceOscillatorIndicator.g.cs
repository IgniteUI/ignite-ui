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
	///wrapper around PercentagePriceOscillatorIndicatorModel class
	///</summary>
	public partial class PercentagePriceOscillatorIndicator<T>
		: StrategyBasedIndicator<T, PercentagePriceOscillatorIndicatorModel, PercentagePriceOscillatorIndicator<T>>
		where T : class
	{
		///<summary>
		///Sets the short moving average period for the current PercentagePriceOscillatorIndicator object.
		///<remarks>
		///The typical, and initial, value for short PPO periods is 10.
		///</remarks>
		///</summary>
		public PercentagePriceOscillatorIndicator<T> ShortPeriod(Int32 shortPeriod)
		{
			this.Model.ShortPeriod = shortPeriod;
			return (PercentagePriceOscillatorIndicator<T>)this;
		}
		///<summary>
		///Sets the long moving average period for the current PercentagePriceOscillatorIndicator object.
		///<remarks>
		///The typical, and initial, value for long PVO periods is 30.
		///</remarks>
		///</summary>
		public PercentagePriceOscillatorIndicator<T> LongPeriod(Int32 longPeriod)
		{
			this.Model.LongPeriod = longPeriod;
			return (PercentagePriceOscillatorIndicator<T>)this;
		}
	}
}
