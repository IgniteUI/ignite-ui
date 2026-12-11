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
	/// Container of PageHeader.
	/// </summary>
	public partial class InfragisticsMobileSuite<TModel>
	{
		/// <summary>
		/// Helper to configure a PageHeader widget.
		/// </summary>
		/// <returns>New instance of PageHeaderWrapper</returns>
		public PageHeaderWrapper PageHeader()
		{
			return new PageHeaderWrapper(this.Helper);
		}

		/// <summary>
		/// Helper to configure a PageHeader widget.
		/// </summary>
		/// <param name="model">Instance of PageHeaderModel</param>
		/// <returns>New instance of PageHeaderWrapper</returns>
		public PageHeaderWrapper PageHeader(PageHeaderModel model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			model.SetContext(this.Helper.ViewContext);
			PageHeaderWrapper wrapper = new PageHeaderWrapper(this.Helper);
			wrapper.Model = model;
			return wrapper;
		}

		/// <summary>
		/// Helper to configure a PageHeader widget.
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <param name="model">Instance of PageHeaderModel</param>
		/// <returns>New instance of PageHeaderWrapper</returns>
		public PageHeaderWrapper PageHeader(string id, PageHeaderModel model)
		{
			if (string.IsNullOrEmpty(id))
				throw new ArgumentNullException("id");

			if (model == null)
				throw new ArgumentNullException("model");

			model.ID = id;
			model.SetContext(this.Helper.ViewContext);
			PageHeaderWrapper wrapper = new PageHeaderWrapper(this.Helper);
			wrapper.Model = model;
			return wrapper;
		}
	}
}