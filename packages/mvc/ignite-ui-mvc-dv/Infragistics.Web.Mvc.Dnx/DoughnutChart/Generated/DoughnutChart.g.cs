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
	///wrapper around DoughnutChartModel class
	///</summary>
	public partial class DoughnutChart<T>
		where T : class
	{
		///<summary>
		///Sets whether the slices can be selected.
		///</summary>
		public DoughnutChart<T> AllowSliceSelection(bool allowSliceSelection)
		{
			this.Model.AllowSliceSelection = allowSliceSelection;
			return (DoughnutChart<T>)this;
		}
		///<summary>
		///Sets whether the slices can be exploded.
		///</summary>
		public DoughnutChart<T> AllowSliceExplosion(bool allowSliceExplosion)
		{
			this.Model.AllowSliceExplosion = allowSliceExplosion;
			return (DoughnutChart<T>)this;
		}
		///<summary>
		///Sets the inner extent of the doughnut chart. It is percent from the outer ring's radius.
		///</summary>
		///<value>The default value is 40.</value>
		public DoughnutChart<T> InnerExtent(Double innerExtent)
		{
			this.Model.InnerExtent = innerExtent;
			return (DoughnutChart<T>)this;
		}
	}
}
