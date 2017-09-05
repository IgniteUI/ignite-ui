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
	///class describing legend base object.
	///</summary>
	public abstract partial class LegendBaseModel
	{
#region Public Properties
		public string LegendItemsListStyle
		{
			get
			{
				return GetString("legendItemsListStyle");
			}
			set
			{
				SetString("legendItemsListStyle", value);
			}
		}

		public string LegendItemStyle
		{
			get
			{
				return GetString("legendItemStyle");
			}
			set
			{
				SetString("legendItemStyle", value);
			}
		}

		public string LegendItemBadgeStyle
		{
			get
			{
				return GetString("legendItemBadgeStyle");
			}
			set
			{
				SetString("legendItemBadgeStyle", value);
			}
		}

		public string LegendItemTextStyle
		{
			get
			{
				return GetString("legendItemTextStyle");
			}
			set
			{
				SetString("legendItemTextStyle", value);
			}
		}

#endregion
	}
}
