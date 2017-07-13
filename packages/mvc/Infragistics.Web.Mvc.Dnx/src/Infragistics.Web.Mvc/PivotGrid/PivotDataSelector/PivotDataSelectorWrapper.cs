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
    /// Wrapper for <see cref="PivotDataSelectorModel"/> model.
    /// </summary>
    public class PivotDataSelectorWrapper
    {
        #region Members
        private IHtmlHelper _helper;
        #endregion // Members

        #region Public properties
        /// <summary>
        /// A reference to the model for this wrapper.
        /// </summary>
        public PivotDataSelectorModel Model { get; set; }
        #endregion

        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        /// <param name="helper"></param>
        public PivotDataSelectorWrapper(IHtmlHelper helper)
        {
            this._helper = helper;
            this.Model = new PivotDataSelectorModel();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="model"></param>
        public PivotDataSelectorWrapper(PivotDataSelectorModel model)
        {
            this.Model = model;
        }
        #endregion //Constructor

        #region Setters (Chaining)
        /// <summary>
        /// Sets the pivot data selector model <see cref="PivotDataSelectorModel.ID"/>
        /// </summary>
        /// <param name="id"></param>
        /// <returns>self</returns>
        public PivotDataSelectorWrapper ID(string id)
        {
            this.Model.ID = id;
            return this;
        }

        /// <summary>
        /// Sets the pivot data selector model <see cref="PivotDataSelectorModel.HtmlAttributes"/>
        /// </summary>
        /// <param name="htmlAttributes"></param>
        /// <returns>self</returns>
        public PivotDataSelectorWrapper HtmlAttributes(IDictionary<string, object> htmlAttributes)
        {
            this.Model.HtmlAttributes = htmlAttributes;
            return this;
        }

        /// <summary>
        /// Sets the pivot data selector model <see cref="PivotDataSelectorModel.Width"/>
        /// </summary>
        /// <param name="width"></param>
        /// <returns>self</returns>
        public PivotDataSelectorWrapper Width(string width)
        {
            this.Model.Width = width;
            return this;
        }

        /// <summary>
        /// Sets the pivot data selector model <see cref="PivotDataSelectorModel.Height"/>
        /// </summary>
        /// <param name="height"></param>
        /// <returns>self</returns>
        public PivotDataSelectorWrapper Height(string height)
        {
            this.Model.Height = height;
            return this;
        }

        /// <summary>
        /// Sets the pivot data selector model <see cref="PivotDataSelectorModel.DataSource"/>
        /// </summary>
        /// <param name="dataSource"></param>
        /// <returns>self</returns>
        public PivotDataSelectorWrapper DataSource(string dataSource)
        {
            this.Model.DataSource = dataSource;
            return this;
        }

        /// <summary>
        /// Sets the pivot data selector model <see cref="PivotDataSelectorModel.DataSourceID"/>
        /// </summary>
        /// <param name="dataSourceId"></param>
        /// <returns>self</returns>
        public PivotDataSelectorWrapper DataSourceID(string dataSourceId)
        {
            this.Model.DataSourceID = dataSourceId;
            return this;
        }

        /// <summary>
        /// Sets the pivot data selector model <see cref="PivotDataSelectorModel.DataSourceOptions"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns>self</returns>
        public PivotDataSelectorWrapper DataSourceOptions(Action<DataSourceOptionsWrapper> wrapperAction)
        {
            DataSourceOptionsWrapper wrapper = new DataSourceOptionsWrapper(this.Model.DataSourceOptions);
            wrapperAction(wrapper);
            return this;
        }

        /// <summary>
        /// Sets the pivot data selector model <see cref="PivotGridModel.DeferUpdate"/>
        /// </summary>
        /// <param name="deferUpdate"></param>
        /// <returns>self</returns>
        public PivotDataSelectorWrapper DeferUpdate(bool deferUpdate)
        {
            this.Model.DeferUpdate = deferUpdate;
            return this;
        }

        /// <summary>
        /// Sets the pivot data selector model <see cref="PivotDataSelectorModel.DragAndDropSettings"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns>self</returns>
        public PivotDataSelectorWrapper DragAndDropSettings(Action<PivotDragAndDropSettingsWrapper> wrapperAction)
        {
            PivotDragAndDropSettingsWrapper wrapper = new PivotDragAndDropSettingsWrapper(this.Model.DragAndDropSettings);
            wrapperAction(wrapper);
            return this;
        }

        /// <summary>
        /// Sets the pivot data selector model <see cref="PivotDataSelectorModel.DropDownParent"/>
        /// </summary>
        /// <param name="dropDownParent"></param>
        /// <returns>self</returns>
        public PivotDataSelectorWrapper DropDownParent(string dropDownParent)
        {
            this.Model.DropDownParent = dropDownParent;
            return this;
        }

        /// <summary>
        /// Sets the pivot data selector model <see cref="PivotDataSelectorModel.CustomMoveValidation"/>
        /// </summary>
        /// <param name="customMoveValidation"></param>
        /// <returns>self</returns>
        public PivotDataSelectorWrapper CustomMoveValidation(string customMoveValidation)
        {
            this.Model.CustomMoveValidation = customMoveValidation;
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotDataSelectorModel.DisableRowsDropArea"/>
        /// </summary>
        /// <param name="disableRowsDropArea"></param>
        /// <returns>self</returns>
        public PivotDataSelectorWrapper DisableRowsDropArea(bool disableRowsDropArea)
        {
            this.Model.DisableRowsDropArea = disableRowsDropArea;
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotDataSelectorModel.DisableColumnsDropArea"/>
        /// </summary>
        /// <param name="disableColumnsDropArea"></param>
        /// <returns>self</returns>
        public PivotDataSelectorWrapper DisableColumnsDropArea(bool disableColumnsDropArea)
        {
            this.Model.DisableColumnsDropArea = disableColumnsDropArea;
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotDataSelectorModel.DisableMeasuresDropArea"/>
        /// </summary>
        /// <param name="disableMeasuresDropArea"></param>
        /// <returns>self</returns>
        public PivotDataSelectorWrapper DisableMeasuresDropArea(bool disableMeasuresDropArea)
        {
            this.Model.DisableMeasuresDropArea = disableMeasuresDropArea;
            return this;
        }

        /// <summary>
        /// Sets the pivot grid model <see cref="PivotDataSelectorModel.DisableFiltersDropArea"/>
        /// </summary>
        /// <param name="disableFiltersDropArea"></param>
        /// <returns>self</returns>
        public PivotDataSelectorWrapper DisableFiltersDropArea(bool disableFiltersDropArea)
        {
            this.Model.DisableFiltersDropArea = disableFiltersDropArea;
            return this;
        }
        #endregion //Setters (Chaining)

        #region Setters: ClientEvents
        /// <summary>
        /// Sets the pivot data selector model <see cref="ModelWidgetBase.ClientEvents"/>
        /// </summary>
        /// <param name="events"></param>
        /// <returns>self</returns>
        public PivotDataSelectorWrapper ClientEvents(Dictionary<string, string> events)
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
        public PivotDataSelectorWrapper AddClientEvent(string eventName, string jsFunction)
        {
            this.Model.AddClientEvent(eventName, jsFunction);
            return this;
        }
        #endregion

        #region Public Methods
        /// <summary>
        /// Render the PivotDataSelector widget with the accumulated model changes in the wrapper.
        /// </summary>
        /// <returns>A HTML div with an input inside it and a script tag bellow the div that adds the video player widget to the div.</returns>
        public HtmlString Render()
        {
            return new HtmlString(new PivotDataSelectorRenderer(this._helper, this.Model).Render());
        }
        #endregion // Public Methods
    }
}