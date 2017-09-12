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
	///wrapper around RadialMenuColorItemModel class
	///</summary>
	public partial class RadialMenuColorItem<T>
		: RadialMenuColorItemBase<T, RadialMenuColorItemModel, RadialMenuColorItem<T>>
		where T : class
	{
	}
}
