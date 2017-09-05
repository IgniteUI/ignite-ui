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
	///wrapper around ScaleLegendModel class
	///</summary>
	public partial class ScaleLegend<T>
		: LegendBase<T, ScaleLegendModel, ScaleLegend<T>>
		where T : class
	{
	}
}
