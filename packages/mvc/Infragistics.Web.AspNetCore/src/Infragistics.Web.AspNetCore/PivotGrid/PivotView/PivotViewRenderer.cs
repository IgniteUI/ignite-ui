using System;
using System.Collections.Generic;
using System.Linq;

using System.Text;
using Microsoft.AspNetCore.Mvc;
using System.Globalization;
using Microsoft.AspNetCore.Mvc.Rendering;
using System.IO;
using Microsoft.Extensions.WebEncoders;
using System.Text.Encodings.Web;

namespace Infragistics.Web.Mvc
{
    internal class PivotViewRenderer : RendererBase
    {
        #region Constructor
        public PivotViewRenderer(IHtmlHelper helper, PivotViewModel model) : base(helper)
        {
            if (model == null)
                throw new System.ArgumentNullException("model");

            this._helper = helper;
            this._model = model;
        }
        #endregion //Constructor

        #region Public Methods
        /// <summary>
        /// Renders Pivot view
        /// </summary>
        /// <param name="useExistingElement">if set to <c>true</c> will render on the existing element with the corresponding ID instead of creating new element with the ID</param>
        /// <returns></returns>
        public string Render(bool useExistingElement = false)
        {
            if (string.IsNullOrEmpty(this._model.ID))
            {
                this._model.ID = this._helper.GenerateSequentialID("PivotView");
            }
            string id = this._model.ID;

            StringBuilder builder = new StringBuilder();

            if (!useExistingElement)
            {
                TagBuilder div = new TagBuilder("div");
                div.MergeAttribute("id", id);
                div.MergeAttributes(this._model.HtmlAttributes);
                StringWriter writer = new StringWriter();
                div.WriteTo(writer, System.Text.Encodings.Web.HtmlEncoder.Default);
                builder.Append(writer);
            }

            builder.Append("\n");
            builder.Append("<script Type=\"text/javascript\">");
            builder.Append(this.StartString());
            builder.Append("$('#");
            id = id.Replace(".", "\\\\.").Replace("[", "\\\\[").Replace("]", "\\\\]").Replace(":", "\\\\:");
            builder.Append(id);
            builder.Append("').igPivotView(");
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
        private PivotViewModel _model;
        private IHtmlHelper _helper;
        #endregion

        #region Public Properties

        private void IdentifyGridFeatures(PivotViewModel model, List<string> result)
        {
            foreach (GridFeature feature in model.PivotGridOptions.GridOptions.Features)
            {
                if (!result.Contains(feature.Name))
                {
                    result.Add(feature.Name);
                }
            }
        }

        /// <summary>
        /// Resource string for the widget. Used in the loader dependent script generation.
        /// </summary>
        public override string Resource
        {
            get
            {
                StringBuilder res = new StringBuilder();
                res.Append("igPivotView");

                if (this._model.DataSourceOptions.XmlaOptions.ServerUrl != null)
                    res.Append(",igOlapXmlaDataSource");
                else if (this._model.DataSourceOptions.FlatDataOptions.DataSource != null || this._model.DataSourceOptions.FlatDataOptions.DataSourceUrl != null)
                    res.Append(",igOlapFlatDataSource");

                List<string> gridFeatures = new List<string>();
                this.IdentifyGridFeatures(this._model, gridFeatures);
                if (gridFeatures.Count > 0)
                {
                    res.Append(",igGrid");
                    foreach (string feature in gridFeatures)
                    {
                        res.Append(".");
                        res.Append(feature);
                    }
                }
                return res.ToString();
            }
        }

        #endregion //Public Properties

    }
}