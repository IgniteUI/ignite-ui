using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="HierarchyMetadata"/> model.
    /// </summary>
    public class HierarchyMetadataWrapper
    {
        #region Public properties
        /// <summary>
        /// A reference to the model for this wrapper.
        /// </summary>
        public HierarchyMetadata Model { get; set; }
        #endregion

        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        /// <param name="model"></param>
        public HierarchyMetadataWrapper(HierarchyMetadata model)
        {
            this.Model = model;
        }
        #endregion //Constructor

        #region Setters (Chaining)

        /// <summary>
        /// Sets the hierarchy metadata model <see cref="HierarchyMetadata.Name"/>
        /// </summary>
        /// <param name="name"></param>
        /// <returns>self</returns>
        public HierarchyMetadataWrapper Name(string name)
        {
            this.Model.Name = name;
            return this;
        }

        /// <summary>
        /// Sets the hierarchy metadata model <see cref="HierarchyMetadata.Caption"/>
        /// </summary>
        /// <param name="caption"></param>
        /// <returns>self</returns>
        public HierarchyMetadataWrapper Caption(string caption)
        {
            this.Model.Caption = caption;
            return this;
        }

        /// <summary>
        /// Sets the hierarchy metadata model <see cref="HierarchyMetadata.DisplayFolder"/>
        /// </summary>
        /// <param name="displayFolder"></param>
        /// <returns>self</returns>
        public HierarchyMetadataWrapper DisplayFolder(string displayFolder)
        {
            this.Model.DisplayFolder = displayFolder;
            return this;
        }

        /// <summary>
        /// Sets the hierarchy metadata model <see cref="HierarchyMetadata.Levels"/>
        /// </summary>
        /// <param name="builderAction"></param>
        /// <returns>self</returns>
        public HierarchyMetadataWrapper Levels(Action<LevelMetadataBuilder> builderAction)
        {
            this.Model.Levels.Clear();
            LevelMetadataBuilder builder = new LevelMetadataBuilder(this.Model.Levels);
            builderAction(builder);
            return this;
        }
        #endregion //Setters (Chaining)
    }
}