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
	///wrapper around CrosshairLayerModel class
	///</summary>
	public partial class CrosshairLayer<T>
		: AnnotationLayer<T, CrosshairLayerModel, CrosshairLayer<T>>
		where T : class
	{
		///<summary>
		///Sets whether to use value interpolation when drawing a line through the best value for the cursor position.
		///</summary>
		public CrosshairLayer<T> UseInterpolation(bool useInterpolation)
		{
			this.Model.UseInterpolation = useInterpolation;
			return (CrosshairLayer<T>)this;
		}
		///<summary>
		///Sets whether to display the vertical line.
		///</summary>
		public CrosshairLayer<T> VerticalLineVisibility(Visibility verticalLineVisibility)
		{
			this.Model.VerticalLineVisibility = verticalLineVisibility;
			return (CrosshairLayer<T>)this;
		}
		///<summary>
		///Sets whether to display the horizontal line.
		///</summary>
		public CrosshairLayer<T> HorizontalLineVisibility(Visibility horizontalLineVisibility)
		{
			this.Model.HorizontalLineVisibility = horizontalLineVisibility;
			return (CrosshairLayer<T>)this;
		}
		///<summary>
		///Sets whether to skip unknown values when searching for series values.
		///</summary>
		public CrosshairLayer<T> SkipUnknownValues(bool skipUnknownValues)
		{
			this.Model.SkipUnknownValues = skipUnknownValues;
			return (CrosshairLayer<T>)this;
		}
	}
}
