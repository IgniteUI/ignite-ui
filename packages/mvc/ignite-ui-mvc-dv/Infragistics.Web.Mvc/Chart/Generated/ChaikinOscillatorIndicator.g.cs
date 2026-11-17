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
	///wrapper around ChaikinOscillatorIndicatorModel class
	///</summary>
	public partial class ChaikinOscillatorIndicator<T>
		: StrategyBasedIndicator<T, ChaikinOscillatorIndicatorModel, ChaikinOscillatorIndicator<T>>
		where T : class
	{
		///<summary>
		///Sets the short moving average period for the current ChaikinOscillatorIndicator object.
		///<remarks>
		///The typical, and initial, value for short CHO periods is 3.
		///</remarks>
		///</summary>
		public ChaikinOscillatorIndicator<T> ShortPeriod(Int32 shortPeriod)
		{
			this.Model.ShortPeriod = shortPeriod;
			return (ChaikinOscillatorIndicator<T>)this;
		}
		///<summary>
		///Sets the long moving average period for the current ChaikinOscillatorIndicator object.
		///<remarks>
		///The typical, and initial, value for long CHO periods is 10.
		///</remarks>
		///</summary>
		public ChaikinOscillatorIndicator<T> LongPeriod(Int32 longPeriod)
		{
			this.Model.LongPeriod = longPeriod;
			return (ChaikinOscillatorIndicator<T>)this;
		}
	}
}
