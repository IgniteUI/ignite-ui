#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Collections;
using System.Web;
using System.Linq.Expressions;
#endregion //usings

namespace Infragistics.Web.Mvc.Mobile
{
	#region SelectMenuItemsBuilder
	/// <summary>
	/// helper class to allow usage of Lambda expressions in order to build the SelectMenu Items collection in the MVC View
	/// </summary>
	public class SelectMenuItemsBuilder : ICollection<SelectMenuItem>
	{
		#region Members
		private List<SelectMenuItem> _menuItems = new List<SelectMenuItem>();
		#endregion

		#region MenuItems
		/// <summary>
		/// List of sorted fields
		/// </summary>
		public List<SelectMenuItem> MenuItems
		{
			get
			{
				return this._menuItems;
			}
		}
		#endregion // MenuItems

		#region  Chained Methods
		/// <summary>
		/// Returns an object of SelectMenuItemWrapper which holds a SelectMenuItem that can be chained
		/// </summary>
		/// <returns></returns>
		public SelectMenuItemWrapper MenuItem()
		{
			var menuItem = new SelectMenuItemWrapper();
			_menuItems.Add(menuItem.MenuItem);
			return menuItem;
		}

		/// <summary>
		/// Returns an object of SelectMenuItemPlaceholderWrapper which holds a SelectMenuitemPlaceholder that can be chained
		/// </summary>
		/// <returns></returns>
		public SelectMenuItemPlaceholderWrapper PlaceHolderItem()
		{
			var menuItem = new SelectMenuItemPlaceholderWrapper();
			menuItem.Placeholder = new SelectMenuItemPlaceholder();
			_menuItems.Add(menuItem.Placeholder);
			return menuItem;
		}

		/// <summary>
		/// Returns an object of SelectMenuGroupOptionWrapper which holds a SelectMenuGroupOption that can be chained
		/// </summary>
		/// <returns></returns>
		public SelectMenuGroupOptionWrapper GroupItem()
		{
			var menuItem = new SelectMenuGroupOptionWrapper();
			menuItem.GroupOption = new SelectMenuGroupOption();
			_menuItems.Add(menuItem.GroupOption);
			return menuItem;
		}

		#endregion

		#region overrides
		/// <summary>
		/// 
		/// </summary>
		/// <returns></returns>
		public IEnumerator<SelectMenuItem> GetEnumerator()
		{
			return _menuItems.GetEnumerator();
		}

		/// <summary>
		/// 
		/// </summary>
		/// <returns></returns>
		IEnumerator IEnumerable.GetEnumerator()
		{
			return _menuItems.GetEnumerator();
		}

		/// <summary>
		/// 
		/// </summary>
		/// <param name="s"></param>
		void ICollection<SelectMenuItem>.Add(SelectMenuItem s)
		{
			_menuItems.Add(s);
		}

		/// <summary>
		/// 
		/// </summary>
		void ICollection<SelectMenuItem>.Clear()
		{
			_menuItems.Clear();
		}

		/// <summary>
		/// 
		/// </summary>
		/// <param name="s"></param>
		/// <returns></returns>
		bool ICollection<SelectMenuItem>.Remove(SelectMenuItem s)
		{
			return _menuItems.Remove(s);
		}

		/// <summary>
		/// 
		/// </summary>
		bool ICollection<SelectMenuItem>.IsReadOnly
		{
			get
			{

				return false;

			}
		}

		/// <summary>
		/// 
		/// </summary>
		int ICollection<SelectMenuItem>.Count
		{
			get
			{
				return _menuItems.Count;
			}
		}

		/// <summary>
		/// 
		/// </summary>
		/// <param name="s"></param>
		/// <returns></returns>
		bool ICollection<SelectMenuItem>.Contains(SelectMenuItem s)
		{
			return _menuItems.Contains(s);
		}

		/// <summary>
		/// 
		/// </summary>
		/// <param name="array"></param>
		/// <param name="arrayIndex"></param>
		void ICollection<SelectMenuItem>.CopyTo(SelectMenuItem[] array, int arrayIndex)
		{
			_menuItems.CopyTo(array, arrayIndex);
		}
		#endregion //overrides
	}
	#endregion //SelectMenuItemsBuilder
}