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
	///wrapper around BubbleSeriesModel class
	///</summary>
	public partial class BubbleSeries<T>
		: ScatterBase<T, BubbleSeriesModel, BubbleSeries<T>>
		where T : class
	{
		///<summary>
		///Sets the radius mapping property for the current series object.
		///</summary>
		public BubbleSeries<T> RadiusMemberPath(string radiusMemberPath)
		{
			this.Model.RadiusMemberPath = radiusMemberPath;
			return (BubbleSeries<T>)this;
		}
		///<summary>
		///Sets the Label mapping property for the current series object.
		///</summary>
		public BubbleSeries<T> LabelMemberPath(string labelMemberPath)
		{
			this.Model.LabelMemberPath = labelMemberPath;
			return (BubbleSeries<T>)this;
		}
		///<summary>
		///Sets the fill mapping property for the current series object.
		///</summary>
		public BubbleSeries<T> FillMemberPath(string fillMemberPath)
		{
			this.Model.FillMemberPath = fillMemberPath;
			return (BubbleSeries<T>)this;
		}
	}
}
