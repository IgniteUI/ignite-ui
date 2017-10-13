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
	///class describing bollingerbands overlay object.
	///</summary>
	public partial class BollingerBandsOverlayModel
		: FinancialOverlayModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the moving average period for the current BollingerBandOverlay object.
		///<remarks>
		///The typical, and initial, value for Bollinger band periods is 14.
		///</remarks>
		///</summary>
		public Int32? Period
		{
			get
			{
				return GetInt("period");
			}
			set
			{
				SetInt("period", value);
			}
		}

		///<summary>
		///Gets or sets the moving average period for the current BollingerBandOverlay object.
		///<remarks>
		///The typical, and initial, value for Bollinger band multipliers is 2.
		///</remarks>
		///</summary>
		public Double? Multiplier
		{
			get
			{
				return GetDouble("multiplier");
			}
			set
			{
				SetDouble("multiplier", value);
			}
		}

#endregion
	}
}
