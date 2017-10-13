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
	///wrapper around TRIXIndicatorModel class
	///</summary>
	public partial class TRIXIndicator<T>
		: StrategyBasedIndicator<T, TRIXIndicatorModel, TRIXIndicator<T>>
		where T : class
	{
		///<summary>
		///Sets the moving average period for the current TRIXIndicator object.
		///<remarks>
		///The typical, and initial, value for TRIX periods is 15.
		///</remarks>
		///</summary>
		public TRIXIndicator<T> Period(Int32 period)
		{
			this.Model.Period = period;
			return (TRIXIndicator<T>)this;
		}
	}
}
