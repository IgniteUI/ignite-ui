using System;
using System.Collections.Generic;
using System.Linq;

using System.Text;

using System.Globalization;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using System.IO;
using Microsoft.Extensions.WebEncoders;
using System.Text.Encodings.Web;

namespace Infragistics.Web.Mvc
{
    internal class EditorRenderer : RendererBase
    {
        #region Constructor
        public EditorRenderer(HtmlHelper helper, IEditorModel model) : base(helper)
        {
            if (model == null)
                throw new ArgumentNullException("model");

            this._helper = helper;
            this._model = model;
        }
        #endregion //Constructor

        #region Public Methods
        public string Render()
        {
            string id = this._model.InputName, customID = this._model.ID;
            if (string.IsNullOrEmpty(id))
                id = customID;
            // try to check if ID is a custom value
            // if it is, then use it instead of InputName
            else if (!string.IsNullOrEmpty(customID))
            {
                id = customID;
            }
            if (string.IsNullOrEmpty(id))
            {
                id = this._helper.GenerateSequentialID(this._model.IDPrefix);
            }
            bool span = this._model.IsSpan;
            TagRenderMode tagMode = TagRenderMode.Normal;
            if (string.IsNullOrEmpty(this._model.InputName))
            {
                this._model.InputName = id;
            }

            if (this._model is INumericEditorModel)
            {
                //set the decimal separator to be used for storing the value - "_vsFormat" option
                ((INumericEditorModel)this._model).ServerDecimalSeparator =
                    CultureInfo.CurrentCulture.NumberFormat.NumberDecimalSeparator;
            }

            TagBuilder visibleInputTB;
            if (this._model is TextEditorModel)
            {
                TextEditorTextMode? textMode = ((TextEditorModel)this._model).TextMode;

                if (textMode == TextEditorTextMode.Multiline)
                {
                    visibleInputTB = new TagBuilder(span ? "span" : "textarea");
                }
                else
                {
                    visibleInputTB = new TagBuilder(span ? "span" : "input");
                    if (!span)
                        tagMode = TagRenderMode.SelfClosing;
                    if (!span && textMode == TextEditorTextMode.Password)
                        visibleInputTB.MergeAttribute("type", "password");
                }
            }
            else
            {
                visibleInputTB = new TagBuilder(span ? "span" : "input");
                if (!span)
                    tagMode = TagRenderMode.SelfClosing;
            }
            visibleInputTB.TagRenderMode = tagMode;
            visibleInputTB.MergeAttributes(this._model.HtmlAttributes);
            visibleInputTB.MergeAttribute("id", id);
            TagBuilder hiddenInputTB = new TagBuilder("input");
            hiddenInputTB.TagRenderMode = TagRenderMode.SelfClosing;
            hiddenInputTB.MergeAttribute("type", "hidden");
            hiddenInputTB.MergeAttribute("name", this._model.InputName);
            StringBuilder builder = new StringBuilder();
            builder.Append(visibleInputTB.ToString());
            StringWriter writer = new StringWriter();
            visibleInputTB.WriteTo(writer, System.Text.Encodings.Web.HtmlEncoder.Default);
            builder.Append(writer);
            builder.Append("<script type=\"text/javascript\">//<!--<![CDATA[\n");
            builder.Append(this.StartString());
            builder.Append("$('#");
            id = id.Replace(".", "\\\\.").Replace("[", "\\\\[").Replace("]", "\\\\]").Replace(":", "\\\\:");
            builder.Append(id);
            builder.Append("').igEditor(");
            builder.Append(this._model.ToJson());
            builder.Append(");");
            builder.Append(this.EndString());
            builder.Append("\n//]]>--></script>");

#if TRIAL
			builder.Append(ScriptFile.GetWatermarkScript());
#endif

            return builder.ToString();
        }
        #endregion //Public Methods

        #region Members
        private IEditorModel _model;
        private HtmlHelper _helper;
        #endregion

        #region Public Properties

        /// <summary>
        /// Resource string for the widget. Used in the loader dependent script generation.
        /// </summary>
        public override string Resource
        {
            get { return "igEditors"; }
        }

        #endregion //Public Properties

    }
}