#region using
using System;
using Microsoft.AspNetCore.Mvc;
using System.Text;

using System.Collections;
using System.Collections.Generic;
using System.Collections.Specialized;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Microsoft.AspNetCore.Mvc.Rendering;

using Constants = Infragistics.Web.Mvc.TagHelpers.PivotDataSelector.Constants.PivotDataSelectorTagHelper;
using Infragistics.Web.Mvc.Framework;
#endregion

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Class describing options available for the PivotDataSelector.
    /// </summary>
    public class PivotDataSelectorModel : LocalizationBaseModel
	{
        #region Constructor
        /// <summary>
        /// Create PivotDataSelectorModel
        /// </summary>
        public PivotDataSelectorModel()
        {
        }


        public PivotDataSelectorModel(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {
        }
        #endregion // Constructor

        #region Public Properties
        /// <summary>
        /// Sets the ID of the PivotDataSelector
        /// </summary>
        public string ID { get; set; }

        /// <summary>
        /// Sets custom attributes for main html element used by control
        /// </summary>
        /// <remarks>
        /// <p class="body">Dictionary of attributes passed to TagBuilder.MergeAttributes(value)</p>
        /// </remarks>
        [HtmlAttributeNotBound]
        public IDictionary<string, object> HtmlAttributes { get; set; }

        /// <summary>
        /// Gets or sets the width
        /// </summary>
        public string Width
        {
            get { return GetString("width"); }
            set { SetString("width", value); }
        }

        /// <summary>
        /// Gets or sets the height
        /// </summary>
        public string Height
        {
            get { return GetString("height"); }
            set { SetString("height", value); }
        }

        /// <summary>
        /// Gets or sets an instance of $.ig.OlapXmlaDataSource or $.ig.OlapFlatDataSource.
        /// </summary>
        [HtmlAttributeName(Constants.DataSourceAttributeName)]
        public string DataSource
        {
            get { return GetJSLiteral("dataSource"); }
            set { SetJSLiteral("dataSource", value); }
        }

        /// <summary>
        /// Gets or sets the ID of the data source widget.
        /// </summary>
        [HtmlAttributeName(Constants.DataSourceIdAttributeName)]
        public string DataSourceID { get; set; }

        /// <summary>
        /// Gets or sets the data source options used to create an instance of $.ig.OlapXmlaDataSource or $.ig.OlapFlatDataSource.
        /// </summary>
        [HtmlAttributeNotBound]
        public DataSourceOptions DataSourceOptions
        {
            get { return GetModel<DataSourceOptions>("dataSourceOptions"); }
            set { SetModel("dataSourceOptions", value); }
        }

        /// <summary>
        /// Gets or sets a value indicating whether to defer the update of the chnages to the data source the update method is called or the update layout button is clicked.
        /// </summary>
        public bool? DeferUpdate
        {
            get { return GetBool("deferUpdate"); }
            set { SetBool("deferUpdate", value); }
        }

        /// <summary>
        /// Gets or sets the drag and drop settings.
        /// </summary>
        [HtmlAttributeNotBound]
        public PivotDragAndDropSettings DragAndDropSettings
        {
            get { return GetModel<PivotDragAndDropSettings>("dragAndDropSettings"); }
            set { SetModel("dragAndDropSettings", value); }
        }

        /// <summary>
        /// Gets or sets a selector for the parent of the drop downs.
        /// </summary>
        public string DropDownParent
        {
            get { return GetString("dropDownParent"); }
            set { SetString("dropDownParent", value); }
        }

        /// <summary>
        /// Gets or sets a function that will be called to determine if an item can be moved in or dropped on an area of the data selector.
        /// </summary>
        public string CustomMoveValidation
        {
            get { return GetJSLiteral("customMoveValidation"); }
            set { SetJSLiteral("customMoveValidation", value); }
        }

        /// <summary>
        /// Gets or sets a value indicating whether to disable the drag and drop for the rows drop area and the ability to use filtering and remove items from it.
        /// </summary>
        public bool? DisableRowsDropArea
        {
            get { return GetBool("disableRowsDropArea"); }
            set { SetBool("disableRowsDropArea", value); }
        }

        /// <summary>
        /// Gets or sets a value indicating whether to disable the drag and drop for the columns drop area and the ability to use filtering and remove items from it.
        /// </summary>
        public bool? DisableColumnsDropArea
        {
            get { return GetBool("disableColumnsDropArea"); }
            set { SetBool("disableColumnsDropArea", value); }
        }

        /// <summary>
        /// Gets or sets a value indicating whether to disable the drag and drop for the measures drop area and the ability to use filtering and remove items from it.
        /// </summary>
        public bool? DisableMeasuresDropArea
        {
            get { return GetBool("disableMeasuresDropArea"); }
            set { SetBool("disableMeasuresDropArea", value); }
        }

        /// <summary>
        /// Gets or sets a value indicating whether to disable the drag and drop for the filters drop area and the ability to use filtering and remove items from it.
        /// </summary>
        public bool? DisableFiltersDropArea
        {
            get { return GetBool("disableFiltersDropArea"); }
            set { SetBool("disableFiltersDropArea", value); }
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