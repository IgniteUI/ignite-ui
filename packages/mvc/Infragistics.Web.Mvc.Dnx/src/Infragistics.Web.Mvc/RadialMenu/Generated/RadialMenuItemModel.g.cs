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
	///class describing radial menu item object.
	///</summary>
	public partial class RadialMenuItemModel
		: RadialMenuItemBaseModel
	{
#region Public Properties
		///<summary>
		///Returns or sets a boolean indicating if the RecentItem property is updated when a child item is clicked.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItem.AutoUpdateRecentItemProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.RadialMenuItem.RecentItem" />
		public bool? AutoUpdateRecentItem
		{
			get
			{
				return GetBool("autoUpdateRecentItem");
			}
			set
			{
				SetBool("autoUpdateRecentItem", value);
			}
		}

		///<summary>
		///Returns or sets an enumeration indicating where the child items are displayed.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItem.ChildItemPlacementProperty" />
		public RadialMenuChildItemPlacement? ChildItemPlacement
		{
			get
			{
				return GetStringEnum<RadialMenuChildItemPlacement>("childItemPlacement");
			}
			set
			{
				this.SetCamelizedStringEnum("childItemPlacement", value);
			}
		}

		///<summary>
		///Returns or sets a value indicating how the IsChecked property may be changed.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItem.CheckBehaviorProperty" />
		///<seealso cref="P:Infragistics.Controls.Menus.RadialMenuItem.IsChecked" />
		public RadialMenuCheckBehavior? CheckBehavior
		{
			get
			{
				return GetStringEnum<RadialMenuCheckBehavior>("checkBehavior");
			}
			set
			{
				this.SetCamelizedStringEnum("checkBehavior", value);
			}
		}

		///<summary>
		///Returns or sets a boolean indicating if the item is displayed as checked.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItem.IsCheckedProperty" />
		public bool? IsChecked
		{
			get
			{
				return GetBool("isChecked");
			}
			set
			{
				SetBool("isChecked", value);
			}
		}

		///<summary>
		///Returns or sets the name used to identify which RadioButton type items will be grouped together when determining the item to uncheck when the item is checked.
		///</summary>
		///<seealso cref="P:Infragistics.Controls.Menus.RadialMenuItem.CheckBehavior" />
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItem.GroupNameProperty" />
		public string GroupName
		{
			get
			{
				return GetString("groupName");
			}
			set
			{
				SetString("groupName", value);
			}
		}

		///<summary>
		///Returns or sets the uri of the image for the item.
		///</summary>
		///<seealso cref="F:Infragistics.Controls.Menus.RadialMenuItem.IconUriProperty" />
		public string IconUri
		{
			get
			{
				return GetString("iconUri");
			}
			set
			{
				SetString("iconUri", value);
			}
		}

#endregion
	}
}
