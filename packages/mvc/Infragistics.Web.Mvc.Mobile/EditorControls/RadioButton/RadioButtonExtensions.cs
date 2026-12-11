using System;
using System.Web.Mvc;
using System.Text;
using System.Web.Routing;
using System.Collections;
using System.Collections.Generic;
using System.Linq.Expressions;

namespace Infragistics.Web.Mvc.Mobile
{
	/*
	/// <summary>
	/// Container of RadioButton.
	/// </summary>
	public partial class InfragisticsMobileSuite<TModel>
	{
		/// <summary>
		/// Helper to configure a RadioButton widget.
		/// </summary>
		/// <returns>New instance of RadioButtonWrapper</returns>
		public RadioButtonWrapper RadioButton()
		{
			return new RadioButtonWrapper(this.Helper);
		}

		/// <summary>
		/// Helper to configure and render RadioButton.
		/// </summary>
		/// <param name="model">Instance of RadioButtonModel</param>
		/// <returns>String that represents control</returns>
		public MvcHtmlString RadioButton(RadioButtonModel model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			return MvcHtmlString.Create(new RadioButtonRenderer(this.Helper, model).Render());
		}

		/// <summary>
		/// Helper to configure and render RadioButton.
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <param name="model">Instance of RadioButtonModel</param>
		/// <returns>String that represents control</returns>
		public MvcHtmlString RadioButton(string id, RadioButtonModel model)
		{
			if (string.IsNullOrEmpty(id))
				throw new ArgumentNullException("id");

			if (model == null)
				throw new ArgumentNullException("model");

			model.ID = id;
			//InfragisticsSuite<TModel>.AdjustForDataAnnotations(Helper, model, id, false, true, false);
			return MvcHtmlString.Create(new RadioButtonRenderer(this.Helper, model).Render());
		}
	}*/
}