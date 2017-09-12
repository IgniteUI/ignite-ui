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
	///wrapper around RadialBaseModel class
	///</summary>
	public abstract partial class RadialBase<T, M, A>
		: MarkerSeries<T, M, A>
		where T : class
		where M : RadialBaseModel, new()
		where A : RadialBase<T, M, A>
	{
		///<summary>
		///Gets the effective angle axis for the current series object.
		///</summary>
		public A AngleAxis(string angleAxis)
		{
			this.Model.AngleAxis = angleAxis;
			return (A)this;
		}
		///<summary>
		///Gets the effective value axis for the current series object.
		///</summary>
		public A ValueAxis(string valueAxis)
		{
			this.Model.ValueAxis = valueAxis;
			return (A)this;
		}
		///<summary>
		///Sets whether to clip the series to the bounds.
		///</summary>
		///<remarks>
		///Setting this property to true will decrease chart performance.
		///</remarks>
		public A ClipSeriesToBounds(bool clipSeriesToBounds)
		{
			this.Model.ClipSeriesToBounds = clipSeriesToBounds;
			return (A)this;
		}
	}
}
