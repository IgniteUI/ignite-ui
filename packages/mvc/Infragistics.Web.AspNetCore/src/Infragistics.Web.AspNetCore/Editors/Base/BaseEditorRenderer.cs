using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.Extensions.WebEncoders;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;
using System.Text.Encodings.Web;

namespace Infragistics.Web.Mvc
{
    internal class BaseEditorRenderer<T> : RendererBase where T : BaseEditorModel
    {

        #region Members
        private T _model;
        private IHtmlHelper _helper;
        private string _id;
        #endregion

        internal BaseEditorRenderer(IHtmlHelper helper, T model) : base(helper)
        {
            if (model == null)
                throw new ArgumentNullException("model");
            this._helper = helper;
            this._model = model;
        }

        #region Methods
        /// <summary>
        /// Renders CheckboxEditor
        /// </summary>
        /// <returns></returns>
        internal string Render(bool useExistingElement = false)
        {
            _id = this._model.ID;
            if (string.IsNullOrEmpty(_id))
            {
                //Keep auto-generated value local so same model can be reused for multiple instances
                _id = this._helper.GenerateSequentialID(this._model.WidgetIdBase);
            }
            if (this._model.InputName != null)
            {
                this._model.SetObjectInternal("inputName", this._model.InputName);
            }
            StringBuilder builder = new StringBuilder();

            if (!useExistingElement)
            {
                builder.Append(BuildMainElement());
            }

            builder.Append("\n");
            builder.Append("<script type=\"text/javascript\">");
            builder.Append(this.StartString());

            builder.Append("$('");
            builder.Append("#" + _id);
            builder.Append("')." + this._model.WidgetName + "(");
            builder.Append(this._model.ToJson());
            builder.Append(");");

            builder.Append(this.EndString());
            builder.Append("</script>");
#if TRIAL
			builder.Append(ScriptFile.GetWatermarkScript());
#endif
            return builder.ToString();
        }

        protected virtual string BuildMainElement()
        {
            TagBuilder mainElem;

            // Test against the generic parameter to catch TextEditorTagHelper renders as well
            if (typeof(T) == typeof(TextEditorModel) &&
                (this._model as TextEditorModel).TextMode == TextEditorTextMode.Multiline)
            {
                // D.P. 7th Dec 2016 Bug 229808: Cannot initialize TextEditor with Multiline option - textarea/div element required
                mainElem = new TagBuilder("textarea");
            }
            else
            {
                mainElem = new TagBuilder("input");
            }
            // Generates and assign a sanitized ID:
            mainElem.GenerateId(_id, "");

            // D.P. 28th June 2016 Bug 221280: Incorrect ID with EditorFor and a nested object. Ensure consistent element/script ID when it's sanitized:
            _id = mainElem.Attributes["id"];

            if (this._model.HtmlAttributes != null) mainElem.MergeAttributes(this._model.HtmlAttributes);
            StringWriter writer = new StringWriter();
            mainElem.WriteTo(writer, System.Text.Encodings.Web.HtmlEncoder.Default);
            return writer.ToString();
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
                return "igEditors";
            }
        }

        #endregion //Public Properties
    }
}