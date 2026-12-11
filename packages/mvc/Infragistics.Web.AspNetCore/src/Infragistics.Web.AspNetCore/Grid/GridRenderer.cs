#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

using Microsoft.AspNetCore.Mvc;

using Microsoft.AspNetCore.Mvc.Rendering;
using System.IO;
using Microsoft.Extensions.WebEncoders;
using System.Text.Encodings.Web;
using Microsoft.AspNetCore.Html;
#endregion //usings

namespace Infragistics.Web.Mvc
{
    #region GridRenderer
    /// <summary>
    /// renders initial javascript for the control
    /// </summary>
    public class GridRenderer : RendererBase
    {
        #region Members
        // private GridModel _model;
        private IHtmlHelper _helper;
        #endregion

        #region Constructor
        /// <summary>
        /// Default constructor
        /// </summary>
        public GridRenderer(IHtmlHelper helper) : base(helper)
        {

        }

        /// <summary>
        /// grid renderer constructur
        /// </summary>
		/// <param name="helper"></param>
        /// <param name="model"></param>
		public GridRenderer(IHtmlHelper helper, IGridModel model) : base(helper)
        {
            this._helper = helper;
            this.Model = model;
        }
        #endregion //Constructor

        /// <summary>
        /// reference to the grid model
        /// </summary>
        public IGridModel Model { get; set; }

        /// <summary>
        /// renders the initialization string
        /// </summary>
        /// <returns></returns>
        public HtmlString Render(IGridModel model)
        {
            this.Model = model;
            return this.Render();
        }

        /// <summary>
        /// renders initialization code which is comprised of the container element, with the ID equal to that of the model ID, followed by
        /// a script block with the jQuery UI widget initialization code
        /// </summary>
        /// <param name="useExistingElement">if set to <c>true</c> will render on the existing element with the corresponding ID instead of creating new element with the ID</param>
        /// <returns></returns>
        public HtmlString Render(bool useExistingElement = false)
        {
            if (string.IsNullOrEmpty(this.Model.ID))
            {
                this.Model.ID = this._helper.GenerateSequentialID("Grid");
            }

            if (this.Model.LocalSchemaTransform == null)
            {
	            if (this.Model.Columns != null)
	            {
		            this.Model.LocalSchemaTransform = this.Model.Columns.Any(c => c.DataType == "date" || c.DataType == "time");
	            }
	            else
	            {
		            this.Model.LocalSchemaTransform = false;
	            }
            }
            StringBuilder builder = new StringBuilder();

            if (!useExistingElement)
            {
                TagBuilder tagBuilder = new TagBuilder("table");
                tagBuilder.MergeAttribute("id", this.Model.ID);
                tagBuilder.MergeAttributes(this.Model.HtmlAttributes);
                StringWriter writer = new StringWriter();
                tagBuilder.WriteTo(writer, System.Text.Encodings.Web.HtmlEncoder.Default);
                builder.Append(writer);
            }

            builder.Append("\r\n");
            builder.Append("<script Type=\"text/javascript\">");
            builder.Append(this.StartString());
            builder.Append("$('#");
            builder.Append(this.Model.ID);
            // we need to detect whether to render igGrid or igHierarchicalGrid, based on the presence of column layouts
            if (this.Model.ColumnLayouts.Count > 0)
            {
                builder.Append("').igHierarchicalGrid(");
            }
            else
            {
                builder.Append("').igGrid(");

            }
            builder.Append(this.Model.ToJson());
            builder.Append(");");
            builder.Append(this.EndString());
            builder.Append("</script>");

#if TRIAL
            builder.Append(ScriptFile.GetWatermarkScript());
#endif
            return new HtmlString(builder.ToString());
        }

        /*
        /// <summary>
        /// render widget options 
        /// </summary>
        /// <returns></returns>
        private string RenderOptions()
        {
            StringBuilder builder = new StringBuilder();
            builder.Append('{');
            if (this.Model.Columns.Count > 0)
            {
                this.RenderColumns(builder);
                builder.Append(", ");
            }
            builder.Append("width: " + (string.IsNullOrEmpty(this.Model.Width) ? "null" : "'" + this.Model.Width + "'") + ",");
            builder.Append("height: " + (string.IsNullOrEmpty(this.Model.Height) ? "null" : "'" + this.Model.Height + "'") + ",");
            builder.Append("avgRowHeight: " + (string.IsNullOrEmpty(this.Model.AvgRowHeight) ? "null" : "'" + this.Model.AvgRowHeight + "'") + ",");
            builder.Append("defaultColumnWidth: " + (string.IsNullOrEmpty(this.Model.DefaultColumnWidth) ? "null" : "'" + this.Model.DefaultColumnWidth + "'") + ",");
            builder.Append("autoGenerateColumns: false,");
            builder.Append("virtualization: " + this.Model.Virtualization.ToString().ToLower() + ",");
            builder.Append("rowVirtualization: " + this.Model.RowVirtualization.ToString().ToLower() + ",");
            builder.Append("columnVirtualization: " + this.Model.ColumnVirtualization.ToString().ToLower() + ",");
         //   builder.Append("headerTemplate: " + (string.IsNullOrEmpty(this.Model.HeaderTemplate) ? "null" : "'" + this.Model.HeaderTemplate + "'") + ",");
            builder.Append("rowTemplate: " + (string.IsNullOrEmpty(this.Model.RowTemplate) ? "null" : "'" + this.Model.RowTemplate + "'") + ",");
            builder.Append("jQueryTemplating: " + this.Model.JQueryTemplating.ToString().ToLower() + ",");
            builder.Append("updateUrl: " + (string.IsNullOrEmpty(this.Model.UpdateUrl) ? "null" : "'" + this.Model.UpdateUrl + "'") + ",");
            if (!string.IsNullOrEmpty(this.Model.DataSourceUrl))
            {
                if (this.Model.DataView != null)
                {
                    builder.Append("dataSourceUrl: '" + this.Model.DataSourceUrl + "',");
                    JavaScriptSerializer serializer = new JavaScriptSerializer() { MaxJsonLength = Int32.MaxValue, RecursionLimit = 100 };
                    // serialize what's been set to DataSource directly. 
                    this.Model.ClientDataSourceType = ClientDataSourceType.JSON;
                    builder.Append("dataSource: " + serializer.Serialize(this.Model.DataView.Data) + ",");
                }
                else
                {
                    builder.Append("dataSource: '" + this.Model.DataSourceUrl + "',");
                }
            }
          //  else
          //  {
          //      JavaScriptSerializer serializer = new JavaScriptSerializer() { MaxJsonLength = Int32.MaxValue, RecursionLimit = 100 };
                // serialize what's been set to DataSource directly. 
           //     this.Model.ClientDataSourceType = ClientDataSourceType.JSON;
          //      builder.Append("dataSource: " + serializer.Serialize(this.Model.DataView.Data) + ",");
           // }
            if (this.Model.ClientDataSourceType != ClientDataSourceType.NotSet && this.Model.DataView != null)
            {
                builder.Append("dataSourceType: '" + this.GetDataSourceType(Model.ClientDataSourceType) + "',");
            }
            builder.Append("responseDataKey: " + (string.IsNullOrEmpty(this.Model.ResponseDataKey) ? "null" : "'" + this.Model.ResponseDataKey + "'") + ",");
            builder.Append("primaryKey: " + (string.IsNullOrEmpty(this.Model.PrimaryKey) ? "null" : "'" + this.Model.PrimaryKey + "'") + ",");
            builder.Append("showHeader: " + this.Model.ShowHeader.ToString().ToLower() + ",");
           // builder.Append("showFooter: " + this.Model.ShowFooter.ToString().ToLower() + ",");
            builder.Append("fixedHeaders: " + this.Model.FixedHeaders.ToString().ToLower() + ",");
           // builder.Append("fixedFooters: " + this.Model.FixedFooters.ToString().ToLower() + ",");
            builder.Append("caption: " + (string.IsNullOrEmpty(this.Model.Caption) ? "null" : "'" + this.Model.Caption + "'") + ",");
            //builder.Append("scrollbars: " + this.Model.Scrollbars.ToString().ToLower() + ",");
            builder.Append("accessibilityRendering: " + this.Model.AccessibilityRendering.ToString().ToLower() + ",");
            builder.Append("localSchemaTransform: " + this.Model.LocalSchemaTransform.ToString().ToLower() + ",");
            builder.Append("tabIndex: " + this.Model.TabIndex);
            if (this.Model.Features.Count > 0)
            {
                builder.Append(",");
                this.RenderFeatures(builder);
               // builder.Append(",");
            }
            builder.Append('}');
            return builder.ToString();
        }
         */

        /*
        #region Render Grid Features options (JSON)
        /// <summary>
        /// an array of feature object definitions
        /// </summary>
        /// <param name="builder"></param>
        /// <returns></returns>
        private void RenderFeatures(StringBuilder builder)
        {
            builder.Append("features: [");
            //int count = 0;
            foreach (GridFeature feature in this.Model.Features)
            {
                
                builder.Append("{ name:'" + feature.Name + "', ");
                feature.RenderOptions(builder);
                builder.Append("}");
                if (count < this.Model.Features.Count - 1)
                {
                    builder.Append(",");
                }
                count++;
                 
                feature.ToJson();
            }
            builder.Append("]");
        }
        #endregion // Render Grid Features options (JSON)

        #region Render Grid Columns options (JSON)
        /// <summary>
        /// columns: [
		///			{name:"Country Code", keyField:"Code", width: "100px" , dataType:"string"},
        /// </summary>
        private void RenderColumns(StringBuilder builder)
        {
            builder.Append("columns: [");
           // int i = 0;
            foreach (GridColumn column in this.Model.Columns)
            {
                
                builder.Append("{ headerText: '" + column.HeaderText + "', key: '" + column.Key + "', width: " + 
                    (column.Width == null ? "null" : "'" + column.Width + "'") + ", dataType: '" + column.DataType +
                    (column.FormatterFunction == null ? "'" : ("', formatter: " + column.FormatterFunction)) + "}");
                if (i < this.Model.Columns.Count - 1)
                {
                    builder.Append(",");
                }
                i++;
                
                column.ToJson();
            }
            builder.Append("]");
        }
        #endregion // Render Grid Columns options (JSON)
        */
        // L.A. 11 October 2012 - Fixing bug #124051
        // A JS error is raised when a root grid row is expanded because the child grid has a feature (Sorting) which isn't registered by the igLoader
        private void IdentifyGridFeaturesRecursive(IGridModel model, List<string> result)
        {
            foreach (GridFeature feature in model.Features)
            {
                if (!result.Contains(feature.Name))
                {
                    result.Add(feature.Name);
                }
            }
            foreach (GridColumnLayoutModel layout in model.ColumnLayouts)
            {
                IdentifyGridFeaturesRecursive(layout, result);
            }
        }
        #region Public Properties

        /// <summary>
        /// Resource string for the widget. Used in the loader dependent script generation.
        /// </summary>
        public override string Resource
        {
            get
            {
                StringBuilder res = new StringBuilder();
                List<string> gridFeatures = new List<string>();
                this.IdentifyGridFeaturesRecursive(this.Model, gridFeatures);
                if (this.Model.ColumnLayouts.Count > 0)
                    res.Append("igHierarchicalGrid");
                else
                    res.Append("igGrid");
                // L.A. 11 October 2012 - Fixing bug #124051
                // A JS error is raised when a root grid row is expanded because the child grid has a feature (Sorting) which isn't registered by the igLoader
                foreach (string feature in gridFeatures)
                {
                    res.Append(".");
                    res.Append(feature);
                }
                return res.ToString();
            }
        }

        #endregion //Public Properties

    }
    #endregion
}