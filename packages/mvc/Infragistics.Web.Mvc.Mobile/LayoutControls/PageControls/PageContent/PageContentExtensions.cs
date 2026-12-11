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
	/// Container of PageContent.
	/// </summary>
	public partial class InfragisticsMobileSuite<TModel>
	{
		/// <summary>
		/// Helper to configure a PageContent widget.
		/// </summary>
		/// <returns>New instance of PageContentWrapper</returns>
		public PageContentWrapper PageContent()
		{
			return new PageContentWrapper(this.Helper);
		}

		/// <summary>
		/// Helper to configure a PageContent widget.
		/// </summary>
		/// <param name="model">Instance of PageContentModel</param>
		/// <returns>New instance of PageContentWrapper</returns>
		public PageContentWrapper PageContent(PageContentModel model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			model.SetContext(this.Helper.ViewContext);
			PageContentWrapper wrapper = new PageContentWrapper(this.Helper);
			wrapper.Model = model;
			return wrapper;
		}

		/// <summary>
		/// Helper to configure a PageContent widget..
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <param name="model">Instance of PageContentModel</param>
		/// <returns>New instance of PageContentWrapper</returns>
		public PageContentWrapper PageContent(string id, PageContentModel model)
		{
			if (string.IsNullOrEmpty(id))
				throw new ArgumentNullException("id");

			if (model == null)
				throw new ArgumentNullException("model");

			model.ID = id;
			model.SetContext(this.Helper.ViewContext);
			PageContentWrapper wrapper = new PageContentWrapper(this.Helper);
			wrapper.Model = model;
			return wrapper;
		}
	}
}