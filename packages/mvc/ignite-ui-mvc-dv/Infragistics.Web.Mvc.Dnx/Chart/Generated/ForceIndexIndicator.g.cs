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
	///wrapper around ForceIndexIndicatorModel class
	///</summary>
	public partial class ForceIndexIndicator<T>
		: StrategyBasedIndicator<T, ForceIndexIndicatorModel, ForceIndexIndicator<T>>
		where T : class
	{
		///<summary>
		///Sets the moving average period for the current AverageTrueRangeSeries object.
		///<remarks>
		///The typical, and initial, value for ForceIndiex periods is 0.
		///</remarks>
		///</summary>
		public ForceIndexIndicator<T> Period(Int32 period)
		{
			this.Model.Period = period;
			return (ForceIndexIndicator<T>)this;
		}
	}
}
