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
	///class describing chaikin oscillator indicator object.
	///</summary>
	public partial class ChaikinOscillatorIndicatorModel
		: StrategyBasedIndicatorModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the short moving average period for the current ChaikinOscillatorIndicator object.
		///<remarks>
		///The typical, and initial, value for short CHO periods is 3.
		///</remarks>
		///</summary>
		public Int32? ShortPeriod
		{
			get
			{
				return GetInt("shortPeriod");
			}
			set
			{
				SetInt("shortPeriod", value);
			}
		}

		///<summary>
		///Gets or sets the long moving average period for the current ChaikinOscillatorIndicator object.
		///<remarks>
		///The typical, and initial, value for long CHO periods is 10.
		///</remarks>
		///</summary>
		public Int32? LongPeriod
		{
			get
			{
				return GetInt("longPeriod");
			}
			set
			{
				SetInt("longPeriod", value);
			}
		}

#endregion
	}
}
