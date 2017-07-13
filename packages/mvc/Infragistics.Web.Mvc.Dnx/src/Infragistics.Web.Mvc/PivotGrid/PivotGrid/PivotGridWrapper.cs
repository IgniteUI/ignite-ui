#region using
using System;
using Microsoft.AspNetCore.Mvc;
using System.Text;

using System.Collections;
using System.Collections.Generic;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Html;
#endregion

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="PivotGridModel"/> model.
    /// </summary>
    public class PivotGridWrapper
    {
        #region Members
        private IHtmlHelper _helper;
        #endregion // Members

        #region Public properties
        /// <summary>
        /// A reference to the model for this wrapper.
        /// </summary>
        public PivotGridModel Model { get; set; }
        #endregion

        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        /// <param name="helper"></param>
        public PivotGridWrapper(IHtmlHelper helper)
        {
            this._helper = helper;
            this.Model = new PivotGridModel();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="model"></param>
        public PivotGridWrapper(PivotGridModel model)
        {
            this.Model = model;
        }
        #endregion //Constructor

        #region Setters (Chaining)
        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridModel.ID"/>
        /// </summary>
        /// <param name="id"></param>
        /// <returns>self</returns>
        public PivotGridWrapper ID(string id)
        {
            this.Model.ID = id;
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridModel.HtmlAttributes"/>
        /// </summary>
        /// <param name="htmlAttributes"></param>
        /// <returns>self</returns>
        public PivotGridWrapper HtmlAttributes(IDictionary<string, object> htmlAttributes)
        {
            this.Model.HtmlAttributes = htmlAttributes;
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridModel.Width"/>
        /// </summary>
        /// <param name="width"></param>
        /// <returns>self</returns>
        public PivotGridWrapper Width(string width)
        {
            this.Model.Width = width;
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridModel.Height"/>
        /// </summary>
        /// <param name="height"></param>
        /// <returns>self</returns>
        public PivotGridWrapper Height(string height)
        {
            this.Model.Height = height;
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridModel.DataSource"/>
        /// </summary>
        /// <param name="dataSource"></param>
        /// <returns>self</returns>
        public PivotGridWrapper DataSource(string dataSource)
        {
            this.Model.DataSource = dataSource;
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridModel.DataSourceID"/>
        /// </summary>
        /// <param name="dataSourceId"></param>
        /// <returns>self</returns>
        public PivotGridWrapper DataSourceID(string dataSourceId)
        {
            this.Model.DataSourceID = dataSourceId;
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridWrapper.DataSourceOptions"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns>self</returns>
        public PivotGridWrapper DataSourceOptions(Action<DataSourceOptionsWrapper> wrapperAction)
        {
            DataSourceOptionsWrapper wrapper = new DataSourceOptionsWrapper(this.Model.DataSourceOptions);
            wrapperAction(wrapper);
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridModel.DeferUpdate"/>
        /// </summary>
        /// <param name="deferUpdate"></param>
        /// <returns>self</returns>
        public PivotGridWrapper DeferUpdate(bool deferUpdate)
        {
            this.Model.DeferUpdate = deferUpdate;
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridModel.IsParentInFrontForColumns"/>
        /// </summary>
        /// <param name="isParentInFrontForColumns"></param>
        /// <returns>self</returns>
        public PivotGridWrapper IsParentInFrontForColumns(bool isParentInFrontForColumns)
        {
            this.Model.IsParentInFrontForColumns = isParentInFrontForColumns;
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridModel.IsParentInFrontForRows"/>
        /// </summary>
        /// <param name="isParentInFrontForRows"></param>
        /// <returns>self</returns>
        public PivotGridWrapper IsParentInFrontForRows(bool isParentInFrontForRows)
        {
            this.Model.IsParentInFrontForRows = isParentInFrontForRows;
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridModel.CompactColumnHeaders"/>
        /// </summary>
        /// <param name="compactColumnHeaders"></param>
        /// <returns>self</returns>
        public PivotGridWrapper CompactColumnHeaders(bool compactColumnHeaders)
        {
            this.Model.CompactColumnHeaders = compactColumnHeaders;
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridModel.CompactRowHeaders"/>
        /// </summary>
        /// <param name="compactRowHeaders"></param>
        /// <returns>self</returns>
        public PivotGridWrapper CompactRowHeaders(bool compactRowHeaders)
        {
            this.Model.CompactRowHeaders = compactRowHeaders;
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridModel.CompactRowHeaderIndentation"/>
        /// </summary>
        /// <param name="compactRowHeaderIndentation"></param>
        /// <returns>self</returns>
        public PivotGridWrapper CompactRowHeaderIndentation(int compactRowHeaderIndentation)
        {
            this.Model.CompactRowHeaderIndentation = compactRowHeaderIndentation;
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridModel.CompactColumnHeaderIndentation"/>
        /// </summary>
        /// <param name="compactColumnHeaderIndentation"></param>
        /// <returns>self</returns>
        public PivotGridWrapper CompactColumnHeaderIndentation(int compactColumnHeaderIndentation)
        {
            this.Model.CompactColumnHeaderIndentation = compactColumnHeaderIndentation;
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridModel.DefaultRowHeaderWidth"/>
        /// </summary>
        /// <param name="defaultRowHeaderWidth"></param>
        /// <returns>self</returns>
        public PivotGridWrapper DefaultRowHeaderWidth(int defaultRowHeaderWidth)
        {
            this.Model.DefaultRowHeaderWidth = defaultRowHeaderWidth;
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridModel.AllowSorting"/>
        /// </summary>
        /// <param name="allowSorting"></param>
        /// <returns>self</returns>
        public PivotGridWrapper AllowSorting(bool allowSorting)
        {
            this.Model.AllowSorting = allowSorting;
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridModel.FirstSortDirection"/>
        /// </summary>
        /// <param name="firstSortDirection"></param>
        /// <returns>self</returns>
        public PivotGridWrapper FirstSortDirection(ListSortDirection firstSortDirection)
        {
            this.Model.FirstSortDirection = firstSortDirection;
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridModel.AllowHeaderRowsSorting"/>
        /// </summary>
        /// <param name="allowHeaderRowsSorting"></param>
        /// <returns>self</returns>
        public PivotGridWrapper AllowHeaderRowsSorting(bool allowHeaderRowsSorting)
        {
            this.Model.AllowHeaderRowsSorting = allowHeaderRowsSorting;
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridModel.AllowHeaderColumnsSorting"/>
        /// </summary>
        /// <param name="allowHeaderColumnsSorting"></param>
        /// <returns>self</returns>
        public PivotGridWrapper AllowHeaderColumnsSorting(bool allowHeaderColumnsSorting)
        {
            this.Model.AllowHeaderColumnsSorting = allowHeaderColumnsSorting;
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridWrapper.LevelSortDirections"/>
        /// </summary>
        /// <param name="builderAction"></param>
        /// <returns>self</returns>
        public PivotGridWrapper LevelSortDirections(Action<LevelSortDirectionBuilder> builderAction)
        {
            this.Model.LevelSortDirections.Clear();
            LevelSortDirectionBuilder builder = new LevelSortDirectionBuilder(this.Model.LevelSortDirections);
            builderAction(builder);
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridModel.FirstLevelSortDirection"/>
        /// </summary>
        /// <param name="firstLevelSortDirection"></param>
        /// <returns>self</returns>
        public PivotGridWrapper FirstLevelSortDirection(ListSortDirection firstLevelSortDirection)
        {
            this.Model.FirstLevelSortDirection = firstLevelSortDirection;
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridModel.DragAndDropSettings"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns>self</returns>
        public PivotGridWrapper DragAndDropSettings(Action<PivotDragAndDropSettingsWrapper> wrapperAction)
        {
            PivotDragAndDropSettingsWrapper wrapper = new PivotDragAndDropSettingsWrapper(this.Model.DragAndDropSettings);
            wrapperAction(wrapper);
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridWrapper.DropDownParent"/>
        /// </summary>
        /// <param name="dropDownParent"></param>
        /// <returns>self</returns>
        public PivotGridWrapper DropDownParent(string dropDownParent)
        {
            this.Model.DropDownParent = dropDownParent;
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridWrapper.CustomMoveValidation"/>
        /// </summary>
        /// <param name="customMoveValidation"></param>
        /// <returns>self</returns>
        public PivotGridWrapper CustomMoveValidation(string customMoveValidation)
        {
            this.Model.CustomMoveValidation = customMoveValidation;
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridModel.GridOptions"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns>self</returns>
        public PivotGridWrapper GridOptions(Action<GridOptionsWrapper> wrapperAction)
        {
            GridOptionsWrapper wrapper = new GridOptionsWrapper(this.Model.GridOptions);
            wrapperAction(wrapper);
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridModel.DisableRowsDropArea"/>
        /// </summary>
        /// <param name="disableRowsDropArea"></param>
        /// <returns>self</returns>
        public PivotGridWrapper DisableRowsDropArea(bool disableRowsDropArea)
        {
            this.Model.DisableRowsDropArea = disableRowsDropArea;
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridModel.DisableColumnsDropArea"/>
        /// </summary>
        /// <param name="disableColumnsDropArea"></param>
        /// <returns>self</returns>
        public PivotGridWrapper DisableColumnsDropArea(bool disableColumnsDropArea)
        {
            this.Model.DisableColumnsDropArea = disableColumnsDropArea;
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridModel.DisableMeasuresDropArea"/>
        /// </summary>
        /// <param name="disableMeasuresDropArea"></param>
        /// <returns>self</returns>
        public PivotGridWrapper DisableMeasuresDropArea(bool disableMeasuresDropArea)
        {
            this.Model.DisableMeasuresDropArea = disableMeasuresDropArea;
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridModel.DisableFiltersDropArea"/>
        /// </summary>
        /// <param name="disableFiltersDropArea"></param>
        /// <returns>self</returns>
        public PivotGridWrapper DisableFiltersDropArea(bool disableFiltersDropArea)
        {
            this.Model.DisableFiltersDropArea = disableFiltersDropArea;
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridModel.HideRowsDropArea"/>
        /// </summary>
        /// <param name="hideRowsDropArea"></param>
        /// <returns>self</returns>
        public PivotGridWrapper HideRowsDropArea(bool hideRowsDropArea)
        {
            this.Model.HideRowsDropArea = hideRowsDropArea;
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridModel.HideColumnsDropArea"/>
        /// </summary>
        /// <param name="hideColumnsDropArea"></param>
        /// <returns>self</returns>
        public PivotGridWrapper HideColumnsDropArea(bool hideColumnsDropArea)
        {
            this.Model.HideColumnsDropArea = hideColumnsDropArea;
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridModel.HideMeasuresDropArea"/>
        /// </summary>
        /// <param name="hideMeasuresDropArea"></param>
        /// <returns>self</returns>
        public PivotGridWrapper HideMeasuresDropArea(bool hideMeasuresDropArea)
        {
            this.Model.HideMeasuresDropArea = hideMeasuresDropArea;
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotGridModel.HideFiltersDropArea"/>
        /// </summary>
        /// <param name="hideFiltersDropArea"></param>
        /// <returns>self</returns>
        public PivotGridWrapper HideFiltersDropArea(bool hideFiltersDropArea)
        {
            this.Model.HideFiltersDropArea = hideFiltersDropArea;
            return this;
        }
        #endregion //Setters (Chaining)

        #region Setters: ClientEvents
        /// <summary>
        /// Sets the pivot grid model <see cref="ModelWidgetBase.ClientEvents"/>
        /// </summary>
        /// <param name="events"></param>
        /// <returns>self</returns>
        public PivotGridWrapper ClientEvents(Dictionary<string, string> events)
        {
            this.Model.ClientEvents = events;
            return this;
        }

        /// <summary>
        /// <see cref="ModelWidgetBase.AddClientEvent"/>
        /// </summary>
        /// <param name="eventName"></param>
        /// <param name="jsFunction"></param>
        /// <returns>self</returns>
        public PivotGridWrapper AddClientEvent(string eventName, string jsFunction)
        {
            this.Model.AddClientEvent(eventName, jsFunction);
            return this;
        }
        #endregion

        #region Public Methods
        /// <summary>
        /// Render the PivotGrid widget with the accumulated model changes in the wrapper.
        /// </summary>
        /// <returns>A HTML div with an input inside it and a script tag bellow the div that adds the video player widget to the div.</returns>
        public HtmlString Render()
        {
            return new HtmlString(new PivotGridRenderer(this._helper, this.Model).Render());
        }
        #endregion // Public Methods
    }
}