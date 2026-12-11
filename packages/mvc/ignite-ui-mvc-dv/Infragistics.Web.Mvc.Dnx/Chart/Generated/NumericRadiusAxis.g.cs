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
	///wrapper around NumericRadiusAxisModel class
	///</summary>
	public partial class NumericRadiusAxis<T>
		: NumericAxisBase<T, NumericRadiusAxisModel, NumericRadiusAxis<T>>
		where T : class
	{
		///<summary>
		///Defines the percentage of the maximum radius extent to use as the maximum radius. Should be 
		///a value between 0.0 and 1.0.
		///<para>This is a dependency property.</para>
		///</summary>
		public NumericRadiusAxis<T> RadiusExtentScale(Double radiusExtentScale)
		{
			this.Model.RadiusExtentScale = radiusExtentScale;
			return (NumericRadiusAxis<T>)this;
		}
		///<summary>
		///Defines the percentage of the maximum radius extent to leave blank at the center of the chart. Should be 
		///a value between 0.0 and 1.0.
		///<para>This is a dependency property.</para>
		///</summary>
		public NumericRadiusAxis<T> InnerRadiusExtentScale(Double innerRadiusExtentScale)
		{
			this.Model.InnerRadiusExtentScale = innerRadiusExtentScale;
			return (NumericRadiusAxis<T>)this;
		}
	}
}
