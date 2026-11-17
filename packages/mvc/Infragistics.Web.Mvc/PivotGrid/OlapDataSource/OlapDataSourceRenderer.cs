using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Text;
using System.Web.Mvc;
using System.Globalization;

namespace Infragistics.Web.Mvc
{
    internal class OlapDataSourceRenderer : RendererBase
    {
        #region Constructor
        public OlapDataSourceRenderer(HtmlHelper helper, OlapDataSourceModel model)
        {
            if (model == null)
                throw new ArgumentNullException("model");

            this._helper = helper;
            this._model = model;
        }
        #endregion //Constructor

        #region Public Methods
        /// <summary>
        /// Renders Olap data source
        /// </summary>
        /// <param name="useExistingElement">if set to <c>true</c> will render on the existing element with the corresponding ID instead of creating new element with the ID</param>
        /// <returns></returns>
        public string Render(bool useExistingElement = false)
        {
            if (string.IsNullOrEmpty(this._model.ID))
            {
                this._model.ID = this._helper.GenerateSequentialID("OlapDataSource");
            }
            string id = this._model.ID;

            StringBuilder builder = new StringBuilder();

            if (!useExistingElement)
            {
                TagBuilder input = new TagBuilder("input");
                input.MergeAttribute("id", id);
                input.MergeAttribute("type", "hidden");
                builder.Append(input.ToString(TagRenderMode.Normal));
            }

            builder.Append("\n");
            builder.Append("<script type=\"text/javascript\">");
            builder.Append(this.StartString());
            builder.Append("$('#");
            id = id.Replace(".", "\\\\.").Replace("[", "\\\\[").Replace("]", "\\\\]").Replace(":", "\\\\:");
            builder.Append(id);
            builder.Append("').igOlapDataSourceWidget(");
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
        private OlapDataSourceModel _model;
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
                    return "igPivotShared,igOlapXmlaDataSource";
                else if (this._model.DataSourceOptions.FlatDataOptions.DataSource != null || this._model.DataSourceOptions.FlatDataOptions.DataSourceUrl != null)
                    return "igPivotShared,igOlapFlatDataSource";
                else
                    return "igPivotShared";
            }
        }

        #endregion //Public Properties
    }
}