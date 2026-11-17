#region using
using System;
using Microsoft.AspNetCore.Mvc;
using System.Text;

using System.Collections;
using System.Collections.Generic;
using System.Collections.Specialized;
using Microsoft.AspNetCore.Razor.TagHelpers;

using Constants = Infragistics.Web.Mvc.TagHelpers.PivotGrid.Constants.PivotGridTagHelper;
using Microsoft.AspNetCore.Mvc.Rendering;
using Infragistics.Web.Mvc.Framework;

#endregion

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Class describing options available for the PivotGrid.
    /// </summary>
    public class PivotGridModel : LocalizationBaseModel
    {
        #region Constructor
        /// <summary>
        /// Create PivotGridModel
        /// </summary>
        public PivotGridModel()
        {
        }

        /// <summary>
        /// Instructor for injecting HtmlHelper into TagHelper
        /// </summary>
        /// <param name="htmlHelper">The HtmlHelper</param>
        public PivotGridModel(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {

        }
        #endregion // Constructor

        #region Public Properties
        /// <summary>
        /// Gets or sets the ID of the PivotGrid
        /// </summary>
        public string ID { get; set; }

        /// <summary>
        /// Sets custom attributes for the main html element used by the control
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
        [HtmlAttributeName(Constants.DataSource)]
        public string DataSource
        {
            get { return GetJSLiteral("dataSource"); }
            set { SetJSLiteral("dataSource", value); }
        }

        /// <summary>
        /// Gets or sets the ID of the data source widget.
        /// </summary>
        [HtmlAttributeName(Constants.DataSourceId)]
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
        /// Gets or sets a value indicating whether to defer the update of the chnages to the data source until the updateGrid method is called.
        /// </summary>
        public bool? DeferUpdate
        {
            get { return GetBool("deferUpdate"); }
            set { SetBool("deferUpdate", value); }
        }

        /// <summary>
        /// Gets or sets a value indicating whether a parent in the columns is in front of its children.
        /// </summary>
        public bool? IsParentInFrontForColumns
        {
            get { return GetBool("isParentInFrontForColumns"); }
            set { SetBool("isParentInFrontForColumns", value); }
        }

        /// <summary>
        /// Gets or sets a value indicating whether a parent in the rows is in front of its children.
        /// </summary>
        public bool? IsParentInFrontForRows
        {
            get { return GetBool("isParentInFrontForRows"); }
            set { SetBool("isParentInFrontForRows", value); }
        }

        /// <summary>
        /// Gets or sets a value indicating wheter the column headers should be arranged for compact header layout – each hieararchy is in a single row.
        /// </summary>
        public bool? CompactColumnHeaders
        {
            get { return GetBool("compactColumnHeaders"); }
            set { SetBool("compactColumnHeaders", value); }
        }

        /// <summary>
        /// Gets or sets a value indicating wheter the row headers should be arranged for compact header layout – each hieararchy is in a single row.
        /// </summary>
        public bool? CompactRowHeaders
        {
            get { return GetBool("compactRowHeaders"); }
            set { SetBool("compactRowHeaders", value); }
        }

        /// <summary>
        /// Gets or sets the indentation for every level row when the compactRowHeaders is set to true.
        /// </summary>
        public int? CompactRowHeaderIndentation
        {
            get { return GetInt("compactRowHeaderIndentation"); }
            set { SetInt("compactRowHeaderIndentation", value); }
        }

        /// <summary>
        /// Gets or sets the indentation for every level column when the compactColumnHeaders is set to true.
        /// </summary>
        public int? CompactColumnHeaderIndentation
        {
            get { return GetInt("compactColumnHeaderIndentation"); }
            set { SetInt("compactColumnHeaderIndentation", value); }
        }

        /// <summary>
        /// Gets or sets the default width of the row header.
        /// </summary>
        public int? DefaultRowHeaderWidth
        {
            get { return GetInt("defaultRowHeaderWidth"); }
            set { SetInt("defaultRowHeaderWidth", value); }
        }

        /// <summary>
        /// Gets or sets a value indicating whether the sorting of the value cells in columns is allowed.
        /// </summary>
        public bool? AllowSorting
        {
            get { return GetBool("allowSorting"); }
            set { SetBool("allowSorting", value); }
        }

        /// <summary>
        /// Gets or sets the default sort direction for the rows.
        /// </summary>
        public ListSortDirection? FirstSortDirection
        {
            get { return GetStringEnum<ListSortDirection>("firstSortDirection"); }
            set { SetStringEnum("firstSortDirection", value); }
        }

        /// <summary>
        /// Gets or sets a value indicating whether the header rows sorting is allowed.
        /// </summary>
        public bool? AllowHeaderRowsSorting
        {
            get { return GetBool("allowHeaderRowsSorting"); }
            set { SetBool("allowHeaderRowsSorting", value); }
        }

        /// <summary>
        /// Gets or sets a value indicating whether the header columns sorting is allowed.
        /// </summary>
        public bool? AllowHeaderColumnsSorting
        {
            get { return GetBool("allowHeaderColumnsSorting"); }
            set { SetBool("allowHeaderColumnsSorting", value); }
        }

        /// <summary>
        /// Gets or sets the level sort directions.
        /// </summary>
        [HtmlAttributeNotBound]
        public List<LevelSortDirection> LevelSortDirections
        {
            get { return GetIEnumerable<List<LevelSortDirection>>("levelSortDirections"); }
            set { SetIEnumerable("levelSortDirections", value); }
        }

        /// <summary>
        /// Gets or sets the default sort direction for the levels if no sort direction is specified in an item from the levelSortDirections option.
        /// </summary>
        public ListSortDirection? FirstLevelSortDirection
        {
            get { return GetStringEnum<ListSortDirection>("firstLevelSortDirection"); }
            set { SetStringEnum("firstLevelSortDirection", value); }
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
        /// Gets or sets a function that will be called to determine if an item can be moved in or dropped on an area of the pivot grid.
        /// </summary>
        public string CustomMoveValidation
        {
            get { return GetJSLiteral("customMoveValidation"); }
            set { SetJSLiteral("customMoveValidation", value); }
        }

        /// <summary>
        /// Gets or sets the options specific to the igGrid that will render the pivot grid view.
        /// </summary>
        [HtmlAttributeNotBound]
        public GridOptions GridOptions
        {
            get { return GetModel<GridOptions>("gridOptions"); }
            set { SetModel("gridOptions", value); }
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

        /// <summary>
        /// Gets or sets a value indicating whether to hide the rows drop area.
        /// </summary>
        public bool? HideRowsDropArea
        {
            get { return GetBool("hideRowsDropArea"); }
            set { SetBool("hideRowsDropArea", value); }
        }

        /// <summary>
        /// Gets or sets a value indicating whether to hide the columns drop area.
        /// </summary>
        public bool? HideColumnsDropArea
        {
            get { return GetBool("hideColumnsDropArea"); }
            set { SetBool("hideColumnsDropArea", value); }
        }

        /// <summary>
        /// Gets or sets a value indicating whether to hide the measures drop area.
        /// </summary>
        public bool? HideMeasuresDropArea
        {
            get { return GetBool("hideMeasuresDropArea"); }
            set { SetBool("hideMeasuresDropArea", value); }
        }

        /// <summary>
        /// Gets or sets a value indicating whether to hide the filters drop area.
        /// </summary>
        public bool? HideFiltersDropArea
        {
            get { return GetBool("hideFiltersDropArea"); }
            set { SetBool("hideFiltersDropArea", value); }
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