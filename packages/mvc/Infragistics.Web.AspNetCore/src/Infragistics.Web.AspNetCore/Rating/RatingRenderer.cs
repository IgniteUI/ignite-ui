using System;

using System.Text;
using System.Globalization;
using Microsoft.AspNetCore.Mvc.Rendering;
using System.IO;
using Microsoft.Extensions.WebEncoders;
using System.Text.Encodings.Web;
using Microsoft.AspNetCore.Html;

namespace Infragistics.Web.Mvc
{
    internal class RatingRenderer : RendererBase
    {
        #region Constructor
        public RatingRenderer(IHtmlHelper helper, RatingModel model) : base(helper)
        {
            if (model == null)
                throw new System.ArgumentNullException("model");

            this._helper = helper;
            this._model = model;
        }
        #endregion //Constructor

        #region Public Methods
        public HtmlString Render()
        {
            string id = this._model.InputName, customID = this._model.ID;
            if (string.IsNullOrEmpty(id))
                id = customID;
            // try to check if ID is a custom value
            // if it is, then use it instead of InputName
            else if (!string.IsNullOrEmpty(customID))
            {
                int i = id.LastIndexOf(customID);
                if (i < 0 || id.Length != i + customID.Length || (i > 0 && char.IsLetterOrDigit(id[i - 1])))
                    id = customID;
            }
            if (string.IsNullOrEmpty(id))
            {
                id = this._helper.GenerateSequentialID("Rating");
            }
            if (string.IsNullOrEmpty(this._model.InputName))
            {
                this._model.InputName = id;
            }
            //set the decimal separator to be used for storing the value - "_vsFormat" option
            this._model.ServerDecimalSeparator =
                CultureInfo.CurrentCulture.NumberFormat.NumberDecimalSeparator;

            TagBuilder input = new TagBuilder("input");
            input.TagRenderMode = TagRenderMode.SelfClosing;
            input.MergeAttribute("name", this._model.InputName);
            input.MergeAttribute("type", "hidden");
            TagBuilder div = new TagBuilder("div");
            div.MergeAttribute("id", id);
            div.MergeAttributes(this._model.HtmlAttributes);
            StringWriter writer = new StringWriter();
            input.WriteTo(writer, System.Text.Encodings.Web.HtmlEncoder.Default);
            div.InnerHtml.AppendHtml(writer.ToString());

            StringBuilder builder = new StringBuilder();
            StringWriter divWriter = new StringWriter();
            div.WriteTo(divWriter, System.Text.Encodings.Web.HtmlEncoder.Default);
            builder.Append(divWriter);
            builder.Append("\n");
            builder.Append("<script Type=\"text/javascript\">");
            builder.Append(this.StartString());
            builder.Append("$('#");
            id = id.Replace(".", "\\\\.").Replace("[", "\\\\[").Replace("]", "\\\\]").Replace(":", "\\\\:");
            builder.Append(id);
            builder.Append("').igRating(");
            builder.Append(this._model.ToJson());
            builder.Append(");");
            builder.Append(this.EndString());
            builder.Append("</script>");

#if TRIAL
			builder.Append(ScriptFile.GetWatermarkScript());
#endif

            return new HtmlString(builder.ToString());
        }
        #endregion //Public Methods

        #region Members
        private RatingModel _model;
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
                return "igRating";
            }
        }

        #endregion //Public Properties

    }
}