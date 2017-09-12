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
	///wrapper around CommodityChannelIndexIndicatorModel class
	///</summary>
	public partial class CommodityChannelIndexIndicator<T>
		: StrategyBasedIndicator<T, CommodityChannelIndexIndicatorModel, CommodityChannelIndexIndicator<T>>
		where T : class
	{
		///<summary>
		///Sets the moving average period for the current CCISeries object.
		///<remarks>
		///The typical, and initial, value for CCI periods is 20.
		///</remarks>
		///</summary>
		public CommodityChannelIndexIndicator<T> Period(Int32 period)
		{
			this.Model.Period = period;
			return (CommodityChannelIndexIndicator<T>)this;
		}
	}
}
