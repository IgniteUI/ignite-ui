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
	///wrapper around ContourLineSeriesModel class
	///</summary>
	public partial class ContourLineSeries<T>
		: XYTriangulatingSeries<T, ContourLineSeriesModel, ContourLineSeries<T>>
		where T : class
	{
		///<summary>
		///The name of the property from which to retrieve the numeric values from the ItemsSource items.
		///</summary>
		public ContourLineSeries<T> ValueMemberPath(string valueMemberPath)
		{
			this.Model.ValueMemberPath = valueMemberPath;
			return (ContourLineSeries<T>)this;
		}
	}
}
