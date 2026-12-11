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
	/// Container of Button.
	/// </summary>
	public partial class InfragisticsMobileSuite<TModel>
	{
		/// <summary>
		/// Helper to configure a Button widget.
		/// </summary>
		/// <returns>New instance of ButtonWrapper</returns>
		public ButtonWrapper Button()
		{
			return new ButtonWrapper(this.Helper);
		}

		/// <summary>
		/// Helper to configure and render Button.
		/// </summary>
		/// <param name="model">Instance of ButtonModel</param>
		/// <returns>String that represents control</returns>
		public MvcHtmlString Button(ButtonModel model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			return MvcHtmlString.Create(new ButtonRenderer(this.Helper, model).Render());
		}

		/// <summary>
		/// Helper to configure and render Button.
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <param name="model">Instance of ButtonModel</param>
		/// <returns>String that represents control</returns>
		public MvcHtmlString Button(string id, ButtonModel model)
		{
			if (string.IsNullOrEmpty(id))
				throw new ArgumentNullException("id");

			if (model == null)
				throw new ArgumentNullException("model");

			model.ID = id;
			//InfragisticsSuite<TModel>.AdjustForDataAnnotations(Helper, model, id, false, true, false);
			return MvcHtmlString.Create(new ButtonRenderer(this.Helper, model).Render());
		}
	}
}