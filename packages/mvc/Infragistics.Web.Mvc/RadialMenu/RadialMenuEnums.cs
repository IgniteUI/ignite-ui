using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Enumeration used to define where the child items of a radial menu item are positioned relative to the parent.
	/// </summary>
	public enum RadialMenuChildItemPlacement
	{
		/// <summary>
		/// The Items are displayed within a separate level that is accessed by clicking on the button in the outer ring of the radial menu for the parent.
		/// </summary>
		AsChildren,

		/// <summary>
		/// The items are displayed as siblings of the parent as long as the IsChecked of the item is set to true.
		/// </summary>
		AsSiblingsWhenChecked,

		/// <summary>
		/// The child items are not displayed.
		/// </summary>
		None,
	}

	/// <summary>
	/// Enumeration used to define whether how the item's IsChecked state may be changed.
	/// </summary>
	public enum RadialMenuCheckBehavior
	{
		/// <summary>
		/// The item is not checkable
		/// </summary>
		None,

		/// <summary>
		/// The item is checkable and may be independantly checked or unchecked without affecting other items. 
		/// </summary>
		CheckBox,

		/// <summary>
		/// The item is checkable. Only 1 item from the items with the same GroupName may be checked at a time and the checked item may not be unchecked.
		/// </summary>
		RadioButton,

		/// <summary>
		/// The item is checkable. Only 1 item from the items with the same GroupName may be checked at a time and the checked item may not be checked allowing all items to be unchecked.
		/// </summary>
		RadioButtonAllowAllUp,
	}
}