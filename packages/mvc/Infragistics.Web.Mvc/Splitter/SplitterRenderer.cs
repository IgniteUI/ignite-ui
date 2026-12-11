using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.Text;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Javascript definition renderer for the igSplitter control
    /// </summary>
    public class SplitterRenderer: RendererBase
    {
        #region Members

        private HtmlHelper _helper;
        private SplitterModel _model;

        #endregion

        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="SplitterRenderer"/> class.
        /// </summary>
        /// <param name="helper">The html helper.</param>
        /// <param name="splitterModel">The splitter model.</param>
        public SplitterRenderer(HtmlHelper helper, SplitterModel splitterModel)
        {
            if (splitterModel == null)
                throw new ArgumentNullException("splitterModel");

            _helper = helper;
            _model = splitterModel;
        }

        #endregion

        #region Public Methods

        /// <summary>
        /// Renders this splitter model instance.
        /// </summary>
        /// <param name="useExistingElement">if set to <c>true</c> will render on the existing element with the corresponding ID instead of creating new element with the ID</param>
        /// <returns>igTree string</returns>
        public string Render(bool useExistingElement = false)
        {
            if (string.IsNullOrEmpty(this._model.ID))
			{
				this._model.ID = this._helper.GenerateSequentialID("Splitter");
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
			builder.Append("').igSplitter(");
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
			get { return "igSplitter"; }
		}

		#endregion //Public Properties

    }
}