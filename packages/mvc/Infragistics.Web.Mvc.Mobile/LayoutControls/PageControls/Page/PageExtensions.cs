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
	/// Container of Page.
	/// </summary>
	public partial class InfragisticsMobileSuite<TModel>
	{
		/// <summary>
		/// Helper to configure a Page widget.
		/// </summary>
		/// <returns>New instance of PageWrapper</returns>
		public PageWrapper Page()
		{
			return new PageWrapper(this.Helper);
		}

		/// <summary>
		/// Helper to configure a Page widget.
		/// </summary>
		/// <param name="model">Instance of PageModel</param>
		/// <returns>New instance of PageWrapper</returns>
		public PageWrapper Page(PageModel model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			model.SetContext(this.Helper.ViewContext);
			PageWrapper wrapper = new PageWrapper(this.Helper);
			wrapper.Model = model;
			return wrapper;
		}

		/// <summary>
		/// Helper to configure a Page widget..
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <param name="model">Instance of PageModel</param>
		/// <returns>New instance of PageWrapper</returns>
		public PageWrapper Page(string id, PageModel model)
		{
			if (string.IsNullOrEmpty(id))
				throw new ArgumentNullException("id");

			if (model == null)
				throw new ArgumentNullException("model");

			model.ID = id;
			model.SetContext(this.Helper.ViewContext);
			PageWrapper wrapper = new PageWrapper(this.Helper);
			wrapper.Model = model;
			return wrapper;
		}
	}
}