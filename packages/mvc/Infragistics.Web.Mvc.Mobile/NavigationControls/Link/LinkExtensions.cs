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
	/// Container of Link.
	/// </summary>
	public partial class InfragisticsMobileSuite<TModel>
	{
		/// <summary>
		/// Helper to configure a Link widget.
		/// </summary>
		/// <returns>New instance of LinkWrapper</returns>
		public LinkWrapper Link()
		{
			return new LinkWrapper(this.Helper);
		}

		/// <summary>
		/// Helper to configure and render Link.
		/// </summary>
		/// <param name="model">Instance of LinkModel</param>
		/// <returns>String that represents control</returns>
		public MvcHtmlString Link(LinkModel model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			return MvcHtmlString.Create(new LinkRenderer(this.Helper, model).Render());
		}

		/// <summary>
		/// Helper to configure and render Link.
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <param name="model">Instance of LinkModel</param>
		/// <returns>String that represents control</returns>
		public MvcHtmlString Link(string id, LinkModel model)
		{
			if (string.IsNullOrEmpty(id))
				throw new ArgumentNullException("id");

			if (model == null)
				throw new ArgumentNullException("model");

			model.ID = id;
			//InfragisticsSuite<TModel>.AdjustForDataAnnotations(Helper, model, id, false, true, false);
			return MvcHtmlString.Create(new LinkRenderer(this.Helper, model).Render());
		}
	}
}