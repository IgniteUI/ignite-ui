#region using
using System;
using System.Web.Mvc;
using System.Text;
using System.Web.Routing;
using System.Collections;
using System.Collections.Generic;
#endregion

namespace Infragistics.Web.Mvc.Mobile
{
	/// <summary>
	/// Wrapper for <see cref="Infragistics.Web.Mvc.Mobile.NavBarModel"/> model.
	/// </summary>
	public class NavBarWrapper
	{
		#region Members
		private HtmlHelper _helper;
		#endregion // Members

		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public NavBarModel Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="helper"></param>
		public NavBarWrapper(HtmlHelper helper)
		{
			this._helper = helper;
			this.Model = new NavBarModel();
		}
		#endregion //Constructor

		#region Setters (Chaining)
		/// <summary>
		/// Gets/sets the ID of the NavBar model
		/// </summary>
		/// <param name="id"></param>
		/// <returns></returns>
		public NavBarWrapper ID(string id)
		{
			this.Model.ID = id;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.Theme"/>
		/// </summary>
		/// <param name="theme"></param>
		/// <returns></returns>
		public NavBarWrapper Theme(string theme)
		{
			this.Model.Theme = theme;
			return this;
		}

		/// <summary>
		/// <see cref="NavBarModel.IconPosition"/>
		/// </summary>
		/// <param name="iconPosition"></param>
		/// <returns></returns>
		public NavBarWrapper IconPosition(string iconPosition)
		{
			this.Model.IconPosition = iconPosition;
			return this;
		}

		/// <summary>
		/// Creates a list of menu items for this select menu
		/// </summary>
		/// <param name="itemsBuilder"></param>
		/// <returns></returns>
		public NavBarWrapper Items(Action<NavBarItemsBuilder> itemsBuilder)
		{
			var b = new NavBarItemsBuilder();
			itemsBuilder(b);
			this.Model.Items = b.NavItems;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.HtmlAttributes"/>
		/// </summary>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public NavBarWrapper HtmlAttributes(IDictionary<string, object> htmlAttributes)
		{
			this.Model.HtmlAttributes = htmlAttributes;
			return this;
		}

        #region Introduced in JQM 1.4
        /// <summary>
        /// Gets/sets whether to use the default values for all options of the widget.Property introduced in JQM 1.4.
        /// </summary>
        /// <param name="defaults"></param>
        public NavBarWrapper Defaults(bool? defaults)
        {
            this.Model.Defaults = defaults;
            return this;
        }
        #endregion

		#endregion //Setters (Chaining)

		#region Public Methods
		/// <summary>
		/// Render the NavBar widget with the accumulated model changes in the wrapper.
		/// </summary>
		/// <returns></returns>
		public MvcHtmlString Render()
		{
			return MvcHtmlString.Create(new MobileNavBarRenderer(this._helper, this.Model).Render());
		}
		#endregion // Public Methods
	}
}