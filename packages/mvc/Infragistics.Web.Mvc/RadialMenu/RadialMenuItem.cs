using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Wrapper for the <see cref="RadialMenuItemModel"/>
	/// </summary>
	/// <typeparam name="T"></typeparam>
	public class RadialMenuItem<T> : 
		RadialMenuItem<T, RadialMenuItemModel, RadialMenuItem<T>>
		where T : class
	{
	}

	public abstract partial class RadialMenuItem<T,M,A>		
		: RadialMenuItemBase<T, M, A>
		where T : class
		where M : RadialMenuItemModel, new()
		where A : RadialMenuItem<T, M, A>
	{
		/// <summary>
		/// String used to identify that a property uses the corresponding property of the recent item.
		/// </summary>
		protected const string RecentItemBinding = "{RecentItem}";

		/// <summary>
		/// Sets the header/caption for the item
		/// </summary>
		/// <param name="header">The header/caption to be displayed within the item</param>
		public A Header(string header)
		{
			this.Model.Header = header;
			return (A)this;
		}

		/// <summary>
		/// Sets the name of the child item that represents the most recently interacted with child item.
		/// </summary>
		/// <param name="recentItemName">The name of the child that was most recently interacted with.</param>
		public A RecentItemName(string recentItemName)
		{
			this.Model.RecentItemName = recentItemName;
			return (A)this;
		}

		/// <summary>
		/// Binds the Header of the item to that of the RecentItem.
		/// </summary>
		public A BindRecentItemHeader()
		{
			this.Model.Header = RecentItemBinding;
			return (A)this;
		}

		/// <summary>
		/// Binds the IconUri of the item to that of the RecentItem.
		/// </summary>
		public A BindRecentItemIconUri()
		{
			this.Model.IconUri = RecentItemBinding;
			return (A)this;
		}

		/// <summary>
		/// Builds items for the menu.
		/// </summary>
		/// <param name="builder">The builder</param>
		/// <returns>self</returns>
		public A Items(Action<RadialMenuItemBuilder<T>> builder)
		{
			var b = new RadialMenuItemBuilder<T>();
			builder(b);
			Model.Items = b.Items;
			return (A)this;
		}
	}
}