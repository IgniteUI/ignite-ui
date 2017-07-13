using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="FlatDataOptions"/> model.
    /// </summary>
    public class FlatDataOptionsWrapper
    {
        #region Public properties
        /// <summary>
        /// A reference to the model for this wrapper.
        /// </summary>
        public FlatDataOptions Model { get; set; }
        #endregion

        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        /// <param name="model"></param>
        public FlatDataOptionsWrapper(FlatDataOptions model)
        {
            this.Model = model;
        }
        #endregion //Constructor

        #region Setters (Chaining)
        /// <summary>
        /// Sets the flat data options model <see cref="FlatDataOptions.DataSourceUrl"/>.
        /// </summary>
        /// <param name="dataSourceUrl">The data source URL.</param>
        /// <returns>self</returns>
        public FlatDataOptionsWrapper DataSourceUrl(string dataSourceUrl)
        {
            this.Model.DataSourceUrl = dataSourceUrl;
            return this;
        }

        /// <summary>
        /// Sets the flat data options model <see cref="FlatDataOptions.DataSourceType"/>.
        /// </summary>
        /// <param name="dataSourceType">Type of the data source.</param>
        /// <returns>self</returns>
        public FlatDataOptionsWrapper DataSourceType(string dataSourceType)
        {
            this.Model.DataSourceType = dataSourceType;
            return this;
        }

        /// <summary>
        /// Sets the flat data options model <see cref="FlatDataOptions.DataSource"/>.
        /// </summary>
        /// <param name="dataSource">The data source.</param>
        /// <returns>self</returns>
        public FlatDataOptionsWrapper DataSource(object dataSource)
        {
            this.Model.DataSource = dataSource;
            return this;
        }

        /// <summary>
        /// Sets the flat data options model <see cref="FlatDataOptions.ResponseDataKey"/>.
        /// </summary>
        /// <param name="responseDataKey">The response data key.</param>
        /// <returns>self</returns>
        public FlatDataOptionsWrapper ResponseDataKey(string responseDataKey)
        {
            this.Model.ResponseDataKey = responseDataKey;
            return this;
        }

        /// <summary>
        /// Sets the flat data options model <see cref="FlatDataOptions.ResponseDataType"/>.
        /// </summary>
        /// <param name="responseDataType">Type of the response data.</param>
        /// <returns>self</returns>
        public FlatDataOptionsWrapper ResponseDataType(string responseDataType)
        {
            this.Model.ResponseDataType = responseDataType;
            return this;
        }

        /// <summary>
        /// Sets the flat data options model <see cref="FlatDataOptions.Metadata"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns>self</returns>
        public FlatDataOptionsWrapper Metadata(Action<FlatDataSourceMetadataWrapper> wrapperAction)
        {
            FlatDataSourceMetadataWrapper wrapper = new FlatDataSourceMetadataWrapper(this.Model.Metadata);
            wrapperAction(wrapper);
            return this;
        }

        /// <summary>
        /// Performs databinding for the flat data options <see cref="FlatDataOptions.DataBind()"/>.
        /// </summary>
        /// <returns>self</returns>
        public FlatDataOptionsWrapper DataBind()
        {
            this.Model.DataBind();
            return this;
        }
       
        #endregion //Setters (Chaining)
    }
}