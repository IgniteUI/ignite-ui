#region using
using System;
using Microsoft.AspNetCore.Mvc;
using System.Text;
using Microsoft.AspNetCore.Mvc.Rendering;
#endregion

namespace Infragistics.Web.Mvc
{
	internal class DialogRenderer: RendererBase
	{
		#region Members
		private DialogModel _model;
		private IHtmlHelper _helper;
		#endregion

		#region Constructor
		internal DialogRenderer(IHtmlHelper helper, DialogModel model) : base(helper)
        {
			if (model == null)
				throw new System.ArgumentNullException("model");
			this._helper = helper;
			this._model = model;
		}
		#endregion

		#region Methods
        /// <summary>
        /// Renders Dialog
        /// </summary>
        /// <param name="useExistingElement">if set to <c>true</c> will render on the existing element with the corresponding ID instead of creating new element with the ID</param>
        /// <returns></returns>
        internal string Render(bool useExistingElement = false)
		{
			DialogModel model = this._model;
			model.AddMainElement();
			string contentDiv = null;
			string id = null;
			string content = model.FilterEscapeInValue(model.ContentHTML, false);
			if (!string.IsNullOrEmpty(content) && content.IndexOf("'") >= 0)
			{
				// D.P. 29th Aug 2016 Bug 222872: Allow and escape single quote chars in ContentHTML.
				content = content.Replace(@"\'", "'").Replace("'", @"\'");
			}
			bool noWrap = string.IsNullOrEmpty(content);
			if (noWrap)
			{
				content = model.FilterEscapeInValue(model.ContentJquerySelector, false);
				if (string.IsNullOrEmpty(content))
				{
					if (string.IsNullOrEmpty(content = model.ContentID))
						noWrap = false;
					else
						content = "#" + content.Replace(".", "\\\\.").Replace(" ", "").Replace("[", "\\\\[").Replace("]", "\\\\]").Replace(":", "\\\\:");
				}
			}
			if (noWrap)
			{
				id = content;
			}
			else
			{
				id = model.ID;
				if (string.IsNullOrEmpty(id))
					id = this._helper.GenerateSequentialID("Dialog");
				if (content == null)
					content = string.Empty;
				// D.P. 4th Aug 2016 Bug 222872:[Dialog] is not being rendered correctly when multiline ContentHTML.
				// Will only escape new lines so content doesn't break the script to avoid major changes
				contentDiv = "$('<div id=\"" + id + "\">" + content.Replace("\r", "\\r").Replace("\n", "\\n") + "</div>').appendTo(document.body);";
				id = "#" + id.Replace(".", "\\\\.").Replace("[", "\\\\[").Replace("]", "\\\\]").Replace(":", "\\\\:");
			}
			StringBuilder builder = new StringBuilder();
			builder.Append("\n");
			builder.Append("<script Type=\"text/javascript\">");
			builder.Append(this.StartString());

            if (contentDiv != null && !useExistingElement)
            {
                builder.Append("\n").Append(contentDiv).Append("\n");
            }

			builder.Append("$('");
			builder.Append(id);
			builder.Append("').igDialog(");
			builder.Append(model.ToJson());
			builder.Append(");");
			builder.Append(this.EndString());
			builder.Append("</script>");
#if TRIAL
			builder.Append(ScriptFile.GetWatermarkScript());
#endif
			return builder.ToString();
		}
		#endregion

		#region Public Properties

		/// <summary>
		/// Resource string for the widget. Used in the loader dependent script generation.
		/// </summary>
		public override string Resource
		{
			get
			{
				return "igDialog";
			}
		}

		#endregion //Public Properties
	}
}