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
	///class describing price channel overlay object.
	///</summary>
	public partial class PriceChannelOverlayModel
		: FinancialOverlayModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the moving average period for the current PriceChannelOverlay object.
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

#endregion
	}
}
