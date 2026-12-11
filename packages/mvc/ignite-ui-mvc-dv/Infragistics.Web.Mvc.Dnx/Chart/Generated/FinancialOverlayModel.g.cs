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
	///class describing financial overlay object.
	///</summary>
	public abstract partial class FinancialOverlayModel
		: FinancialSeriesModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the number of values to hide at the beginning of the indicator.
		///</summary>
		public Int32? IgnoreFirst
		{
			get
			{
				return GetInt("ignoreFirst");
			}
			set
			{
				SetInt("ignoreFirst", value);
			}
		}

#endregion
	}
}
