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
	/// Container of CollapsibleSet.
	/// </summary>
	public partial class InfragisticsMobileSuite<TModel>
	{
		/// <summary>
		/// Helper to configure a CollapsibleSet widget.
		/// </summary>
		/// <returns>New instance of CollapsibleSetWrapper</returns>
		public CollapsibleSetWrapper CollapsibleSet()
		{
			return new CollapsibleSetWrapper(this.Helper);
		}

		/// <summary>
		/// Helper to configure a CollapsibleSet widget.
		/// </summary>
		/// <param name="model">Instance of CollapsibleSetModel</param>
		/// <returns>New instance of CollapsibleSetWrapper</returns>
		public CollapsibleSetWrapper CollapsibleSet(CollapsibleSetModel model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			model.SetContext(this.Helper.ViewContext);
			CollapsibleSetWrapper wrapper = new CollapsibleSetWrapper(this.Helper);
			wrapper.Model = model;
			return wrapper;
		}

		/// <summary>
		/// Helper to configure a CollapsibleSet widget..
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <param name="model">Instance of CollapsibleSetModel</param>
		/// <returns>New instance of CollapsibleSetWrapper</returns>
		public CollapsibleSetWrapper CollapsibleSet(string id, CollapsibleSetModel model)
		{
			if (string.IsNullOrEmpty(id))
				throw new ArgumentNullException("id");

			if (model == null)
				throw new ArgumentNullException("model");

			model.ID = id;
			model.SetContext(this.Helper.ViewContext);
			CollapsibleSetWrapper wrapper = new CollapsibleSetWrapper(this.Helper);
			wrapper.Model = model;
			return wrapper;
		}
	}
}