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
	///wrapper around AverageDirectionalIndexIndicatorModel class
	///</summary>
	public partial class AverageDirectionalIndexIndicator<T>
		: StrategyBasedIndicator<T, AverageDirectionalIndexIndicatorModel, AverageDirectionalIndexIndicator<T>>
		where T : class
	{
		///<summary>
		///Sets the moving average period for the current AverageDirectionalIndexIndicator object.
		///<remarks>
		///The typical, and initial, value for AverageDirectionalIndexIndicator periods is 14.
		///</remarks>
		///</summary>
		public AverageDirectionalIndexIndicator<T> Period(Int32 period)
		{
			this.Model.Period = period;
			return (AverageDirectionalIndexIndicator<T>)this;
		}
	}
}
