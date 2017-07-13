using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Wrapper around the RadialMenuModel class
	/// </summary>
	public partial class RadialMenu<T>
		where T : class
	{
		#region Members
		HtmlHelper _helper;
		#endregion

		private RadialMenuModel _model = new RadialMenuModel();
		/// <summary>
		/// The model to use to store configuration data.
		/// </summary>
		public RadialMenuModel Model { get { return _model; } }

		#region Constructors
		/// <summary>
		/// Initializes a new instance of the <see cref="T:RadialMenu"/> class.
		/// </summary>
		/// <param name="helper">The helper.</param>
		public RadialMenu(HtmlHelper helper)
			: base()
		{
			this._helper = helper;
		}
		#endregion

		/// <summary>
		/// <see cref="RadialMenuModel.ID"/>
		/// </summary>
		/// <param name="id">The id.</param>
		/// <returns>self</returns>
		public RadialMenu<T> ID(string id)
		{
			this.Model.ID = id;
			return this;
		}

        /// <summary>
        /// Set HtmlAttributes to the HTML div element
        /// </summary>
        /// <param name="htmlAttributes">Dictionary of HTML attributes</param>
        /// <returns></returns>
		public RadialMenu<T> HtmlAttributes(IDictionary<string, object> htmlAttributes)
        {
            this.Model.HtmlAttributes = htmlAttributes;
            return this;
        }

		/// <summary>
		/// <see cref="ChartModelBase.Width"/>.
		/// </summary>
		/// <param name="width">The width.</param>
		/// <returns>self</returns>
		public RadialMenu<T> Width(string width)
		{
			this.Model.Width = width;
			return this;
		}

		/// <summary>
		/// <see cref="ChartModelBase.Height"/>.
		/// </summary>
		/// <param name="height">The height.</param>
		/// <returns>self</returns>
		public RadialMenu<T> Height(string height)
		{
			this.Model.Height = height;
			return this;
		}

		/// <summary>
		/// Sets the name of the child item whose children should be displayed.
		/// </summary>
		/// <param name="itemName">The name of the child item whose children should be displayed.</param>
		public RadialMenu<T> CurrentOpenMenuItemName(string itemName)
		{
			this.Model.CurrentOpenMenuItemName = itemName;
			return this;
		}

		/// <summary>
		/// Builds items for the menu.
		/// </summary>
		/// <param name="builder">The builder</param>
		/// <returns>self</returns>
		public RadialMenu<T> Items(Action<RadialMenuItemBuilder<T>> builder)
		{
			var b = new RadialMenuItemBuilder<T>();
			builder(b);
			Model.Items = b.Items;
			return this;
		}

		/// <summary>
		/// <see cref="ModelWidgetBase.ClientEvents"/>
		/// </summary>
		/// <param name="events">Dictionary of radialmenu events</param>
		/// <returns></returns>
		public RadialMenu<T> ClientEvents(Dictionary<string, string> events)
		{
			this.Model.ClientEvents = events;
			return this;
		}

		#region Render
		/// <summary>
		/// Render the gauge widget with the accumulated model changes in the wrapper.
		/// </summary>
		/// <returns>Html String</returns>
		public MvcHtmlString Render()
		{
			return MvcHtmlString.Create(new RadialMenuRenderer(this._helper, this.Model).Render());
		}
		#endregion
	}
}