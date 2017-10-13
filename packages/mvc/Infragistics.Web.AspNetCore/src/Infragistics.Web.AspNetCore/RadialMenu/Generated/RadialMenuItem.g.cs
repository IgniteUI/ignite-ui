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
	///wrapper around RadialMenuItemModel class
	///</summary>
	public partial class RadialMenuItem<T, M, A>
		: RadialMenuItemBase<T, M, A>
		where T : class
		where M : RadialMenuItemModel, new()
		where A : RadialMenuItem<T, M, A>
	{
		///<summary>
		///Returns or sets a boolean indicating if the RecentItem property is updated when a child item is clicked.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItem.AutoUpdateRecentItemProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.RadialMenuItem.RecentItem" />
		public A AutoUpdateRecentItem(bool autoUpdateRecentItem)
		{
			this.Model.AutoUpdateRecentItem = autoUpdateRecentItem;
			return (A)this;
		}
		///<summary>
		///Returns or sets an enumeration indicating where the child items are displayed.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItem.ChildItemPlacementProperty" />
		public A ChildItemPlacement(RadialMenuChildItemPlacement childItemPlacement)
		{
			this.Model.ChildItemPlacement = childItemPlacement;
			return (A)this;
		}
		///<summary>
		///Returns or sets a value indicating how the IsChecked property may be changed.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItem.CheckBehaviorProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.RadialMenuItem.IsChecked" />
		public A CheckBehavior(RadialMenuCheckBehavior checkBehavior)
		{
			this.Model.CheckBehavior = checkBehavior;
			return (A)this;
		}
		///<summary>
		///Returns or sets a boolean indicating if the item is displayed as checked.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItem.IsCheckedProperty" />
		public A IsChecked(bool isChecked)
		{
			this.Model.IsChecked = isChecked;
			return (A)this;
		}
		///<summary>
		///Returns or sets the name used to identify which RadioButton type items will be grouped together when determining the item to uncheck when the item is checked.
		///</summary>
		///<seealso cref="P:Infragistics.Controls.Menus.RadialMenuItem.CheckBehavior" />
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItem.GroupNameProperty" />
		public A GroupName(string groupName)
		{
			this.Model.GroupName = groupName;
			return (A)this;
		}
		///<summary>
		///Returns or sets the uri of the image for the item.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItem.IconUriProperty" />
		public A IconUri(string iconUri)
		{
			this.Model.IconUri = iconUri;
			return (A)this;
		}
	}
}
