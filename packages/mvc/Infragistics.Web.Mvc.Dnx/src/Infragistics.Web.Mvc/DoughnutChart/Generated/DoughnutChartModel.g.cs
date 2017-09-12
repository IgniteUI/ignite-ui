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
	///class describing doughnut chart object.
	///</summary>
	public partial class DoughnutChartModel
	{
#region Public Properties
		///<summary>
		///Gets or sets whether the slices can be selected.
		///</summary>
		public bool? AllowSliceSelection
		{
			get
			{
				return GetBool("allowSliceSelection");
			}
			set
			{
				SetBool("allowSliceSelection", value);
			}
		}

		///<summary>
		///Gets or sets whether the slices can be exploded.
		///</summary>
		public bool? AllowSliceExplosion
		{
			get
			{
				return GetBool("allowSliceExplosion");
			}
			set
			{
				SetBool("allowSliceExplosion", value);
			}
		}

		///<summary>
		///Gets or sets the inner extent of the doughnut chart. It is percent from the outer ring's radius.
		///</summary>
		///<value>The default value is 40.</value>
		public Double? InnerExtent
		{
			get
			{
				return GetDouble("innerExtent");
			}
			set
			{
				SetDouble("innerExtent", value);
			}
		}

#endregion
	}
}
