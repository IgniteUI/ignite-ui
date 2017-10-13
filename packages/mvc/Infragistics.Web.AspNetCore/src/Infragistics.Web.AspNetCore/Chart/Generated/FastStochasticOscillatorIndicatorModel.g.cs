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
	///class describing fast stochastic oscillator indicator object.
	///</summary>
	public partial class FastStochasticOscillatorIndicatorModel
		: StrategyBasedIndicatorModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the moving average period for the current FastStochasticOscillatorIndicator object.
		///<remarks>
		///The typical, and initial, value for FastStochasticOscillatorIndicator periods is 14.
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
