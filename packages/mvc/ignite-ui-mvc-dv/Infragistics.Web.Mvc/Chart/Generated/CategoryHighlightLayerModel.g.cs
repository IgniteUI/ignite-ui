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
	///class describing category highlight layer object.
	///</summary>
	public partial class CategoryHighlightLayerModel
		: AnnotationLayerModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the axis to target this annotation to. If null, this annotation targets all category axes simultaneously.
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
		///Gets or sets whether to use value interpolation when drawing a line through the best value for the pointer position.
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
		///Gets or sets the width to use for the highlight region if drawing a band rather than filling a category.
		///</summary>
		public Double? BandHighlightWidth
		{
			get
			{
				return GetDouble("bandHighlightWidth");
			}
			set
			{
				SetDouble("bandHighlightWidth", value);
			}
		}

#endregion
	}
}
