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
	///wrapper around BollingerBandWidthIndicatorModel class
	///</summary>
	public partial class BollingerBandWidthIndicator<T>
		: StrategyBasedIndicator<T, BollingerBandWidthIndicatorModel, BollingerBandWidthIndicator<T>>
		where T : class
	{
		///<summary>
		///Sets the moving average period for the Bollinger Band Width Indicator.
		///<remarks>
		///The typical, and initial, value for CCI periods is 20.
		///</remarks>
		///</summary>
		public BollingerBandWidthIndicator<T> Period(Int32 period)
		{
			this.Model.Period = period;
			return (BollingerBandWidthIndicator<T>)this;
		}
		///<summary>
		///Sets the multiplier for the Bollinger Band width.
		///<remarks>
		///The typical, and initial, value for Bollinger Band width multiplier is 2.
		///</remarks>
		///</summary>
		public BollingerBandWidthIndicator<T> Multiplier(Double multiplier)
		{
			this.Model.Multiplier = multiplier;
			return (BollingerBandWidthIndicator<T>)this;
		}
	}
}
