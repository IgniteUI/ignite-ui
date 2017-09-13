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
	///wrapper around MapModel class
	///</summary>
	public partial class Map<T>
		: SeriesViewer<T, MapModel, Map<T>>
		where T : class
	{
		///<summary>
		///Sets zoomability of the current control
		///<para> This is a dependency property. </para>
		///</summary>
		public Map<T> Zoomable(bool zoomable)
		{
			this.Model.Zoomable = zoomable;
			return (Map<T>)this;
		}
		///<summary>
		///The X-axis for this XamGeographicMap.
		///</summary>
		///<remarks>Under normal circumstances, this property should not be set in application code.  By default, it will be set to a numeric axis with a spherical mercator scaler.</remarks>
		public Map<T> XAxis(string xAxis)
		{
			this.Model.XAxis = xAxis;
			return (Map<T>)this;
		}
		///<summary>
		///The Y-axis for this XamGeographicMap.
		///</summary>
		///<remarks>Under normal circumstances, this property should not be set in application code.  By default, it will be set to a numeric axis with a spherical mercator scaler.</remarks>
		public Map<T> YAxis(string yAxis)
		{
			this.Model.YAxis = yAxis;
			return (Map<T>)this;
		}
		///<summary>
		///A number between 0 and 1 determining the scale of the horizontal/vertical zoom.
		///</summary>
		///<remarks>
		///This property is effectively a shortcut to the Width/Height of the WindowRect property.
		///</remarks>
		public Map<T> WindowScale(Double windowScale)
		{
			this.Model.WindowScale = windowScale;
			return (Map<T>)this;
		}
	}
}
