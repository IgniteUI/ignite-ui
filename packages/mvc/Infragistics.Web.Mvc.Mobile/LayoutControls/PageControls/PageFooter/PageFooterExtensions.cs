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
	/// Container of PageFooter.
	/// </summary>
	public partial class InfragisticsMobileSuite<TModel>
	{
		/// <summary>
		/// Helper to configure a PageFooter widget.
		/// </summary>
		/// <returns>New instance of PageFooterWrapper</returns>
		public PageFooterWrapper PageFooter()
		{
			return new PageFooterWrapper(this.Helper);
		}

		/// <summary>
		/// Helper to configure a PageFooter widget.
		/// </summary>
		/// <param name="model">Instance of PageFooterModel</param>
		/// <returns>New instance of PageFooterWrapper</returns>
		public PageFooterWrapper PageFooter(PageFooterModel model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			model.SetContext(this.Helper.ViewContext);
			PageFooterWrapper wrapper = new PageFooterWrapper(this.Helper);
			wrapper.Model = model;
			return wrapper;
		}

		/// <summary>
		/// Helper to configure a PageFooter widget..
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <param name="model">Instance of PageFooterModel</param>
		/// <returns>New instance of PageFooterWrapper</returns>
		public PageFooterWrapper PageFooter(string id, PageFooterModel model)
		{
			if (string.IsNullOrEmpty(id))
				throw new ArgumentNullException("id");

			if (model == null)
				throw new ArgumentNullException("model");

			model.ID = id;
			model.SetContext(this.Helper.ViewContext);
			PageFooterWrapper wrapper = new PageFooterWrapper(this.Helper);
			wrapper.Model = model;
			return wrapper;
		}
	}
}