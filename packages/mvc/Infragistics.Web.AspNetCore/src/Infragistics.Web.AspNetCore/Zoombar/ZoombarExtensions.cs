#region usings
using System;
using System.Collections.Generic;
using System.Linq;

using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Html;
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
		public HtmlString Zoombar(ZoombarModel zoombarModel)
		{
			if (zoombarModel == null)
				throw new System.ArgumentNullException("zoombarModel");

			ZoombarRenderer renderer = new ZoombarRenderer(this.Helper, zoombarModel);
			return new HtmlString(renderer.Render());
		}
		/// <summary>
		/// Renders the zoombar with the specified zoombar model and html attributes.
		/// </summary>
		/// <param name="zoombarModel">The zoombar model.</param>
		/// <param name="htmlAttributes">The HTML attributes.</param>
		/// <returns></returns>
		public HtmlString Zoombar(ZoombarModel zoombarModel, IDictionary<string, object> htmlAttributes)
		{
			if (zoombarModel == null)
				throw new System.ArgumentNullException("zoombarModel");

			zoombarModel.HtmlAttributes = htmlAttributes;
			ZoombarRenderer renderer = new ZoombarRenderer(this.Helper, zoombarModel);
			return new HtmlString(renderer.Render());
		}
		/// <summary>
		/// Renders the zoombar with the specified zoombar model and html attributes.
		/// </summary>
		/// <param name="zoombarModel">The zoombar model.</param>
		/// <param name="htmlAttributes">The HTML attributes.</param>
		/// <returns></returns>
		public HtmlString Zoombar(ZoombarModel zoombarModel, object htmlAttributes)
		{
			if (zoombarModel == null)
				throw new System.ArgumentNullException("zoombarModel");

			zoombarModel.HtmlAttributes = htmlAttributes as IDictionary<string, object>;

			ZoombarRenderer renderer = new ZoombarRenderer(this.Helper, zoombarModel);
			return new HtmlString(renderer.Render());
		}
		/// <summary>
		/// Renders the zoombar with the specified id and model.
		/// </summary>
		/// <param name="id">The id.</param>
		/// <param name="zoombarModel">The zoombar model.</param>
		/// <returns></returns>
		public HtmlString Zoombar(string id, ZoombarModel zoombarModel)
		{
			if (id == null)
				throw new System.ArgumentNullException("id");
			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
			if (zoombarModel == null)
				throw new System.ArgumentNullException("zoombarModel");
			zoombarModel.ID = id;
			return new HtmlString(new ZoombarRenderer(this.Helper, zoombarModel).Render());
		}
		/// <summary>
		/// Renders the zoombar with the specified id, model and html attributes.
		/// </summary>
		/// <param name="id">The id.</param>
		/// <param name="zoombarModel">The zoombar model.</param>
		/// <param name="htmlAttributes">The HTML attributes.</param>
		/// <returns></returns>
		public HtmlString Zoombar(string id, ZoombarModel zoombarModel, IDictionary<string, object> htmlAttributes)
		{
			if (id == null)
				throw new System.ArgumentNullException("id");
			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
			if (zoombarModel == null)
				throw new System.ArgumentNullException("zoombarModel");
			zoombarModel.ID = id;
			zoombarModel.HtmlAttributes = htmlAttributes;
			return new HtmlString(new ZoombarRenderer(this.Helper, zoombarModel).Render());
		}
		/// <summary>
		/// Renders the zoombar with the specified id, model and html attributes.
		/// </summary>
		/// <param name="id">The id.</param>
		/// <param name="zoombarModel">The zoombar model.</param>
		/// <param name="htmlAttributes">The HTML attributes.</param>
		/// <returns></returns>
		public HtmlString Zoombar(string id, ZoombarModel zoombarModel, object htmlAttributes)
		{
			if (id == null)
				throw new System.ArgumentNullException("id");
			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));
			if (zoombarModel == null)
				throw new System.ArgumentNullException("zoombarModel");
			zoombarModel.ID = id;
			zoombarModel.HtmlAttributes = htmlAttributes as IDictionary<string, object>;
			return new HtmlString(new ZoombarRenderer(this.Helper, zoombarModel).Render());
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
			return new ZoombarWrapper(this.Helper).HtmlAttributes(htmlAttributes as IDictionary<string, object>);
		}
		#endregion
	}
	#endregion //InfragisticsSuite
}