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
	/// Container of Popup.
	/// </summary>
	public partial class InfragisticsMobileSuite<TModel>
	{
		/// <summary>
		/// Helper to configure a Popup widget.
		/// </summary>
		/// <returns>New instance of PopupWrapper</returns>
		public PopupWrapper Popup()
		{
			return new PopupWrapper(this.Helper);
		}

		/// <summary>
		/// Helper to configure a Popup widget.
		/// </summary>
		/// <param name="model">Instance of PopupModel</param>
		/// <returns>New instance of PopupWrapper</returns>
		public PopupWrapper Popup(PopupModel model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			model.SetContext(this.Helper.ViewContext);
			PopupWrapper wrapper = new PopupWrapper(this.Helper);
			wrapper.Model = model;
			return wrapper;
		}

		/// <summary>
		/// Helper to configure a Popup widget..
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <param name="model">Instance of PopupModel</param>
		/// <returns>New instance of PopupWrapper</returns>
		public PopupWrapper Popup(string id, PopupModel model)
		{
			if (string.IsNullOrEmpty(id))
				throw new ArgumentNullException("id");

			if (model == null)
				throw new ArgumentNullException("model");

			model.ID = id;
			model.SetContext(this.Helper.ViewContext);
			PopupWrapper wrapper = new PopupWrapper(this.Helper);
			wrapper.Model = model;
			return wrapper;
		}

	}
}