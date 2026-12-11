#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Web;
using System.Web.Mvc;
#endregion // usings

namespace Infragistics.Web.Mvc
{
    internal class ColorPickerRenderer : RendererBase
    {
        #region Members

        private ColorPickerModel _model;
        private HtmlHelper _helper;

        #endregion // Members

        #region Constructor

        /// <summary>
        /// Constructor for ColorPickerRenderer
        /// </summary>
        /// <param name="helper"></param>
        /// <param name="model"></param>
        internal ColorPickerRenderer(HtmlHelper helper, ColorPickerModel model)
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
        public string Render(bool useExistingElement = false)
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
                tagBuilder.GenerateId(this._model.ID);
                string id = tagBuilder.Attributes["id"];

                tagBuilder.MergeAttribute("id", id);
                tagBuilder.MergeAttributes(this._model.HtmlAttributes);
                builder.Append(tagBuilder.ToString(TagRenderMode.Normal));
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
            return builder.ToString();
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