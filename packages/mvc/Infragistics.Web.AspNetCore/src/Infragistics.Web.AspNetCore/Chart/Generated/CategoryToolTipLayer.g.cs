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
	///wrapper around CategoryToolTipLayerModel class
	///</summary>
	public partial class CategoryToolTipLayer<T>
		: AnnotationLayer<T, CategoryToolTipLayerModel, CategoryToolTipLayer<T>>
		where T : class
	{
		///<summary>
		///Sets the Axis to target this annotation to. If null, this annotation layer will not render content.
		///</summary>
		public CategoryToolTipLayer<T> TargetAxis(string targetAxis)
		{
			this.Model.TargetAxis = targetAxis;
			return (CategoryToolTipLayer<T>)this;
		}
		///<summary>
		///Sets whether to use value interpolation when drawing the tooltips.
		///</summary>
		public CategoryToolTipLayer<T> UseInterpolation(bool useInterpolation)
		{
			this.Model.UseInterpolation = useInterpolation;
			return (CategoryToolTipLayer<T>)this;
		}
	}
}
