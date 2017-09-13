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
	///wrapper around CategoryItemHighlightLayerModel class
	///</summary>
	public partial class CategoryItemHighlightLayer<T>
		: AnnotationLayer<T, CategoryItemHighlightLayerModel, CategoryItemHighlightLayer<T>>
		where T : class
	{
		///<summary>
		///Sets whether to use value interpolation when drawing a line through the best value for the pointer position.
		///</summary>
		public CategoryItemHighlightLayer<T> UseInterpolation(bool useInterpolation)
		{
			this.Model.UseInterpolation = useInterpolation;
			return (CategoryItemHighlightLayer<T>)this;
		}
		///<summary>
		///Sets which type of highlight shape to use when highlighting items.
		///</summary>
		public CategoryItemHighlightLayer<T> HighlightType(CategoryItemHighlightType highlightType)
		{
			this.Model.HighlightType = highlightType;
			return (CategoryItemHighlightLayer<T>)this;
		}
		///<summary>
		///Sets the width to use for the highlight region if highlighting items in a grid aligned series (line, spline, etc), with a banded shape.
		///</summary>
		public CategoryItemHighlightLayer<T> BandHighlightWidth(Double bandHighlightWidth)
		{
			this.Model.BandHighlightWidth = bandHighlightWidth;
			return (CategoryItemHighlightLayer<T>)this;
		}
		///<summary>
		///Sets whether to skip unknown values when searching for series values.
		///</summary>
		public CategoryItemHighlightLayer<T> SkipUnknownValues(bool skipUnknownValues)
		{
			this.Model.SkipUnknownValues = skipUnknownValues;
			return (CategoryItemHighlightLayer<T>)this;
		}
	}
}
