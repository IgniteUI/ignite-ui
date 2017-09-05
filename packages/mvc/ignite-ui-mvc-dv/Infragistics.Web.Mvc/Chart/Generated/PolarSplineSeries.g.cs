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
	///wrapper around PolarSplineSeriesModel class
	///</summary>
	public partial class PolarSplineSeries<T>
		: PolarLineSeriesBase<T, PolarSplineSeriesModel, PolarSplineSeries<T>>
		where T : class
	{
		///<summary>
		///Sets the Stiffness property.
		///<para>This is a dependency property.</para>
		///</summary>
		public PolarSplineSeries<T> Stiffness(Double stiffness)
		{
			this.Model.Stiffness = stiffness;
			return (PolarSplineSeries<T>)this;
		}
	}
}
