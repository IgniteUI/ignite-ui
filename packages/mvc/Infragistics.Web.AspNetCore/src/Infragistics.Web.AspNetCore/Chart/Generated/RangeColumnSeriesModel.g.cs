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
	///class describing range column series object.
	///</summary>
	public partial class RangeColumnSeriesModel
		: HorizontalRangeCategorySeriesModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the x-radius of the ellipse that is used to round the corners of the column.
		///</summary>
		public Double? RadiusX
		{
			get
			{
				return GetDouble("radiusX");
			}
			set
			{
				SetDouble("radiusX", value);
			}
		}

		///<summary>
		///Gets or sets the y-radius of the ellipse that is used to round the corners of the column.
		///</summary>
		public Double? RadiusY
		{
			get
			{
				return GetDouble("radiusY");
			}
			set
			{
				SetDouble("radiusY", value);
			}
		}

#endregion
	}
}
