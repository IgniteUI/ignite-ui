#region using
using System;
using System.Web.Mvc;
using System.Text;
using System.Web.Routing;
using System.Collections;
using System.Collections.Generic;
using System.Collections.Specialized;
using Infragistics.Web.Mvc.Framework;
#endregion

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Class describing options available for the PivotView.
    /// </summary>
    public class PivotViewModel : LocalizationBaseModel
    {
        #region Constructor
        /// <summary>
        /// Create PivotViewModel
        /// </summary>
        public PivotViewModel()
        {
        }
        #endregion // Constructor

        #region Public Properties
        /// <summary>
        /// Sets the ID of the PivotView
        /// </summary>
        public string ID { get; set; }

        /// <summary>
        /// Sets custom attributes for main html element used by control
        /// </summary>
        /// <remarks>
        /// <p class="body">Dictionary of attributes passed to TagBuilder.MergeAttributes(value)</p>
        /// </remarks>
        public IDictionary<string, object> HtmlAttributes { get; set; }

        /// <summary>
        /// Sets the width
        /// </summary>
        public string Width
        {
            get { return GetString("width"); }
            set { SetString("width", value); }
        }

        /// <summary>
        /// Sets the height
        /// </summary>
        public string Height
        {
            get { return GetString("height"); }
            set { SetString("height", value); }
        }

        /// <summary>
        /// Gets or sets an instance of $.ig.OlapXmlaDataSource or $.ig.OlapFlatDataSource.
        /// </summary>
        public string DataSource
        {
            get { return GetJSLiteral("dataSource"); }
            set { SetJSLiteral("dataSource", value); }
        }

        /// <summary>
        /// Gets or sets the ID of the data source widget.
        /// </summary>
        public string DataSourceID { get; set; }

        /// <summary>
        /// Gets or sets the data source options used to create an instance of $.ig.OlapXmlaDataSource or $.ig.OlapFlatDataSource.
        /// </summary>
        public DataSourceOptions DataSourceOptions
        {
            get { return GetModel<DataSourceOptions>("dataSourceOptions"); }
            set { SetModel("dataSourceOptions", value); }
        }

        /// <summary>
        /// Gets or sets the configuration settings that will be assigned to the igPivotGrid widget.
        /// </summary>
        public PivotGridModel PivotGridOptions
        {
            get { return GetModel<PivotGridModel>("pivotGridOptions"); }
            set { SetModel("pivotGridOptions", value); }
        }

        /// <summary>
        /// Gets or sets the configuration settings that will be assigned to the igPivotDataSelector widget.
        /// </summary>
        public PivotDataSelectorModel DataSelectorOptions
        {
            get { return GetModel<PivotDataSelectorModel>("dataSelectorOptions"); }
            set { SetModel("dataSelectorOptions", value); }
        }

        /// <summary>
        /// Gets or sets the configuration settings for the panel containing the igPivotGrid.
        /// </summary>
        public PivotGridPanelSettings PivotGridPanel
        {
            get { return GetModel<PivotGridPanelSettings>("pivotGridPanel"); }
            set { SetModel("pivotGridPanel", value); }
        }

        /// <summary>
        /// Gets or sets the configuration settings for the panel containing the igPivotDataSelector.
        /// </summary>
        public DataSelectorPanelSettings DataSelectorPanel
        {
            get { return GetModel<DataSelectorPanelSettings>("dataSelectorPanel"); }
            set { SetModel("dataSelectorPanel", value); }
        }

        private void ProcessDataSource()
        {
            if (!string.IsNullOrEmpty(this.DataSourceID))
            {
                var id = this.DataSourceID.Replace(".", "\\\\.").Replace("[", "\\\\[").Replace("]", "\\\\]").Replace(":", "\\\\:");
                this.SetJSLiteral("dataSource", string.Format("$('#{0}').data('igOlapDataSourceWidget').dataSource()", id));
            }
        }

        /// <summary>
        /// <see cref="ModelBase.JsonFromModelStore(IDictionary&lt;string, object&gt;)"/>
        /// </summary>
        /// <param name="store"></param>
        /// <returns></returns>
        protected override string JsonFromModelStore(IDictionary<string, object> store)
        {
            this.ProcessDataSource();
            return base.JsonFromModelStore(store);
        }
        #endregion // Public Properties
    }
}