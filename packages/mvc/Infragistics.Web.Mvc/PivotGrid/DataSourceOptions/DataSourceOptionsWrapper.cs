using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="DataSourceOptions"/> model.
    /// </summary>
    public class DataSourceOptionsWrapper
    {
        #region Public properties
        /// <summary>
        /// A reference to the model for this wrapper.
        /// </summary>
        public DataSourceOptions Model { get; set; }
        #endregion

        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        /// <param name="model"></param>
        public DataSourceOptionsWrapper(DataSourceOptions model)
        {
            this.Model = model;
        }
        #endregion //Constructor

        #region Setters (Chaining)
        /// <summary>
        /// Sets the data source options model <see cref="DataSourceOptions.Filters"/>
        /// </summary>
        /// <param name="filters"></param>
        /// <returns>self</returns>
        public DataSourceOptionsWrapper Filters(string filters)
        {
            this.Model.Filters = filters;
            return this;
        }

        /// <summary>
        /// Sets the data source options model <see cref="DataSourceOptions.Rows"/>
        /// </summary>
        /// <param name="rows"></param>
        /// <returns>self</returns>
        public DataSourceOptionsWrapper Rows(string rows)
        {
            this.Model.Rows = rows;
            return this;
        }

        /// <summary>
        /// Sets the data source options model <see cref="DataSourceOptions.Columns"/>
        /// </summary>
        /// <param name="columns"></param>
        /// <returns>self</returns>
        public DataSourceOptionsWrapper Columns(string columns)
        {
            this.Model.Columns = columns;
            return this;
        }

        /// <summary>
        /// Sets the data source options model <see cref="DataSourceOptions.Measures"/>
        /// </summary>
        /// <param name="measures"></param>
        /// <returns>self</returns>
        public DataSourceOptionsWrapper Measures(string measures)
        {
            this.Model.Measures = measures;
            return this;
        }

        /// <summary>
        /// Sets the data source options model <see cref="DataSourceOptions.XmlaOptions"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns>self</returns>
        public DataSourceOptionsWrapper XmlaOptions(Action<XmlaOptionsWrapper> wrapperAction)
        {
            XmlaOptionsWrapper wrapper = new XmlaOptionsWrapper(this.Model.XmlaOptions);
            wrapperAction(wrapper);
            return this;
        }

        /// <summary>
        /// Sets the data source options model <see cref="DataSourceOptions.FlatDataOptions"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns>self</returns>
        public DataSourceOptionsWrapper FlatDataOptions(Action<FlatDataOptionsWrapper> wrapperAction)
        {
            FlatDataOptionsWrapper wrapper = new FlatDataOptionsWrapper(this.Model.FlatDataOptions);
            wrapperAction(wrapper);
            return this;
        }
        #endregion //Setters (Chaining)
    }
}