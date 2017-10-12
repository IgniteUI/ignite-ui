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
    /// Wrapper for <see cref="PivotViewModel"/> model.
    /// </summary>
    public class PivotViewWrapper
    {
        #region Members
        private IHtmlHelper _helper;
        #endregion // Members

        #region Public properties
        /// <summary>
        /// A reference to the model for this wrapper.
        /// </summary>
        public PivotViewModel Model { get; set; }
        #endregion

        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        /// <param name="helper"></param>
        public PivotViewWrapper(IHtmlHelper helper)
        {
            this._helper = helper;
            this.Model = new PivotViewModel();
        }
        #endregion //Constructor

        #region Setters (Chaining)
        /// <summary>
        /// Sets the pivot view model <see cref="PivotViewModel.ID"/>
        /// </summary>
        /// <param name="id"></param>
        /// <returns>self</returns>
        public PivotViewWrapper ID(string id)
        {
            this.Model.ID = id;
            return this;
        }

        /// <summary>
        /// Sets the pivot view model <see cref="PivotViewModel.HtmlAttributes"/>
        /// </summary>
        /// <param name="htmlAttributes"></param>
        /// <returns>self</returns>
        public PivotViewWrapper HtmlAttributes(IDictionary<string, object> htmlAttributes)
        {
            this.Model.HtmlAttributes = htmlAttributes;
            return this;
        }

        /// <summary>
        /// Sets the pivot view model <see cref="PivotViewModel.Width"/>
        /// </summary>
        /// <param name="width"></param>
        /// <returns>self</returns>
        public PivotViewWrapper Width(string width)
        {
            this.Model.Width = width;
            return this;
        }

        /// <summary>
        /// Sets the pivot view model <see cref="PivotViewModel.Height"/>
        /// </summary>
        /// <param name="height"></param>
        /// <returns>self</returns>
        public PivotViewWrapper Height(string height)
        {
            this.Model.Height = height;
            return this;
        }

        /// <summary>
        /// Sets the pivot view model <see cref="PivotViewModel.DataSource"/>
        /// </summary>
        /// <param name="dataSource"></param>
        /// <returns>self</returns>
        public PivotViewWrapper DataSource(string dataSource)
        {
            this.Model.DataSource = dataSource;
            return this;
        }

        /// <summary>
        /// Sets the pivot view model <see cref="PivotViewModel.DataSourceID"/>
        /// </summary>
        /// <param name="dataSourceId"></param>
        /// <returns>self</returns>
        public PivotViewWrapper DataSourceID(string dataSourceId)
        {
            this.Model.DataSourceID = dataSourceId;
            return this;
        }

        /// <summary>
        /// Sets the pivot view model <see cref="PivotViewModel.DataSourceOptions"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns>self</returns>
        public PivotViewWrapper DataSourceOptions(Action<DataSourceOptionsWrapper> wrapperAction)
        {
            DataSourceOptionsWrapper wrapper = new DataSourceOptionsWrapper(this.Model.DataSourceOptions);
            wrapperAction(wrapper);
            return this;
        }

        /// <summary>
        /// Sets the pivot view model <see cref="PivotViewModel.PivotGridOptions"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns>self</returns>
        public PivotViewWrapper PivotGridOptions(Action<PivotGridWrapper> wrapperAction)
        {
            PivotGridWrapper wrapper = new PivotGridWrapper(this.Model.PivotGridOptions);
            wrapperAction(wrapper);
            return this;
        }

        /// <summary>
        /// Sets the pivot view model <see cref="PivotViewModel.DataSelectorOptions"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns>self</returns>
        public PivotViewWrapper DataSelectorOptions(Action<PivotDataSelectorWrapper> wrapperAction)
        {
            PivotDataSelectorWrapper wrapper = new PivotDataSelectorWrapper(this.Model.DataSelectorOptions);
            wrapperAction(wrapper);
            return this;
        }

        /// <summary>
        /// Sets the pivot view model <see cref="PivotViewModel.PivotGridPanel"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns>self</returns>
        public PivotViewWrapper PivotGridPanel(Action<PivotGridPanelSettingsWrapper> wrapperAction)
        {
            PivotGridPanelSettingsWrapper wrapper = new PivotGridPanelSettingsWrapper(this.Model.PivotGridPanel);
            wrapperAction(wrapper);
            return this;
        }

        /// <summary>
        /// Sets the pivot view model <see cref="PivotViewModel.DataSelectorPanel"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns>self</returns>
        public PivotViewWrapper DataSelectorPanel(Action<DataSelectorPanelSettingsWrapper> wrapperAction)
        {
            DataSelectorPanelSettingsWrapper wrapper = new DataSelectorPanelSettingsWrapper(this.Model.DataSelectorPanel);
            wrapperAction(wrapper);
            return this;
        }
        #endregion //Setters (Chaining)

        #region Public Methods
        /// <summary>
        /// Render the PivotView widget with the accumulated model changes in the wrapper.
        /// </summary>
        /// <returns>A HTML div with an input inside it and a script tag bellow the div that adds the video player widget to the div.</returns>
        public HtmlString Render()
        {
            return new HtmlString(new PivotViewRenderer(this._helper, this.Model).Render());
        }
        #endregion // Public Methods
    }
}