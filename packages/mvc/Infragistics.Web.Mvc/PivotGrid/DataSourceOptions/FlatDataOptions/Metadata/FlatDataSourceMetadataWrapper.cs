using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="FlatDataSourceMetadata"/> model.
    /// </summary>
    public class FlatDataSourceMetadataWrapper
    {
        #region Public properties
        /// <summary>
        /// A reference to the model for this wrapper.
        /// </summary>
        public FlatDataSourceMetadata Model { get; set; }
        #endregion

        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        /// <param name="model"></param>
        public FlatDataSourceMetadataWrapper(FlatDataSourceMetadata model)
        {
            this.Model = model;
        }
        #endregion //Constructor

        #region Setters (Chaining)
        /// <summary>
        /// Sets the flat data source metadata model <see cref="FlatDataSourceMetadata.Cube"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns>self</returns>
        public FlatDataSourceMetadataWrapper Cube(Action<CubeMetadataWrapper> wrapperAction)
        {
            CubeMetadataWrapper wrapper = new CubeMetadataWrapper(this.Model.Cube);
            wrapperAction(wrapper);
            return this;
        }
        #endregion //Setters (Chaining)
    }
}