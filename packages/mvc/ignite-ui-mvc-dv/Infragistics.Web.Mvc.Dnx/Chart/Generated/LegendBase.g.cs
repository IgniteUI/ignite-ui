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
	///wrapper around LegendBaseModel class
	///</summary>
	public abstract partial class LegendBase<T, M, A>
		where T : class
		where M : LegendBaseModel, new()
		where A : LegendBase<T, M, A>
	{
		public A LegendItemsListStyle(string legendItemsListStyle)
		{
			this.Model.LegendItemsListStyle = legendItemsListStyle;
			return (A)this;
		}
		public A LegendItemStyle(string legendItemStyle)
		{
			this.Model.LegendItemStyle = legendItemStyle;
			return (A)this;
		}
		public A LegendItemBadgeStyle(string legendItemBadgeStyle)
		{
			this.Model.LegendItemBadgeStyle = legendItemBadgeStyle;
			return (A)this;
		}
		public A LegendItemTextStyle(string legendItemTextStyle)
		{
			this.Model.LegendItemTextStyle = legendItemTextStyle;
			return (A)this;
		}
	}
}
