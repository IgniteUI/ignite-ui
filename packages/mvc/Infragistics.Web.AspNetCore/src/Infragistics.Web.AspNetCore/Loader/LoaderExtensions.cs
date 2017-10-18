using System;

using Microsoft.AspNetCore.Mvc;
using System.Text;

using System.Collections;
using System.Collections.Generic;
using System.Linq.Expressions;
using Microsoft.AspNetCore.Html;

namespace Infragistics.Web.Mvc
{

	/// <summary>
	/// Container of Loader.
	/// </summary>
	public partial class InfragisticsSuite<TModel>
	{
		/// <summary>
		/// Helper to configure a Loader widget.
		/// </summary>
		/// <returns>New instance of LoaderWrapper</returns>
		public LoaderWrapper Loader()
		{
            this.Helper.ViewContext.HttpContext.Items["useLoader"] = true;
			return new LoaderWrapper(this.Helper);
		}

		/// <summary>
		/// Helper to configure and render Loader.
		/// </summary>
		/// <param name="model">Instance of LoaderModel</param>
		/// <returns>String that represents control</returns>
		public HtmlString Loader(LoaderModel model)
		{
			if (model == null)
				throw new System.ArgumentNullException("model");

            this.Helper.ViewContext.HttpContext.Items["useLoader"] = true;
			return new HtmlString(new LoaderRenderer(this.Helper, model).Render());
		}
	}

}
