#region usings
using Microsoft.AspNetCore.Html;
using Microsoft.AspNetCore.Mvc.Rendering;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;
#endregion // usings

namespace Infragistics.Web.Mvc
{
    internal class ColorPickerRenderer : RendererBase
    {
        #region Members

        private ColorPickerModel _model;
        private IHtmlHelper _helper;

        #endregion // Members

        #region Constructor

        /// <summary>
        /// Constructor for ColorPickerRenderer
        /// </summary>
        /// <param name="helper"></param>
        /// <param name="model"></param>
        internal ColorPickerRenderer(IHtmlHelper helper, ColorPickerModel model) : base(helper)
        {
            if (model == null)
                throw new ArgumentNullException("model");

            this._helper = helper;
            this._model = model;
        }

        #endregion // Constructor

        #region Render

        /// <summary>
        /// Renders ColorPicker
        /// </summary>
        /// <param name="useExistingElement">if set to <c>true</c> will render on the existing element with the corresponding ID instead of creating new element with the ID</param>
        /// <returns></returns>
        public HtmlString Render(bool useExistingElement = false)
        {
            if (string.IsNullOrEmpty(this._model.ID))
            {
                //Keep auto-generated value local so same model can be reused for multiple instances
                this._model.ID = this._helper.GenerateSequentialID("ColorPicker");
            }

            StringBuilder builder = new StringBuilder();

            if (!useExistingElement)
            {
                TagBuilder tagBuilder = new TagBuilder("div");

                // Sanitize Id
                tagBuilder.GenerateId(this._model.ID, "");
                string id = tagBuilder.Attributes["id"];

                tagBuilder.MergeAttribute("id", id);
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
            builder.Append("').igColorPicker(");
            builder.Append(this._model.ToJson());
            builder.Append(");");
            builder.Append(this.EndString());
            builder.Append("</script>");

#if TRIAL
            builder.Append(ScriptFile.GetWatermarkScript());
#endif
            return new HtmlString(builder.ToString());
        }

        #endregion // Render 

        #region Public Properties

        /// <summary>
        /// Resource string for the widget. Used in the loader dependent script generation.
        /// </summary>
        public override string Resource
        {
            get
            {
                return "igColorPicker";
            }
        }

        #endregion // Public Properties 
    }
}