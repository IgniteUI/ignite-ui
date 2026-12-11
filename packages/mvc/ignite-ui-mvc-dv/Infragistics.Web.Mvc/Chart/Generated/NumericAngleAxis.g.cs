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
	///wrapper around NumericAngleAxisModel class
	///</summary>
	public partial class NumericAngleAxis<T>
		: NumericAxisBase<T, NumericAngleAxisModel, NumericAngleAxis<T>>
		where T : class
	{
		///<summary>
		///Indicates the angle in degress that the chart's 0th angle should be offset.
		///<para>This is a dependency property.</para>
		///</summary>
		public NumericAngleAxis<T> StartAngleOffset(Double startAngleOffset)
		{
			this.Model.StartAngleOffset = startAngleOffset;
			return (NumericAngleAxis<T>)this;
		}
	}
}
