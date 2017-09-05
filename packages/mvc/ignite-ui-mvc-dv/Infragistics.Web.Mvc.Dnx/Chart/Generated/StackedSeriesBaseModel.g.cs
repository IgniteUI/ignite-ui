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
	///class describing stackedseries base object.
	///</summary>
	public abstract partial class StackedSeriesBaseModel
		: CategorySeriesModel
	{
#region Public Properties
		///<summary>
		///Gets or sets whether series should be automatically generated. Reqiures the use of GroupBy as the ItemsSource.
		///</summary>
		public bool? AutoGenerateSeries
		{
			get
			{
				return GetBool("autoGenerateSeries");
			}
			set
			{
				SetBool("autoGenerateSeries", value);
			}
		}

		///<summary>
		///Gets or sets whether the order of the fragment series should be reversed in the legend.
		///</summary>
		public bool? ReverseLegendOrder
		{
			get
			{
				return GetBool("reverseLegendOrder");
			}
			set
			{
				SetBool("reverseLegendOrder", value);
			}
		}

#endregion
	}
}
