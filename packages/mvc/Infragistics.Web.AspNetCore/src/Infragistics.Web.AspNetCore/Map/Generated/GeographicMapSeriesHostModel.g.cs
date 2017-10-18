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
	///class describing geographic map series host object.
	///</summary>
	public abstract partial class GeographicMapSeriesHostModel
		: SeriesModel
	{
#region Public Properties
		///<summary>
		///The minimum scale at which this series becomes visible.
		///</summary>
		///<remarks>
		///The default value for this property is 1.0, which means the series will always be visible.  At a VisibleFromScale setting of 0.0, the series will never be visible.  At a VisibleFromScale setting of 0.5, the series will be visible as long as the map is zoomed in to at least 200%.
		///</remarks>
		public Double? VisibleFromScale
		{
			get
			{
				return GetDouble("visibleFromScale");
			}
			set
			{
				SetDouble("visibleFromScale", value);
			}
		}

#endregion
	}
}
