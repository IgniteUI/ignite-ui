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
	///wrapper around RateOfChangeAndMomentumIndicatorModel class
	///</summary>
	public partial class RateOfChangeAndMomentumIndicator<T>
		: StrategyBasedIndicator<T, RateOfChangeAndMomentumIndicatorModel, RateOfChangeAndMomentumIndicator<T>>
		where T : class
	{
		///<summary>
		///Sets the moving average period for the current AverageTrueRangeSeries object.
		///<remarks>
		///The typical, and initial, value for AverageTrueRange periods is 14.
		///</remarks>
		///</summary>
		public RateOfChangeAndMomentumIndicator<T> Period(Int32 period)
		{
			this.Model.Period = period;
			return (RateOfChangeAndMomentumIndicator<T>)this;
		}
	}
}
