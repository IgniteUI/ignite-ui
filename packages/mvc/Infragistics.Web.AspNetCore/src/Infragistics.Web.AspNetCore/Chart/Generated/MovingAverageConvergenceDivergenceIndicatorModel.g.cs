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
	///class describing moving average convergence divergence indicator object.
	///</summary>
	public partial class MovingAverageConvergenceDivergenceIndicatorModel
		: StrategyBasedIndicatorModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the short moving average period for the current MovingAverageConvergenceDivergenceIndicator object.
		///<remarks>
		///The typical, and initial, value for short MACD periods is 10.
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
		///Gets or sets the long moving average period for the current MovingAverageConvergenceDivergenceIndicator object.
		///<remarks>
		///The typical, and initial, value for long MACD periods is 30.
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

		///<summary>
		///Gets or sets the long moving average period for the current MovingAverageConvergenceDivergenceIndicator object.
		///<remarks>
		///The typical, and initial, value for long PVO periods is 30.
		///</remarks>
		///</summary>
		public Int32? SignalPeriod
		{
			get
			{
				return GetInt("signalPeriod");
			}
			set
			{
				SetInt("signalPeriod", value);
			}
		}

#endregion
	}
}
