using System;
using System.Collections.Generic;
using System.Web.Mvc;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Container of Spreadsheet.
	/// </summary>
	public partial class InfragisticsSuite<TModel>
	{
		/// <summary>
		/// Helper to configure a Spreadsheet widget.
		/// </summary>
		/// <returns>New instance of SpreadsheetWrapper</returns>
		public SpreadsheetWrapper Spreadsheet()
		{
			return new SpreadsheetWrapper(null, this.Helper);
		}

		/// <summary>
		/// Helper to configure a Spreadsheet with ID.
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <returns>New instance of SpreadsheetWrapper</returns>
		public SpreadsheetWrapper Spreadsheet(string id)
		{
			return this.Spreadsheet(id, (IDictionary<string, object>)null);
		}

		/// <summary>
		/// Helper to configure a Spreadsheet with ID and htmlAttributes.
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
		/// <returns>New instance of SpreadsheetWrapper</returns>
		public SpreadsheetWrapper Spreadsheet(string id, IDictionary<string, object> htmlAttributes)
		{
			if (string.IsNullOrEmpty(id))
				throw new ArgumentNullException("id");
			SpreadsheetWrapper wrapper = new SpreadsheetWrapper(id, this.Helper);
			if (htmlAttributes != null)
				wrapper.HtmlAttributes(htmlAttributes);
			return wrapper;
		}

		/// <summary>
		/// Helper to configure a Spreadsheet with ID and htmlAttributes.
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
		/// <returns>New instance of SpreadsheetWrapper</returns>
		public SpreadsheetWrapper Spreadsheet(string id, object htmlAttributes)
		{
			return this.Spreadsheet(id, Helper.AnonymousObjectToAttributes(htmlAttributes));
		}

		/// <summary>
		/// Helper to configure and render Spreadsheet.
		/// </summary>
		/// <param name="model">Instance of SpreadsheetModel</param>
		/// <returns>String that represents control</returns>
		public MvcHtmlString Spreadsheet(SpreadsheetModel model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			return MvcHtmlString.Create(new SpreadsheetRenderer(this.Helper, model).Render());
		}

		/// <summary>
		/// Helper to configure and render Spreadsheet.
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <param name="model">Instance of SpreadsheetModel</param>
		/// <returns>String that represents control</returns>
		public MvcHtmlString Spreadsheet(string id, SpreadsheetModel model)
		{
			if (string.IsNullOrEmpty(id))
				throw new ArgumentNullException("id");

			if (model == null)
				throw new ArgumentNullException("model");

			model.ID = id;
			return MvcHtmlString.Create(new SpreadsheetRenderer(this.Helper, model).Render());
		}
	}
}