using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Web;
using System.Web.Mvc;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Renders a radial menu model into the representative JavaScript and JSON.
	/// </summary>
	public class RadialMenuRenderer : RendererBase
	{
		#region Members
		private HtmlHelper _helper;
		private RadialMenuModel _model;
		#endregion

		/// <summary>
		/// Default constructor
		/// </summary>
		public RadialMenuRenderer()
			: base()
		{
		}

		/// <summary>
		/// RadialGauge renderer constructor
		/// </summary>
		/// <param name="helper"></param>
		/// <param name="model"></param>
		public RadialMenuRenderer(HtmlHelper helper, RadialMenuModel model)
			: base(helper, model)
		{
			this._helper = helper;
			this._model = model;
		}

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
				this._model.ID = this._helper.GenerateSequentialID("RadialMenu");
			}

			StringBuilder builder = new StringBuilder();

            if (!useExistingElement)
            {
                TagBuilder tagBuilder = new TagBuilder("div");
                tagBuilder.MergeAttribute("id", this._model.ID);
                tagBuilder.MergeAttributes(this._model.HtmlAttributes);
                builder.Append(tagBuilder.ToString(TagRenderMode.Normal));
            }

			builder.Append("\r\n");
			builder.Append("<script type=\"text/javascript\">");
			builder.Append(this.StartString());
			builder.Append("$('#");
			builder.Append(this._model.ID);

			builder.Append("').igRadialMenu(");


			builder.Append(this._model.ToJson());
			builder.Append(");");
			builder.Append(this.EndString());
			builder.Append("</script>");

#if TRIAL
            builder.Append(ScriptFile.GetWatermarkScript());
#endif
			return builder.ToString();
		}

		#region Public Properties
		/// <summary>
		/// Resource string for the widget. Used in the loader dependent script generation.
		/// </summary>
		public override string Resource
		{
			get
			{
				return "igRadialMenu";
			}
		}
		#endregion
	}
}