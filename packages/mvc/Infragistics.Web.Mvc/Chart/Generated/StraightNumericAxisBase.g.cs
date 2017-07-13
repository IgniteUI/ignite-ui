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
	///wrapper around StraightNumericAxisBaseModel class
	///</summary>
	public abstract partial class StraightNumericAxisBase<T, M, A>
		: NumericAxisBase<T, M, A>
		where T : class
		where M : StraightNumericAxisBaseModel, new()
		where A : StraightNumericAxisBase<T, M, A>
	{
		///<summary>
		///Sets the axis scale mode.
		///</summary>
		public A ScaleMode(NumericScaleMode scaleMode)
		{
			this.Model.ScaleMode = scaleMode;
			return (A)this;
		}
	}
}
