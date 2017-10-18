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
	///class describing full stochastic oscillator indicator object.
	///</summary>
	public partial class FullStochasticOscillatorIndicatorModel
		: StrategyBasedIndicatorModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the moving average period for the current FullStochasticOscillatorIndicator object.
		///<remarks>
		///The typical, and initial, value for FullStochasticOscillatorIndicator periods is 14.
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
		///Gets or sets the moving average SmoothingPeriod for the current FullStochasticOscillatorIndicator object.
		///<remarks>
		///The typical, and initial, value for FullStochasticOscillatorIndicator SmoothingPeriod is 3.
		///</remarks>
		///</summary>
		public Int32? SmoothingPeriod
		{
			get
			{
				return GetInt("smoothingPeriod");
			}
			set
			{
				SetInt("smoothingPeriod", value);
			}
		}

		///<summary>
		///Gets or sets the moving average TriggerPeriod for the current FullStochasticOscillatorIndicator object.
		///<remarks>
		///The typical, and initial, value for FullStochasticOscillatorIndicator TriggerPeriod is 3.
		///</remarks>
		///</summary>
		public Int32? TriggerPeriod
		{
			get
			{
				return GetInt("triggerPeriod");
			}
			set
			{
				SetInt("triggerPeriod", value);
			}
		}

#endregion
	}
}
