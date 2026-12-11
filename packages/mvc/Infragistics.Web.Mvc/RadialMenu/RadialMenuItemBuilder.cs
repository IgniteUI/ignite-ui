using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Class that provides a fluent interface for defining the items of an igRadialMenu
	/// </summary>
	public class RadialMenuItemBuilder<T>
		where T : class
	{
		private List<RadialMenuItemBaseModel> _items = new List<RadialMenuItemBaseModel>();

		/// <summary>
		/// Gets the items that have been collected to add to radialmenu or radialmenu item.
		/// </summary>
		public List<RadialMenuItemBaseModel> Items
		{
			get
			{
				return _items;
			}
		}

		private TItem WithType<TItem, J>(string name)
			where TItem : RadialMenuItemBaseRoot<J>, new()
		{
			var item = new TItem();
			_items.Add(item.ItemModel);
			item.ItemModel.Name = name;
			return item;
		}

		/// <summary>
		/// Creates a color item to add to the radial menu.
		/// </summary>
		/// <param name="name">The unique name to associate with the item.</param>
		/// <returns>A wrapper to fluently build the item.</returns>
		public RadialMenuColorItem<T> ColorItem(string name)
		{
			return WithType<RadialMenuColorItem<T>, T>(name);
		}

		/// <summary>
		/// Creates a color well to add to the radial menu.
		/// </summary>
		/// <param name="name">The unique name to associate with the item.</param>
		/// <returns>A wrapper to fluently build the item.</returns>
		public RadialMenuColorWell<T> ColorWell(string name)
		{
			return WithType<RadialMenuColorWell<T>, T>(name);
		}

		/// <summary>
		/// Creates a color well to add to the radial menu.
		/// </summary>
		/// <returns>A wrapper to fluently build the item.</returns>
		public RadialMenuColorWell<T> ColorWell()
		{
			return WithType<RadialMenuColorWell<T>, T>(null);
		}

		/// <summary>
		/// Creates a regular item to add to the radial menu.
		/// </summary>
		/// <param name="name">The unique name to associate with the item.</param>
		/// <returns>A wrapper to fluently build the item.</returns>
		public RadialMenuItem<T> Item(string name)
		{
			return WithType<RadialMenuItem<T>, T>(name);
		}

		/// <summary>
		/// Creates a numeric item to add to the radial menu.
		/// </summary>
		/// <param name="name">The unique name to associate with the item.</param>
		/// <returns>A wrapper to fluently build the item.</returns>
		public RadialMenuNumericItem<T> NumericItem(string name)
		{
			return WithType<RadialMenuNumericItem<T>, T>(name);
		}

		/// <summary>
		/// Creates a numeric gauge to add to the radial menu.
		/// </summary>
		/// <param name="name">The unique name to associate with the item.</param>
		/// <returns>A wrapper to fluently build the item.</returns>
		public RadialMenuNumericGauge<T> NumericGauge(string name)
		{
			return WithType<RadialMenuNumericGauge<T>, T>(name);
		}
	}
}