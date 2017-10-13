using System;
using System.Collections.Generic;
using System.Linq;

using Microsoft.AspNetCore.Mvc;
using System.Text;
using Microsoft.AspNetCore.Mvc.Rendering;
using System.IO;
using Microsoft.Extensions.WebEncoders;
using System.Text.Encodings.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Javascript definition renderer for the igTileManager control
    /// </summary>
    public class TileManagerRenderer : RendererBase
    {
        #region Members

        private IHtmlHelper _helper;
        private TileManagerModel _model;

        #endregion

        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="TileManagerRenderer"/> class.
        /// </summary>
        /// <param name="helper">The helper.</param>
        /// <param name="tileManagerModel">The tile manager model.</param>
        /// <exception cref="System.System.ArgumentNullException">tileManagerModel</exception>
        public TileManagerRenderer(IHtmlHelper helper, TileManagerModel tileManagerModel) : base(helper)
        {
            if (tileManagerModel == null)
                throw new System.ArgumentNullException("tileManagerModel");

            this._helper = helper;
            this._model = tileManagerModel;
        }

        #endregion

        #region Public Methods

        /// <summary>
        /// Renders this tile manager model instance.
        /// </summary>
        /// <param name="useExistingElement">if set to <c>true</c> will render on the existing element with the corresponding ID instead of creating new element with the ID</param>
        /// <returns>igTileManager string</returns>
        public string Render(bool useExistingElement = false)
        {
            if (string.IsNullOrEmpty(this._model.ID))
            {
                this._model.ID = this._helper.GenerateSequentialID("TileManager");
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
            builder.Append("').igTileManager(");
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
            get { return "igTileManager"; }
        }

        #endregion
    }
}