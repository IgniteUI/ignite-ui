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
	///class describing geographic scatter area series object.
	///</summary>
	public partial class GeographicScatterAreaSeriesModel
		: GeographicXYTriangulatingSeriesModel
	{
#region Public Properties
		///<summary>
		///The name of the property on each data item containing a numeric value which can be converted to a color by the ColorScale.
		///</summary>
		public string ColorMemberPath
		{
			get
			{
				return GetString("colorMemberPath");
			}
			set
			{
				SetString("colorMemberPath", value);
			}
		}

#endregion
	}
}
