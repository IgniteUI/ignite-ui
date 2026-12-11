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
	///wrapper around CategoryHighlightLayerModel class
	///</summary>
	public partial class CategoryHighlightLayer<T>
		: AnnotationLayer<T, CategoryHighlightLayerModel, CategoryHighlightLayer<T>>
		where T : class
	{
		///<summary>
		///Sets the axis to target this annotation to. If null, this annotation targets all category axes simultaneously.
		///</summary>
		public CategoryHighlightLayer<T> TargetAxis(string targetAxis)
		{
			this.Model.TargetAxis = targetAxis;
			return (CategoryHighlightLayer<T>)this;
		}
		///<summary>
		///Sets whether to use value interpolation when drawing a line through the best value for the pointer position.
		///</summary>
		public CategoryHighlightLayer<T> UseInterpolation(bool useInterpolation)
		{
			this.Model.UseInterpolation = useInterpolation;
			return (CategoryHighlightLayer<T>)this;
		}
		///<summary>
		///Sets the width to use for the highlight region if drawing a band rather than filling a category.
		///</summary>
		public CategoryHighlightLayer<T> BandHighlightWidth(Double bandHighlightWidth)
		{
			this.Model.BandHighlightWidth = bandHighlightWidth;
			return (CategoryHighlightLayer<T>)this;
		}
	}
}
