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
	///class describing map object.
	///</summary>
	public partial class MapModel
		: SeriesViewerModel
	{
#region Public Properties
		///<summary>
		///Gets or sets zoomability of the current control
		///<para> This is a dependency property. </para>
		///</summary>
		public bool? Zoomable
		{
			get
			{
				return GetBool("zoomable");
			}
			set
			{
				SetBool("zoomable", value);
			}
		}

		///<summary>
		///The X-axis for this XamGeographicMap.
		///</summary>
		///<remarks>Under normal circumstances, this property should not be set in application code.  By default, it will be set to a numeric axis with a spherical mercator scaler.</remarks>
		public string XAxis
		{
			get
			{
				return GetString("xAxis");
			}
			set
			{
				SetString("xAxis", value);
			}
		}

		///<summary>
		///The Y-axis for this XamGeographicMap.
		///</summary>
		///<remarks>Under normal circumstances, this property should not be set in application code.  By default, it will be set to a numeric axis with a spherical mercator scaler.</remarks>
		public string YAxis
		{
			get
			{
				return GetString("yAxis");
			}
			set
			{
				SetString("yAxis", value);
			}
		}

		///<summary>
		///A number between 0 and 1 determining the scale of the horizontal/vertical zoom.
		///</summary>
		///<remarks>
		///This property is effectively a shortcut to the Width/Height of the WindowRect property.
		///</remarks>
		public Double? WindowScale
		{
			get
			{
				return GetDouble("windowScale");
			}
			set
			{
				SetDouble("windowScale", value);
			}
		}

#endregion
	}
}
