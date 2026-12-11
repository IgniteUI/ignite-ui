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
	///class describing vertical anchored category series object.
	///</summary>
	public abstract partial class VerticalAnchoredCategorySeriesModel
		: AnchoredCategorySeriesModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the effective x-axis for the current CategorySeries object.
		///</summary>
		public string XAxis
		{
			get
			{
				return GetString("xAxis");
			}
			set
			{
				SetString("xAxis", value);
			}
		}

		///<summary>
		///Gets or sets the effective y-axis for the current CategorySeries object.
		///</summary>
		public string YAxis
		{
			get
			{
				return GetString("yAxis");
			}
			set
			{
				SetString("yAxis", value);
			}
		}

#endregion
	}
}
