using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace Infragistics.Web.Mvc.Mobile
{
	/// <summary>
	/// extensions class to access all MVC wrappers
	/// </summary>
	public static class HtmlHelperExtensions
	{
		/// <summary>
		/// All infragistics MVC wrappers can be controlled in a namespaced way from this extension.
		/// </summary>
		/// <typeparam name="TModel">The model type.</typeparam>
		/// <param name="helper">The html helper of the view.</param>
		/// <returns>A new instance of the InfragisticsSuite helper.</returns>
		public static InfragisticsMobileSuite<TModel> InfragisticsMobile<TModel>(this HtmlHelper<TModel> helper)
		{
			return new InfragisticsMobileSuite<TModel>(helper);
		}
	}
}