using System;
using System.Collections.Generic;

using Microsoft.AspNetCore.Mvc;
using System.Text;
using Microsoft.AspNetCore.Mvc.Rendering;
using System.IO;
using Microsoft.Extensions.WebEncoders;
using System.Text.Encodings.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Javascript definition renderer for the igTree control
    /// </summary>
    public class TreeRenderer : RendererBase
    {
        #region Members

        private IHtmlHelper _helper;
        private TreeModel _model;

        #endregion

        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="TreeRenderer"/> class.
        /// </summary>
        /// <param name="helper">The html helper.</param>
        /// <param name="treeModel">The tree model.</param>
        public TreeRenderer(IHtmlHelper helper, TreeModel treeModel) : base(helper, treeModel)
        {
            if (treeModel == null)
                throw new System.ArgumentNullException("treeModel");

            _helper = helper;
            _model = treeModel;
        }

        public TreeRenderer(IHtmlHelper helper) : base(helper)
        {
            _helper = helper;
        }

        #endregion

        #region Public Methods

        /// <summary>
        /// Renders this tree model instance.
        /// </summary>
        /// <param name="useExistingElement">if set to <c>true</c> will render on the existing element with the corresponding ID instead of creating new element with the ID</param>
        /// <returns>igTree string</returns>
        public string Render(bool useExistingElement = false)
        {
            if (string.IsNullOrEmpty(this._model.ID))
            {
                this._model.ID = this._helper.GenerateSequentialID("Tree");
            }

            StringBuilder builder = new StringBuilder();

            if (!useExistingElement)
            {
                TagBuilder tagBuilder = new TagBuilder("div");
                tagBuilder.MergeAttribute("id", this._model.ID);
                tagBuilder.MergeAttributes(this._model.HtmlAttributes);
                StringWriter writer = new StringWriter();
                tagBuilder.WriteTo(writer, System.Text.Encodings.Web.HtmlEncoder.Default);
                builder.Append(writer);
            }

            builder.Append("\r\n");
            builder.Append("<script Type=\"text/javascript\">");
            builder.Append(this.StartString());
            builder.Append("$('#");
            builder.Append(this._model.ID);
            builder.Append("').igTree(");
            builder.Append(this._model.ToJson());
            builder.Append(");");
            builder.Append(this.EndString());
            builder.Append("</script>");

            return builder.ToString();
        }

        #endregion

        #region Public Properties

        /// <summary>
        /// Resource string for the widget. Used in the loader dependent script generation.
        /// </summary>
        public override string Resource
        {
            get { return "igTree"; }
        }

        #endregion //Public Properties

    }
}