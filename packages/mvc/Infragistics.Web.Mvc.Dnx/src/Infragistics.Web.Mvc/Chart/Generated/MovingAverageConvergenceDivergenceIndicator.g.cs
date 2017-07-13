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
	///wrapper around MovingAverageConvergenceDivergenceIndicatorModel class
	///</summary>
	public partial class MovingAverageConvergenceDivergenceIndicator<T>
		: StrategyBasedIndicator<T, MovingAverageConvergenceDivergenceIndicatorModel, MovingAverageConvergenceDivergenceIndicator<T>>
		where T : class
	{
		///<summary>
		///Sets the short moving average period for the current MovingAverageConvergenceDivergenceIndicator object.
		///<remarks>
		///The typical, and initial, value for short MACD periods is 10.
		///</remarks>
		///</summary>
		public MovingAverageConvergenceDivergenceIndicator<T> ShortPeriod(Int32 shortPeriod)
		{
			this.Model.ShortPeriod = shortPeriod;
			return (MovingAverageConvergenceDivergenceIndicator<T>)this;
		}
		///<summary>
		///Sets the long moving average period for the current MovingAverageConvergenceDivergenceIndicator object.
		///<remarks>
		///The typical, and initial, value for long MACD periods is 30.
		///</remarks>
		///</summary>
		public MovingAverageConvergenceDivergenceIndicator<T> LongPeriod(Int32 longPeriod)
		{
			this.Model.LongPeriod = longPeriod;
			return (MovingAverageConvergenceDivergenceIndicator<T>)this;
		}
		///<summary>
		///Sets the long moving average period for the current MovingAverageConvergenceDivergenceIndicator object.
		///<remarks>
		///The typical, and initial, value for long PVO periods is 30.
		///</remarks>
		///</summary>
		public MovingAverageConvergenceDivergenceIndicator<T> SignalPeriod(Int32 signalPeriod)
		{
			this.Model.SignalPeriod = signalPeriod;
			return (MovingAverageConvergenceDivergenceIndicator<T>)this;
		}
	}
}
