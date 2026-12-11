#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
#endregion //usings

namespace Infragistics.Web.Mvc
{
	#region InfragisticsSuite
	/// <summary>
	/// HTML Helper extension methods for the igZoombar control
	/// </summary>
	public partial class InfragisticsSuite<TModel>
	{
		#region IGZoombar Extensions
		/// <summary>
		/// Renders the specified zoombar model.
		/// </summary>
		/// <param name="zoombarModel">The zoombar model.</param>
		/// <returns></returns>
		public MvcHtmlString Zoombar(ZoombarModel zoombarModel)
		{
			if (zoombarModel == null)
				throw new ArgumentNullException("zoombarModel");

			ZoombarRenderer renderer = new ZoombarRenderer(this.Helper, zoombarModel);
			return MvcHtmlString.Create(renderer.Render());
		}
		/// <summary>
		/// Renders the zoombar with the specified zoombar model and html attributes.
		/// </summary>
		/// <param name="zoombarModel">The zoombar model.</param>
		/// <param name="htmlAttributes">The HTML attributes.</param>
		/// <returns></returns>
		public MvcHtmlString Zoombar(ZoombarModel zoombarModel, IDictionary<string, object> htmlAttributes)
		{
			if (zoombarModel == null)
				throw new ArgumentNullException("zoombarModel");

			zoombarModel.HtmlAttributes = htmlAttributes;
			ZoombarRenderer renderer = new ZoombarRenderer(this.Helper, zoombarModel);
			return MvcHtmlString.Create(renderer.Render());
		}
		/// <summary>
		/// Renders the zoombar with the specified zoombar model and html attributes.
		/// </summary>
		/// <param name="zoombarModel">The zoombar model.</param>
		/// <param name="htmlAttributes">The HTML attributes.</param>
		/// <returns></returns>
		public MvcHtmlString Zoombar(ZoombarModel zoombarModel, object htmlAttributes)
		{
			if (zoombarModel == null)
				throw new ArgumentNullException("zoombarModel");

			zoombarModel.HtmlAttributes = Helper.AnonymousObjectToAttributes(htmlAttributes);

			ZoombarRenderer renderer = new ZoombarRenderer(this.Helper, zoombarModel);
			return MvcHtmlString.Create(renderer.Render());
		}
		/// <summary>
		/// Renders the zoombar with the specified id and model.
		/// </summary>
		/// <param name="id">The id.</param>
		/// <param name="zoombarModel">The zoombar model.</param>
		/// <returns></returns>
		public MvcHtmlString Zoombar(string id, ZoombarModel zoombarModel)
		{
			if (id == null)
				throw new ArgumentNullException("id");
			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
			if (zoombarModel == null)
				throw new ArgumentNullException("zoombarModel");
			zoombarModel.ID = id;
			return MvcHtmlString.Create(new ZoombarRenderer(this.Helper, zoombarModel).Render());
		}
		/// <summary>
		/// Renders the zoombar with the specified id, model and html attributes.
		/// </summary>
		/// <param name="id">The id.</param>
		/// <param name="zoombarModel">The zoombar model.</param>
		/// <param name="htmlAttributes">The HTML attributes.</param>
		/// <returns></returns>
		public MvcHtmlString Zoombar(string id, ZoombarModel zoombarModel, IDictionary<string, object> htmlAttributes)
		{
			if (id == null)
				throw new ArgumentNullException("id");
			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
			if (zoombarModel == null)
				throw new ArgumentNullException("zoombarModel");
			zoombarModel.ID = id;
			zoombarModel.HtmlAttributes = htmlAttributes;
			return MvcHtmlString.Create(new ZoombarRenderer(this.Helper, zoombarModel).Render());
		}
		/// <summary>
		/// Renders the zoombar with the specified id, model and html attributes.
		/// </summary>
		/// <param name="id">The id.</param>
		/// <param name="zoombarModel">The zoombar model.</param>
		/// <param name="htmlAttributes">The HTML attributes.</param>
		/// <returns></returns>
		public MvcHtmlString Zoombar(string id, ZoombarModel zoombarModel, object htmlAttributes)
		{
			if (id == null)
				throw new ArgumentNullException("id");
			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
			if (zoombarModel == null)
				throw new ArgumentNullException("zoombarModel");
			zoombarModel.ID = id;
			zoombarModel.HtmlAttributes = Helper.AnonymousObjectToAttributes(htmlAttributes);
			return MvcHtmlString.Create(new ZoombarRenderer(this.Helper, zoombarModel).Render());
		}
		/// <summary>
		/// Creates a wrapper to chain initialization properties on for the igZoombar control.
		/// </summary>
		/// <returns>Zoombar model wrapper</returns>
		public ZoombarWrapper Zoombar()
		{
			return new ZoombarWrapper(this.Helper);
		}
		/// <summary>
		/// Creates a wrapper to chain initialization properties on for the igZoombar control and sets its html attributes.
		/// </summary>
		/// <param name="htmlAttributes">The HTML attributes.</param>
		/// <returns></returns>
		public ZoombarWrapper Zoombar(IDictionary<string, object> htmlAttributes)
		{
			return new ZoombarWrapper(this.Helper).HtmlAttributes(htmlAttributes);
		}
		/// <summary>
		/// Creates a wrapper to chain initialization properties on for the igZoombar control and sets its html attributes.
		/// </summary>
		/// <param name="htmlAttributes">The HTML attributes.</param>
		/// <returns></returns>
		public ZoombarWrapper Zoombar(object htmlAttributes)
		{
			return new ZoombarWrapper(this.Helper).HtmlAttributes(Helper.AnonymousObjectToAttributes(htmlAttributes));
		}
		#endregion
	}
	#endregion //InfragisticsSuite
}