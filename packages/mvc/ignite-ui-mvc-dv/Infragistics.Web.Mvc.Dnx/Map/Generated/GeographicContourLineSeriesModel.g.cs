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
	///class describing geographic contour line series object.
	///</summary>
	public partial class GeographicContourLineSeriesModel
		: GeographicXYTriangulatingSeriesModel
	{
#region Public Properties
		///<summary>
		///The name of the property from which to retrieve the numeric values from the ItemsSource items.
		///</summary>
		public string ValueMemberPath
		{
			get
			{
				return GetString("valueMemberPath");
			}
			set
			{
				SetString("valueMemberPath", value);
			}
		}

#endregion
	}
}
