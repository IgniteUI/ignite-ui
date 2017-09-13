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
	///wrapper around PriceChannelOverlayModel class
	///</summary>
	public partial class PriceChannelOverlay<T>
		: FinancialOverlay<T, PriceChannelOverlayModel, PriceChannelOverlay<T>>
		where T : class
	{
		///<summary>
		///Sets the moving average period for the current PriceChannelOverlay object.
		///<remarks>
		///The typical, and initial, value for Bollinger band periods is 14.
		///</remarks>
		///</summary>
		public PriceChannelOverlay<T> Period(Int32 period)
		{
			this.Model.Period = period;
			return (PriceChannelOverlay<T>)this;
		}
	}
}
