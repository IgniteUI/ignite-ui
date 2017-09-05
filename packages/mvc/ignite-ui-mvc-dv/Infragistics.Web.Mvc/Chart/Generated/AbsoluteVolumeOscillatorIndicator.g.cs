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
	///wrapper around AbsoluteVolumeOscillatorIndicatorModel class
	///</summary>
	public partial class AbsoluteVolumeOscillatorIndicator<T>
		: StrategyBasedIndicator<T, AbsoluteVolumeOscillatorIndicatorModel, AbsoluteVolumeOscillatorIndicator<T>>
		where T : class
	{
		///<summary>
		///Sets the short moving average period for the current AbsoluteVolumeOscillatorIndicator object.
		///<remarks>
		///The typical, and initial, value for short AVO periods is 10.
		///</remarks>
		///</summary>
		public AbsoluteVolumeOscillatorIndicator<T> ShortPeriod(Int32 shortPeriod)
		{
			this.Model.ShortPeriod = shortPeriod;
			return (AbsoluteVolumeOscillatorIndicator<T>)this;
		}
		///<summary>
		///Sets the short moving average period for the current AbsoluteVolumeOscillatorIndicator object.
		///<remarks>
		///The typical, and initial, value for long AVO periods is 30.
		///</remarks>
		///</summary>
		public AbsoluteVolumeOscillatorIndicator<T> LongPeriod(Int32 longPeriod)
		{
			this.Model.LongPeriod = longPeriod;
			return (AbsoluteVolumeOscillatorIndicator<T>)this;
		}
	}
}
