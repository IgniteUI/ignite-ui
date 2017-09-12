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
	///class describing standard deviation indicator object.
	///</summary>
	public partial class StandardDeviationIndicatorModel
		: StrategyBasedIndicatorModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the moving average period for the current StandardDeviationIndicator object.
		///<remarks>
		///The typical, and initial, value for STDEV periods is 20.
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
