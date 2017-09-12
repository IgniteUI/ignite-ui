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
	///class describing bollingerband width indicator object.
	///</summary>
	public partial class BollingerBandWidthIndicatorModel
		: StrategyBasedIndicatorModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the moving average period for the Bollinger Band Width Indicator.
		///<remarks>
		///The typical, and initial, value for CCI periods is 20.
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
		///Gets or sets the multiplier for the Bollinger Band width.
		///<remarks>
		///The typical, and initial, value for Bollinger Band width multiplier is 2.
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
