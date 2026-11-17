#region using
using System.Collections.Generic;
using System.Text;
using Microsoft.AspNetCore.Mvc.Rendering;
using System.IO;
using System.Text.Encodings.Web;
using Microsoft.AspNetCore.Html;
#endregion

namespace Infragistics.Web.Mvc
{
    internal class ComboRenderer : RendererBase
    {
        #region Members
        private ComboModel _model;
        private IHtmlHelper _helper;
        #endregion

        #region Constructor
        /// <summary>
        /// Constructor for ComboRenderer
        /// </summary>
        /// <param name="helper"></param>
        /// <param name="model"></param>
        public ComboRenderer(IHtmlHelper helper, ComboModel model) : base(helper)
        {
            if (model == null)
                throw new System.ArgumentNullException("model");

            this._helper = helper;
            this._model = model;
        }
        #endregion

        #region Render
        /// <summary>
        /// Renders Combo
        /// </summary>
        /// <param name="useExistingElement">if set to <c>true</c> will render on the existing element with the corresponding ID instead of creating new element with the ID</param>
        /// <returns></returns>
        public HtmlString Render(bool useExistingElement = false)
        {
            ComboModel model = this._model;
            string id = model.InputName, customID = model.ID;
            if (string.IsNullOrEmpty(id))
                id = customID;
            // try to check if ID is a custom value
            // if it is, then use it instead of InputName
            else if (!string.IsNullOrEmpty(customID))
            {
                // H.P. 19 February 2020 #261357: Combo MVC wrapper generates wrong ID when using ComboFor method
                //int i = id.LastIndexOf(customID);
                //if (i < 0 || id.Length != i + customID.Length || (i > 0 && char.IsLetterOrDigit(id[i - 1])))
                id = customID;
            }
            if (string.IsNullOrEmpty(id))
            {
                id = this._helper.GenerateSequentialID("Combo");
            }
            if (string.IsNullOrEmpty(model.InputName))
            {
                model.InputName = id;
            }
            if (string.IsNullOrEmpty(model.ValueKey) && model.DataSource is IEnumerable<SelectListItem>)
                model.ValueKey = "value";
            if (string.IsNullOrEmpty(model.TextKey) && model.DataSource is IEnumerable<SelectListItem>)
                model.TextKey = "text";
            model.AddOption("inputName", model.InputName);

            StringBuilder builder = new StringBuilder();

            if (!useExistingElement)
            {
                TagBuilder div = new TagBuilder("div");

                // H.A. 27th July 2016 Bug 221400- Incorrect ID for Combo when utilizing ComboFor MVC helper with a model with a nested object
                div.GenerateId(id, "");
                id = div.Attributes["id"];
                div.MergeAttribute("id", id);
                div.MergeAttributes(model.HtmlAttributes);
                StringWriter writer = new StringWriter();
                div.WriteTo(writer, System.Text.Encodings.Web.HtmlEncoder.Default);
                builder.Append(writer);
            }

            builder.Append("\r\n");
            builder.Append("<script Type=\"text/javascript\">//<!--<![CDATA[\n");
            builder.Append(this.StartString());
            builder.Append("$('#");
            id = id.Replace(".", "\\\\.").Replace("[", "\\\\[").Replace("]", "\\\\]").Replace(":", "\\\\:");
            builder.Append(id);
            builder.Append("').igCombo(");
            builder.Append(model.ToJson());
            builder.Append(");");
            builder.Append(this.EndString());
            builder.Append("\n//]]>--></script>");
#if TRIAL
			builder.Append(ScriptFile.GetWatermarkScript());
#endif
            return new HtmlString(builder.ToString());
        }
        #endregion

        #region Public Properties

        /// <summary>
        /// Resource string for the widget. Used in the loader dependent script generation.
        /// </summary>
        public override string Resource
        {
            get { return "igCombo"; }
        }

        #endregion //Public Properties

    }
}