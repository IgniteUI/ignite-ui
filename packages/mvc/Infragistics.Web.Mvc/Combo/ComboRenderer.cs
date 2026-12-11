#region using
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Text;
using System.Web.Mvc;
using System.Globalization;
#endregion

namespace Infragistics.Web.Mvc
{
    internal class ComboRenderer : RendererBase
    {
        #region Members
        private ComboModel _model;
        private HtmlHelper _helper;
        #endregion
        
        #region Constructor
        /// <summary>
        /// Constructor for ComboRenderer
        /// </summary>
        /// <param name="helper"></param>
        /// <param name="model"></param>
        public ComboRenderer(HtmlHelper helper, ComboModel model)
        {
            if (model == null)
                throw new ArgumentNullException("model");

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
        public string Render(bool useExistingElement = false)
        {
            ComboModel model = this._model;
            string id = model.InputName, customID = model.ID;
            if (string.IsNullOrEmpty(id))
                id = customID;
            // try to check if ID is a custom value
            // if it is, then use it instead of InputName
            else if (!string.IsNullOrEmpty(customID))
            {
                // R.K. 12th April 2017 #235458: ID option doesn't work when InputName string consists of prefix and ID that are concatenated by period(.) (e.g., "somePrefix.someId")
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
                // September 16, 2015 - Start using div html element instead of span, in order correct html to be rendered
                TagBuilder div = new TagBuilder("div");

				// H.A. 27th July 2016 Bug 221400- Incorrect ID for Combo when utilizing ComboFor MVC helper with a model with a nested object
				div.GenerateId(id);
				id = div.Attributes["id"];

				div.MergeAttribute("id", id);
                div.MergeAttributes(model.HtmlAttributes);
                builder.Append(div.ToString(TagRenderMode.Normal));
            }

            builder.Append("\r\n");
            builder.Append("<script type=\"text/javascript\">//<!--<![CDATA[\n");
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
            return builder.ToString();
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