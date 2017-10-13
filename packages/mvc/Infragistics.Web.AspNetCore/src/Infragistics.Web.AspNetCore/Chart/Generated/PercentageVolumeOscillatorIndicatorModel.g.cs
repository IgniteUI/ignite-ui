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
	///class describing percentage volume oscillator indicator object.
	///</summary>
	public partial class PercentageVolumeOscillatorIndicatorModel
		: StrategyBasedIndicatorModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the short moving average period for the current PercentageVolumeOscillatorIndicator object.
		///<remarks>
		///The typical, and initial, value for short PVO periods is 10.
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
		///Gets or sets the short moving average period for the current PercentageVolumeOscillatorIndicator object.
		///<remarks>
		///The typical, and initial, value for long PVO periods is 30.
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
