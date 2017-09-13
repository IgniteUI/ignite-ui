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
	///wrapper around ItemToolTipLayerModel class
	///</summary>
	public partial class ItemToolTipLayer<T>
		: AnnotationLayer<T, ItemToolTipLayerModel, ItemToolTipLayer<T>>
		where T : class
	{
		///<summary>
		///Sets whether to use value interpolation when drawing the tooltips.
		///</summary>
		public ItemToolTipLayer<T> UseInterpolation(bool useInterpolation)
		{
			this.Model.UseInterpolation = useInterpolation;
			return (ItemToolTipLayer<T>)this;
		}
		///<summary>
		///Sets whether to skip past unknown values when searching for series values.
		///</summary>
		public ItemToolTipLayer<T> SkipUnknownValues(bool skipUnknownValues)
		{
			this.Model.SkipUnknownValues = skipUnknownValues;
			return (ItemToolTipLayer<T>)this;
		}
	}
}
