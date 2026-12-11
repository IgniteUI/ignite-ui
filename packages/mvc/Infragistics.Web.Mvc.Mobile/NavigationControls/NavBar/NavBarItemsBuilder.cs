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
	#region Filtering_menuItemsBuilder
	/// <summary>
	/// helper class to allow usage of Lambda expressions in order to build the NavBar Items collection in the MVC View
	/// </summary>
	public class NavBarItemsBuilder : ICollection<NavBarItem>
	{
		#region Members
		private List<NavBarItem> _navItems = new List<NavBarItem>();
		#endregion

		#region NavItems
		/// <summary>
		/// List of sorted fields
		/// </summary>
		public List<NavBarItem> NavItems
		{
			get
			{
				return this._navItems;
			}
		}
		#endregion // NavItems

		#region  Chained Methods
		/// <summary>
		/// returns an object of NavBarItemWrapper which can be chained
		/// </summary>
		/// <returns></returns>
		public NavBarItemWrapper NavBarItem()
		{
			var menuItem = new NavBarItemWrapper();
			_navItems.Add(menuItem.NavBarItem);
			return menuItem;
		}

		#endregion

		#region overrides
		/// <summary>
		/// 
		/// </summary>
		/// <returns></returns>
		public IEnumerator<NavBarItem> GetEnumerator()
		{
			return _navItems.GetEnumerator();
		}

		/// <summary>
		/// 
		/// </summary>
		/// <returns></returns>
		IEnumerator IEnumerable.GetEnumerator()
		{
			return _navItems.GetEnumerator();
		}

		/// <summary>
		/// 
		/// </summary>
		/// <param name="s"></param>
		void ICollection<NavBarItem>.Add(NavBarItem s)
		{
			_navItems.Add(s);
		}

		/// <summary>
		/// 
		/// </summary>
		void ICollection<NavBarItem>.Clear()
		{
			_navItems.Clear();
		}

		/// <summary>
		/// 
		/// </summary>
		/// <param name="s"></param>
		/// <returns></returns>
		bool ICollection<NavBarItem>.Remove(NavBarItem s)
		{
			return _navItems.Remove(s);
		}

		/// <summary>
		/// 
		/// </summary>
		bool ICollection<NavBarItem>.IsReadOnly
		{
			get
			{

				return false;

			}
		}

		/// <summary>
		/// 
		/// </summary>
		int ICollection<NavBarItem>.Count
		{
			get
			{
				return _navItems.Count;
			}
		}

		/// <summary>
		/// 
		/// </summary>
		/// <param name="s"></param>
		/// <returns></returns>
		bool ICollection<NavBarItem>.Contains(NavBarItem s)
		{
			return _navItems.Contains(s);
		}

		/// <summary>
		/// 
		/// </summary>
		/// <param name="array"></param>
		/// <param name="arrayIndex"></param>
		void ICollection<NavBarItem>.CopyTo(NavBarItem[] array, int arrayIndex)
		{
			_navItems.CopyTo(array, arrayIndex);
		}
		#endregion //overrides
	}
	#endregion //NavBarItemsBuilder
}