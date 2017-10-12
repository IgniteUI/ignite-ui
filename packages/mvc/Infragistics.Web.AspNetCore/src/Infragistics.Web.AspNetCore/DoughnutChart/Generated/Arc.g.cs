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
	///wrapper around ArcModel class
	///</summary>
	public partial class Arc<T>
		: PieChartBase<T, ArcModel, Arc<T>>
		where T : class
	{
		///<summary>
		///Sets the ending angle of the chart.
		///</summary>
		///<remarks>
		///The default value is 360.
		///</remarks>
		public Arc<T> EndAngle(Double endAngle)
		{
			this.Model.EndAngle = endAngle;
			return (Arc<T>)this;
		}
	}
}
