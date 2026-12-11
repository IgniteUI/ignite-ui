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
	///wrapper around ScatterAreaSeriesModel class
	///</summary>
	public partial class ScatterAreaSeries<T>
		: XYTriangulatingSeries<T, ScatterAreaSeriesModel, ScatterAreaSeries<T>>
		where T : class
	{
		///<summary>
		///The name of the property on each data item containing a numeric value which can be converted to a color by the ColorScale.
		///</summary>
		public ScatterAreaSeries<T> ColorMemberPath(string colorMemberPath)
		{
			this.Model.ColorMemberPath = colorMemberPath;
			return (ScatterAreaSeries<T>)this;
		}
	}
}
