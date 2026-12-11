using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="CubeMetadata"/> model.
    /// </summary>
    public class CubeMetadataWrapper
    {
        #region Public properties
        /// <summary>
        /// A reference to the model for this wrapper.
        /// </summary>
        public CubeMetadata Model { get; set; }
        #endregion

        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        /// <param name="model"></param>
        public CubeMetadataWrapper(CubeMetadata model)
        {
            this.Model = model;
        }
        #endregion //Constructor

        #region Setters (Chaining)

        /// <summary>
        /// Sets the cube metadata model <see cref="CubeMetadata.Name"/>
        /// </summary>
        /// <param name="name"></param>
        /// <returns>self</returns>
        public CubeMetadataWrapper Name(string name)
        {
            this.Model.Name = name;
            return this;
        }

        /// <summary>
        /// Sets the cube metadata model <see cref="CubeMetadata.Caption"/>
        /// </summary>
        /// <param name="caption"></param>
        /// <returns>self</returns>
        public CubeMetadataWrapper Caption(string caption)
        {
            this.Model.Caption = caption;
            return this;
        }

        /// <summary>
        /// Sets the cube metadata model <see cref="CubeMetadata.MeasuresDimension"/>
        /// </summary>
        /// <param name="wrapperAction"></param>
        /// <returns>self</returns>
        public CubeMetadataWrapper MeasuresDimension(Action<MeasuresDimensionMetadataWrapper> wrapperAction)
        {
            MeasuresDimensionMetadataWrapper wrapper = new MeasuresDimensionMetadataWrapper(this.Model.MeasuresDimension);
            wrapperAction(wrapper);
            return this;
        }

        /// <summary>
        /// Sets the cube metadata model <see cref="CubeMetadata.Dimensions"/>
        /// </summary>
        /// <param name="builderAction"></param>
        /// <returns>self</returns>
        public CubeMetadataWrapper Dimensions(Action<DimensionMetadataBuilder> builderAction)
        {
            this.Model.Dimensions.Clear();
            DimensionMetadataBuilder builder = new DimensionMetadataBuilder(this.Model.Dimensions);
            builderAction(builder);
            return this;
        }
        #endregion //Setters (Chaining)
    }
}