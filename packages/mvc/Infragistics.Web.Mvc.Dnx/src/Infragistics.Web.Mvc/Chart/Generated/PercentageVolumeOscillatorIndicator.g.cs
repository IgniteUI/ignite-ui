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
	///wrapper around PercentageVolumeOscillatorIndicatorModel class
	///</summary>
	public partial class PercentageVolumeOscillatorIndicator<T>
		: StrategyBasedIndicator<T, PercentageVolumeOscillatorIndicatorModel, PercentageVolumeOscillatorIndicator<T>>
		where T : class
	{
		///<summary>
		///Sets the short moving average period for the current PercentageVolumeOscillatorIndicator object.
		///<remarks>
		///The typical, and initial, value for short PVO periods is 10.
		///</remarks>
		///</summary>
		public PercentageVolumeOscillatorIndicator<T> ShortPeriod(Int32 shortPeriod)
		{
			this.Model.ShortPeriod = shortPeriod;
			return (PercentageVolumeOscillatorIndicator<T>)this;
		}
		///<summary>
		///Sets the short moving average period for the current PercentageVolumeOscillatorIndicator object.
		///<remarks>
		///The typical, and initial, value for long PVO periods is 30.
		///</remarks>
		///</summary>
		public PercentageVolumeOscillatorIndicator<T> LongPeriod(Int32 longPeriod)
		{
			this.Model.LongPeriod = longPeriod;
			return (PercentageVolumeOscillatorIndicator<T>)this;
		}
	}
}
