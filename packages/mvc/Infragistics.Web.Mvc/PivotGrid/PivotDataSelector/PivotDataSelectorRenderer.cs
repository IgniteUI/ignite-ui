using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Text;
using System.Web.Mvc;
using System.Globalization;

namespace Infragistics.Web.Mvc
{
    internal class PivotDataSelectorRenderer : RendererBase
    {
        #region Constructor
        public PivotDataSelectorRenderer(HtmlHelper helper, PivotDataSelectorModel model)
        {
            if (model == null)
                throw new ArgumentNullException("model");

            this._helper = helper;
            this._model = model;
        }
        #endregion //Constructor

        #region Public Methods
        /// <summary>
        /// Renders Pivot data selector
        /// </summary>
        /// <param name="useExistingElement">if set to <c>true</c> will render on the existing element with the corresponding ID instead of creating new element with the ID</param>
        /// <returns></returns>
        public string Render(bool useExistingElement = false)
        {
            if (string.IsNullOrEmpty(this._model.ID))
            {
                this._model.ID = this._helper.GenerateSequentialID("PivotDataSelector");
            }
            string id = this._model.ID;

            StringBuilder builder = new StringBuilder();

            if (!useExistingElement)
            {
                TagBuilder div = new TagBuilder("div");
                div.MergeAttribute("id", id);
                div.MergeAttributes(this._model.HtmlAttributes);
                builder.Append(div.ToString(TagRenderMode.Normal));
            }

            builder.Append("\n");
            builder.Append("<script type=\"text/javascript\">");
            builder.Append(this.StartString());
            builder.Append("$('#");
            id = id.Replace(".", "\\\\.").Replace("[", "\\\\[").Replace("]", "\\\\]").Replace(":", "\\\\:");
            builder.Append(id);
            builder.Append("').igPivotDataSelector(");
            builder.Append(this._model.ToJson());
            builder.Append(");");
            builder.Append(this.EndString());
            builder.Append("</script>");

#if TRIAL
			builder.Append(ScriptFile.GetWatermarkScript());
#endif

            return builder.ToString();
        }
        #endregion //Public Methods

        #region Members
        private PivotDataSelectorModel _model;
        private HtmlHelper _helper;
        #endregion

        #region Public Properties

        /// <summary>
        /// Resource string for the widget. Used in the loader dependent script generation.
        /// </summary>
        public override string Resource
        {
            get
            {
                if (this._model.DataSourceOptions.XmlaOptions.ServerUrl != null)
                    return "igPivotDataSelector,igOlapXmlaDataSource";
                else if (this._model.DataSourceOptions.FlatDataOptions.DataSource != null || this._model.DataSourceOptions.FlatDataOptions.DataSourceUrl != null)
                    return "igPivotDataSelector,igOlapFlatDataSource";
                else
                    return "igPivotDataSelector";
            }
        }

        #endregion //Public Properties

    }
}