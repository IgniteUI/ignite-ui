using System;
using System.Web.Mvc;
using System.Text;
using System.Web.Routing;
using System.Collections;
using System.Collections.Generic;
using System.Linq.Expressions;

namespace Infragistics.Web.Mvc.Mobile
{

	/// <summary>
	/// Container of NavBar.
	/// </summary>
	public partial class InfragisticsMobileSuite<TModel>
	{
		/// <summary>
		/// Helper to configure a NavBar widget.
		/// </summary>
		/// <returns>New instance of NavBarWrapper</returns>
		public NavBarWrapper NavBar()
		{
			return new NavBarWrapper(this.Helper);
		}


		/// <summary>
		/// Helper to configure and render NavBar.
		/// </summary>
		/// <param name="model">Instance of NavBarModel</param>
		/// <returns>String that represents control</returns>
		public MvcHtmlString NavBar(NavBarModel model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			return MvcHtmlString.Create(new MobileNavBarRenderer(this.Helper, model).Render());
		}

		/// <summary>
		/// Helper to configure and render NavBar.
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <param name="model">Instance of NavBarModel</param>
		/// <returns>String that represents control</returns>
		public MvcHtmlString NavBar(string id, NavBarModel model)
		{
			if (string.IsNullOrEmpty(id))
				throw new ArgumentNullException("id");

			if (model == null)
				throw new ArgumentNullException("model");
			model.ID = id;
			//InfragisticsSuite<TModel>.AdjustForDataAnnotations(Helper, model, id, false, true, false);
			return MvcHtmlString.Create(new MobileNavBarRenderer(this.Helper, model).Render());
		}
	}
}