using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="MeasuresDimensionMetadata"/> model.
    /// </summary>
    public class MeasuresDimensionMetadataWrapper
    {
        #region Public properties
        /// <summary>
        /// A reference to the model for this wrapper.
        /// </summary>
        public MeasuresDimensionMetadata Model { get; set; }
        #endregion

        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        /// <param name="model"></param>
        public MeasuresDimensionMetadataWrapper(MeasuresDimensionMetadata model)
        {
            this.Model = model;
        }
        #endregion //Constructor

        #region Setters (Chaining)

        /// <summary>
        /// Sets the measures dimension metadata model <see cref="MeasuresDimensionMetadata.Name"/>
        /// </summary>
        /// <param name="name"></param>
        /// <returns>self</returns>
        public MeasuresDimensionMetadataWrapper Name(string name)
        {
            this.Model.Name = name;
            return this;
        }

        /// <summary>
        /// Sets the measures dimension metadata model <see cref="MeasuresDimensionMetadata.Caption"/>
        /// </summary>
        /// <param name="caption"></param>
        /// <returns>self</returns>
        public MeasuresDimensionMetadataWrapper Caption(string caption)
        {
            this.Model.Caption = caption;
            return this;
        }

        /// <summary>
        /// Sets the measures dimension metadata model <see cref="MeasuresDimensionMetadata.Measures"/>
        /// </summary>
        /// <param name="builderAction"></param>
        /// <returns>self</returns>
        public MeasuresDimensionMetadataWrapper Measures(Action<MeasureMetadataBuilder> builderAction)
        {
            this.Model.Measures.Clear();
            MeasureMetadataBuilder builder = new MeasureMetadataBuilder(this.Model.Measures);
            builderAction(builder);
            return this;
        }
        #endregion //Setters (Chaining)
    }
}