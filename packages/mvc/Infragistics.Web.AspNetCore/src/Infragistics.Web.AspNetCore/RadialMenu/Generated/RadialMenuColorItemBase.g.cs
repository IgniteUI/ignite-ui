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
	///wrapper around RadialMenuColorItemBaseModel class
	///</summary>
	public abstract partial class RadialMenuColorItemBase<T, M, A>
		: RadialMenuItem<T, M, A>
		where T : class
		where M : RadialMenuColorItemBaseModel, new()
		where A : RadialMenuColorItemBase<T, M, A>
	{
	}
}
