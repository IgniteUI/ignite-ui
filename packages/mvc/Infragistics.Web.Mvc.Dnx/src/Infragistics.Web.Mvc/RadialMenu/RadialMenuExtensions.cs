using System;
using System.Collections.Generic;
using System.Linq;

using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Html;

namespace Infragistics.Web.Mvc
{
	public partial class InfragisticsSuite<TModel>
	{
		#region Private Methods
		/// <summary>
		/// Setup main properties of the radial menu
		/// </summary>
		/// <param name="RadialMenuModel">The radial menu model</param>
		/// <returns></returns>
		private HtmlString SetupRadialMenu(RadialMenuModel RadialMenuModel)
		{
			RadialMenuRenderer renderer = new RadialMenuRenderer(this.Helper, RadialMenuModel);
			return new HtmlString(renderer.Render());
		}
		#endregion

		#region HtmlString helpers
		/// <summary>
		/// Accepts a model class and returns a string that will be rendered in the view.
		/// </summary>
		/// <param name="id">Id of the radial menu model</param>
		/// <param name="RadialMenu">The radial menu model</param>
		/// <returns></returns>
		public HtmlString RadialMenu(string id, RadialMenuModel RadialMenu)
		{
			if (id == null)
				throw new System.ArgumentNullException("id");

			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

			if (RadialMenu == null)
				throw new System.ArgumentNullException("RadialMenu");

			RadialMenu.ID = id;
			return SetupRadialMenu(RadialMenu);
		}

		/// <summary>
		/// Accepts a model class and a dictionary of HTML attributes and returns a string that will be rendered in the view.
		/// </summary>
		/// <param name="RadialMenu">The radial menu model</param>
		/// <param name="htmlAttributes">Dictionary of HTML attributes</param>
		/// <returns></returns>
		public HtmlString RadialMenu(RadialMenuModel RadialMenu, IDictionary<string, object> htmlAttributes)
		{
			if (RadialMenu == null)
				throw new System.ArgumentNullException("RadialMenu");

			RadialMenu.HtmlAttributes = htmlAttributes;
			return this.SetupRadialMenu(RadialMenu);
		}

		/// <summary>
		/// Accepts a model class and HTML attributes and returns a string that will be rendered in the view.
		/// </summary>
		/// <param name="RadialMenu">The radial menu model</param>
		/// <param name="htmlAttributes">HTML attributes</param>
		/// <returns></returns>
		public HtmlString RadialMenu(RadialMenuModel RadialMenu, object htmlAttributes)
		{
			if (RadialMenu == null)
				throw new System.ArgumentNullException("RadialMenu");

			RadialMenu.HtmlAttributes = htmlAttributes as IDictionary<string, object>;
			return this.SetupRadialMenu(RadialMenu);
		}

		/// <summary>
		/// Accepts a model class, id and dictionary of HTML attributes and returns a string that will be rendered in the view.
		/// </summary>
		/// <param name="id">Id of the radial menu model</param>
		/// <param name="RadialMenu">The radial menu model</param>
		/// <param name="htmlAttributes">Dictionary of HTML attributes</param>
		/// <returns></returns>
		public HtmlString RadialMenu(string id, RadialMenuModel RadialMenu, IDictionary<string, object> htmlAttributes)
		{
			if (id == null)
				throw new System.ArgumentNullException("id");

			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

			if (RadialMenu == null)
				throw new System.ArgumentNullException("RadialMenu");

			RadialMenu.ID = id;
			RadialMenu.HtmlAttributes = htmlAttributes;
			return this.SetupRadialMenu(RadialMenu);
		}

		/// <summary>
		/// Accepts a model class, id and HTML attributes and returns a string that will be rendered in the view.
		/// </summary>
		/// <param name="id">Id of the radial menu model</param>
		/// <param name="RadialMenu">The radial menu model</param>
		/// <param name="htmlAttributes">HTML attributes</param>
		/// <returns></returns>
		public HtmlString RadialMenu(string id, RadialMenuModel RadialMenu, object htmlAttributes)
		{
			if (id == null)
				throw new System.ArgumentNullException("id");

			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

			if (RadialMenu == null)
				throw new System.ArgumentNullException("RadialMenu");

			RadialMenu.ID = id;
			RadialMenu.HtmlAttributes = htmlAttributes as IDictionary<string, object>;
			return this.SetupRadialMenu(RadialMenu);
		}
		#endregion

		#region RadialMenu<T> helpers
		/// <summary>
		/// Creates a radial menu using a fluent interface.
		/// </summary>
		/// <typeparam name="T">RadialMenu</typeparam>
		/// <returns>The radial menu wrapper.</returns>
		public RadialMenu<T> RadialMenu<T>()
			 where T : class
		{
			return new RadialMenu<T>(this.Helper);
		}

		/// <summary>
		/// Creates a radial menu using a fluent interface.
		/// </summary>
		/// <typeparam name="T">RadialMenu</typeparam>
		/// <param name="htmlAttributes">Dictionary of HTML attributes</param>
		/// <returns>The radial menu wrapper.</returns>
		public RadialMenu<T> RadialMenu<T>(IDictionary<string, object> htmlAttributes)
			 where T : class
		{
			return new RadialMenu<T>(this.Helper).HtmlAttributes(htmlAttributes);
		}

		/// <summary>
		/// Creates a radial menu using a fluent interface.
		/// </summary>
		/// <typeparam name="T">RadialMenu</typeparam>
		/// <param name="htmlAttributes">HTML attributes</param>
		/// <returns>The data chart wrapper.</returns>
		public RadialMenu<T> RadialMenu<T>(object htmlAttributes)
			 where T : class
		{
			return new RadialMenu<T>(this.Helper).HtmlAttributes(htmlAttributes as IDictionary<string, object>);
		}


		/// <summary>
		/// Creates a radial menu using a fluent interface.
		/// </summary>
		/// <returns>The radial menu wrapper.</returns>
		public RadialMenu<object> RadialMenu()
		{
			return new RadialMenu<object>(this.Helper);
		}

		/// <summary>
		/// Creates a radial menu using a fluent interface.
		/// </summary>
		/// <param name="htmlAttributes">Dictionary of HTML attributes</param>
		/// <returns>The radial menu wrapper.</returns>
		public RadialMenu<object> RadialMenu(IDictionary<string, object> htmlAttributes)
		{
			return new RadialMenu<object>(this.Helper).HtmlAttributes(htmlAttributes);
		}

		/// <summary>
		/// Creates a radial menu using a fluent interface.
		/// </summary>
		/// <param name="htmlAttributes">HTML attributes</param>
		/// <returns>The data chart wrapper.</returns>
		public RadialMenu<object> RadialMenu(object htmlAttributes)
		{
			return new RadialMenu<object>(this.Helper).HtmlAttributes(htmlAttributes as IDictionary<string, object>);
		}


		#endregion
	}
}