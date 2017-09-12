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
	///class describing item tool tip layer object.
	///</summary>
	public partial class ItemToolTipLayerModel
		: AnnotationLayerModel
	{
#region Public Properties
		///<summary>
		///Gets or sets whether to use value interpolation when drawing the tooltips.
		///</summary>
		public bool? UseInterpolation
		{
			get
			{
				return GetBool("useInterpolation");
			}
			set
			{
				SetBool("useInterpolation", value);
			}
		}

		///<summary>
		///Gets or sets whether to skip past unknown values when searching for series values.
		///</summary>
		public bool? SkipUnknownValues
		{
			get
			{
				return GetBool("skipUnknownValues");
			}
			set
			{
				SetBool("skipUnknownValues", value);
			}
		}

#endregion
	}
}
