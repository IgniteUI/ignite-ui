using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="DimensionMetadata"/> model.
    /// </summary>
    public class DimensionMetadataWrapper
    {
        #region Public properties
        /// <summary>
        /// A reference to the model for this wrapper.
        /// </summary>
        public DimensionMetadata Model { get; set; }
        #endregion

        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        /// <param name="model"></param>
        public DimensionMetadataWrapper(DimensionMetadata model)
        {
            this.Model = model;
        }
        #endregion //Constructor

        #region Setters (Chaining)

        /// <summary>
        /// Sets the dimension metadata model <see cref="DimensionMetadata.Name"/>
        /// </summary>
        /// <param name="name"></param>
        /// <returns>self</returns>
        public DimensionMetadataWrapper Name(string name)
        {
            this.Model.Name = name;
            return this;
        }

        /// <summary>
        /// Sets the dimension metadata model <see cref="DimensionMetadata.Caption"/>
        /// </summary>
        /// <param name="caption"></param>
        /// <returns>self</returns>
        public DimensionMetadataWrapper Caption(string caption)
        {
            this.Model.Caption = caption;
            return this;
        }

        /// <summary>
        /// Sets the dimension metadata model <see cref="DimensionMetadata.Hierarchies"/>
        /// </summary>
        /// <param name="builderAction"></param>
        /// <returns>self</returns>
        public DimensionMetadataWrapper Hierarchies(Action<HierarchyMetadataBuilder> builderAction)
        {
            this.Model.Hierarchies.Clear();
            HierarchyMetadataBuilder builder = new HierarchyMetadataBuilder(this.Model.Hierarchies);
            builderAction(builder);
            return this;
        }
        #endregion //Setters (Chaining)
    }
}