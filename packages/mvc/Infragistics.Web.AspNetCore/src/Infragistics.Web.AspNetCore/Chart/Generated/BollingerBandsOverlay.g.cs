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
	///wrapper around BollingerBandsOverlayModel class
	///</summary>
	public partial class BollingerBandsOverlay<T>
		: FinancialOverlay<T, BollingerBandsOverlayModel, BollingerBandsOverlay<T>>
		where T : class
	{
		///<summary>
		///Sets the moving average period for the current BollingerBandOverlay object.
		///<remarks>
		///The typical, and initial, value for Bollinger band periods is 14.
		///</remarks>
		///</summary>
		public BollingerBandsOverlay<T> Period(Int32 period)
		{
			this.Model.Period = period;
			return (BollingerBandsOverlay<T>)this;
		}
		///<summary>
		///Sets the moving average period for the current BollingerBandOverlay object.
		///<remarks>
		///The typical, and initial, value for Bollinger band multipliers is 2.
		///</remarks>
		///</summary>
		public BollingerBandsOverlay<T> Multiplier(Double multiplier)
		{
			this.Model.Multiplier = multiplier;
			return (BollingerBandsOverlay<T>)this;
		}
	}
}
