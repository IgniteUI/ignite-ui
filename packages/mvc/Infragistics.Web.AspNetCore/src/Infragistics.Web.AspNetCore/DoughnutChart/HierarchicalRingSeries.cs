using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Reflection;
using Microsoft.AspNetCore.Mvc;
#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	///<summary>
	///wrapper around HierarchicalRingSeriesModel class
	///</summary>
	public partial class HierarchicalRingSeries<T>
		: RingSeriesBase<T, HierarchicalRingSeriesModel, HierarchicalRingSeries<T>>
		where T : class
	{
		
	}
}
