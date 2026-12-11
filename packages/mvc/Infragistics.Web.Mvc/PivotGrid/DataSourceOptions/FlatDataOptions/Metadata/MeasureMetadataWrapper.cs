using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="MeasureMetadata"/> model.
    /// </summary>
    public class MeasureMetadataWrapper
    {
        #region Public properties
        /// <summary>
        /// A reference to the model for this wrapper.
        /// </summary>
        public MeasureMetadata Model { get; set; }
        #endregion

        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        /// <param name="model"></param>
        public MeasureMetadataWrapper(MeasureMetadata model)
        {
            this.Model = model;
        }
        #endregion //Constructor

        #region Setters (Chaining)

        /// <summary>
        /// Sets the measure metadata model <see cref="MeasureMetadata.Name"/>
        /// </summary>
        /// <param name="name"></param>
        /// <returns>self</returns>
        public MeasureMetadataWrapper Name(string name)
        {
            this.Model.Name = name;
            return this;
        }

        /// <summary>
        /// Sets the measure metadata model <see cref="MeasureMetadata.Caption"/>
        /// </summary>
        /// <param name="caption"></param>
        /// <returns>self</returns>
        public MeasureMetadataWrapper Caption(string caption)
        {
            this.Model.Caption = caption;
            return this;
        }

        /// <summary>
        /// Sets the measure metadata model <see cref="MeasureMetadata.Aggregator"/>
        /// </summary>
        /// <param name="aggregator"></param>
        /// <returns>self</returns>
        public MeasureMetadataWrapper Aggregator(string aggregator)
        {
            this.Model.Aggregator = aggregator;
            return this;
        }

        /// <summary>
        /// Sets the measure metadata model <see cref="MeasureMetadata.DisplayFolder"/>
        /// </summary>
        /// <param name="displayFolder"></param>
        /// <returns>self</returns>
        public MeasureMetadataWrapper DisplayFolder(string displayFolder)
        {
            this.Model.DisplayFolder = displayFolder;
            return this;
        }

        #endregion //Setters (Chaining)
    }
}