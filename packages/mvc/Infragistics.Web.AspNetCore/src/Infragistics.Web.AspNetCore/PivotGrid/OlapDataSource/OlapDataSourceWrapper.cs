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
    /// Wrapper for <see cref="OlapDataSourceModel"/> model.
    /// </summary>
    public class OlapDataSourceWrapper
    {
        #region Members
        private IHtmlHelper _helper;
        #endregion // Members

        #region Public properties
        /// <summary>
        /// A reference to the model for this wrapper.
        /// </summary>
        public OlapDataSourceModel Model { get; set; }
        #endregion

        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        /// <param name="helper"></param>
        public OlapDataSourceWrapper(IHtmlHelper helper)
        {
            this._helper = helper;
            this.Model = new OlapDataSourceModel();
        }
        #endregion //Constructor

        #region Setters (Chaining)
        /// <summary>
        /// Sets the OLAP data source model <see cref="OlapDataSourceModel.ID"/>
        /// </summary>
        /// <param name="id"></param>
        /// <returns>self</returns>
        public OlapDataSourceWrapper ID(string id)
        {
            this.Model.ID = id;
            return this;
        }

        /// <summary>
        /// Sets the OLAP data source model <see cref="OlapDataSourceModel.DataSourceOptions"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns>self</returns>
        public OlapDataSourceWrapper DataSourceOptions(Action<DataSourceOptionsWrapper> wrapperAction)
        {
            DataSourceOptionsWrapper wrapper = new DataSourceOptionsWrapper(this.Model.DataSourceOptions);
            wrapperAction(wrapper);
            return this;
        }
        #endregion //Setters (Chaining)

        #region Public Methods
        /// <summary>
        /// Render the OlapDataSourceWidget object with the accumulated model changes in the wrapper.
        /// </summary>
        /// <returns>A script tag that creates a new OlapDataSourceWidget object and intilizes it.</returns>
        public HtmlString Render()
        {
            return new HtmlString(new OlapDataSourceRenderer(this._helper, this.Model).Render());
        }
        #endregion // Public Methods
    }
}