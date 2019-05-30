using Microsoft.AspNetCore.Mvc.Rendering;
using System;
using System.Text;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Renderer class for spreadsheet control
	/// </summary>
	public class SpreadsheetRenderer: RendererBase
	{
		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="helper"></param>
		/// <param name="model"></param>
		public SpreadsheetRenderer(IHtmlHelper helper, SpreadsheetModel model) : base(helper)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			this._helper = helper;
			this._model = model;
		}
		#endregion //Constructor

		#region Members
		private SpreadsheetModel _model;
		private IHtmlHelper _helper;
		#endregion

		#region Public Properties

		/// <summary>
		/// Resource string for the widget. Used in the loader dependent script generation.
		/// </summary>
		public override string Resource
		{
			get
			{
				return "igSpreadsheet";
			}
		}

		#endregion //Public Properties

		/// <summary>
		/// renders initialization code which is comprised of the container element, with the ID equal to that of the model ID, followed by
		/// a script block with the jQuery UI widget initialization code
		/// </summary>
		/// <param name="useExistingElement">if set to <c>true</c> will render on the existing element with the corresponding ID instead of creating new element with the ID</param>
		/// <returns></returns>
		public string Render(bool useExistingElement = false)
		{
			if (string.IsNullOrEmpty(this._model.ID))
			{
				this._model.ID = this._helper.GenerateSequentialID("Spreadsheet");
			}

			StringBuilder builder = new StringBuilder();

			if (!useExistingElement)
			{
				TagBuilder tagBuilder = new TagBuilder("div");
				tagBuilder.TagRenderMode = TagRenderMode.Normal;
				tagBuilder.MergeAttribute("id", this._model.ID);
				tagBuilder.MergeAttributes(this._model.HtmlAttributes);
				StringWriter writer = new StringWriter();
                tagBuilder.WriteTo(writer, System.Text.Encodings.Web.HtmlEncoder.Default);
                builder.Append(writer);
			}

			builder.Append("\r\n");
			builder.Append("<script type=\"text/javascript\">");
			builder.Append(this.StartString());
			builder.Append("$('#");
			builder.Append(this._model.ID);

			builder.Append("').igSpreadsheet(");


			builder.Append(this._model.ToJson());
			builder.Append(");");
			builder = this.RenderExcelLoadingScript(builder);
			builder.Append(this.EndString());
			builder.Append("</script>");

#if TRIAL
            builder.Append(ScriptFile.GetWatermarkScript());
#endif
			return builder.ToString();
		}

		private StringBuilder RenderExcelLoadingScript(StringBuilder builder)
		{
			string url = this._model.WorkbookURL;
			if (!string.IsNullOrEmpty(url))
			{
				builder.Append("var workbook = null;");
				builder.Append("var xhr = new XMLHttpRequest();");
				builder.Append("xhr.open('GET', '" + url +"', true);");
				builder.Append("xhr.responseType = 'arraybuffer';");

				builder.Append("xhr.onload = function (e) {");
					builder.Append("var responseArray = new Uint8Array(this.response);");
					builder.Append("$.ig.excel.Workbook.load(responseArray,");
						builder.Append("function() { workbook = arguments[0]; $('#" + this._model.ID + "').igSpreadsheet('option', 'workbook', workbook); },");
						builder.Append("function(err) { console.log(err.message()); }) };");

				builder.Append("xhr.send();");
			}
			return builder;
		}
	}
}