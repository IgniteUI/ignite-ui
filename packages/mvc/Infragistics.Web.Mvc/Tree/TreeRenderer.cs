using System;
using System.Collections.Generic;
using System.Web;
using System.Web.Mvc;
using System.Text;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Javascript definition renderer for the igTree control
    /// </summary>
    public class TreeRenderer: RendererBase
    {
        #region Members

        private HtmlHelper _helper;
        private TreeModel _model;

        #endregion

        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="TreeRenderer"/> class.
        /// </summary>
        /// <param name="helper">The html helper.</param>
        /// <param name="treeModel">The tree model.</param>
        public TreeRenderer(HtmlHelper helper, TreeModel treeModel)
        {
            if (treeModel == null)
				throw new ArgumentNullException("treeModel");

            _helper = helper;
            _model = treeModel;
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
                builder.Append(tagBuilder.ToString(TagRenderMode.Normal));
            }

			builder.Append("\r\n");
			builder.Append("<script type=\"text/javascript\">");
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