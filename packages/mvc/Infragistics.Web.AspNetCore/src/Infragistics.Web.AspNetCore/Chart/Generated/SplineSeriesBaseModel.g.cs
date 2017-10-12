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
	///class describing splineseries base object.
	///</summary>
	public abstract partial class SplineSeriesBaseModel
		: HorizontalAnchoredCategorySeriesModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the type of spline to be rendered.
		///</summary>
		public SplineType? SplineType
		{
			get
			{
				return GetStringEnum<SplineType>("splineType");
			}
			set
			{
				this.SetCamelizedStringEnum("splineType", value);
			}
		}

#endregion
	}
}
