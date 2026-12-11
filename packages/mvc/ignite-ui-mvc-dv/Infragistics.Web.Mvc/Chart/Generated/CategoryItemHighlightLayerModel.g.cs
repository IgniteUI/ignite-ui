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
	///class describing category item highlight layer object.
	///</summary>
	public partial class CategoryItemHighlightLayerModel
		: AnnotationLayerModel
	{
#region Public Properties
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
		///Gets or sets which type of highlight shape to use when highlighting items.
		///</summary>
		public CategoryItemHighlightType? HighlightType
		{
			get
			{
				return GetStringEnum<CategoryItemHighlightType>("highlightType");
			}
			set
			{
				this.SetCamelizedStringEnum("highlightType", value);
			}
		}

		///<summary>
		///Gets or sets the width to use for the highlight region if highlighting items in a grid aligned series (line, spline, etc), with a banded shape.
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

		///<summary>
		///Gets or sets whether to skip unknown values when searching for series values.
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
