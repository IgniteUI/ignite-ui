using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Base class for a wrapper for configuring a radial menu item with a fluent interface.
	/// </summary>
	/// <typeparam name="T">The type of the items in the data source.</typeparam>
	public abstract class RadialMenuItemBaseRoot<T>
	{
		/// <summary>
		/// The model for storing configuration information for the item.
		/// </summary>
		public abstract RadialMenuItemBaseModel ItemModel { get; }
	}

	/// <summary>
	/// A wrapper for configuring an item for the igRadialMenu
	/// </summary>
	public partial class RadialMenuItemBase<T, M, A>
		: RadialMenuItemBaseRoot<T>
		where T : class
		where M : RadialMenuItemBaseModel, new()
		where A : RadialMenuItemBase<T, M, A>
	{
		/// <summary>
		/// The model for storing configuration information for the item.
		/// </summary>
		public override RadialMenuItemBaseModel ItemModel
		{
			get
			{
				return Model;
			}
		}

		private M _model = new M();

		/// <summary>
		/// The model for storing configuration information for the item.
		/// </summary>
		public M Model { get { return _model; } }

		/// <summary>
		/// <see cref="ModelWidgetBase.ClientEvents"/>
		/// </summary>
		/// <param name="events">Dictionary of radialmenu item events</param>
		/// <returns></returns>
		public A ClientEvents(Dictionary<string, string> events)
		{
			this.Model.ClientEvents = events;
			return (A)this;
		}
	}
}