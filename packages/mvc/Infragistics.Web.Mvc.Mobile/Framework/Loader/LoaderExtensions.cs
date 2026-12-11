using System;
using System.Web;
using System.Web.Mvc;
using System.Text;
using System.Web.Routing;
using System.Collections;
using System.Collections.Generic;
using System.Linq.Expressions;

namespace Infragistics.Web.Mvc.Mobile
{
	/// <summary>
	/// Container of Mobile Loader.
	/// </summary>
	public partial class InfragisticsMobileSuite<TModel>
	{
		/// <summary>
		/// Helper to configure a Loader widget.
		/// </summary>
		/// <returns>New instance of LoaderWrapper</returns>
		public LoaderWrapper Loader()
		{
			HttpContext.Current.Items["useLoader"] = true;
			return new LoaderWrapper(this.Helper);
		}

		/// <summary>
		/// Helper to configure and render Loader.
		/// </summary>
		/// <param name="model">Instance of LoaderModel</param>
		/// <returns>String that represents control</returns>
		public MvcHtmlString Loader(LoaderModel model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			HttpContext.Current.Items["useLoader"] = true;
			return MvcHtmlString.Create(new LoaderRenderer(this.Helper, model).Render());
		}
	}
}