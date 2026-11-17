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
	///class describing category tool tip layer object.
	///</summary>
	public partial class CategoryToolTipLayerModel
		: AnnotationLayerModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the Axis to target this annotation to. If null, this annotation layer will not render content.
		///</summary>
		public string TargetAxis
		{
			get
			{
				return GetString("targetAxis");
			}
			set
			{
				SetString("targetAxis", value);
			}
		}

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

#endregion
	}
}
