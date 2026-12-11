using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="LevelMetadata"/> model.
    /// </summary>
    public class LevelMetadataWrapper
    {
        #region Public properties
        /// <summary>
        /// A reference to the model for this wrapper.
        /// </summary>
        public LevelMetadata Model { get; set; }
        #endregion

        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        /// <param name="model"></param>
        public LevelMetadataWrapper(LevelMetadata model)
        {
            this.Model = model;
        }
        #endregion //Constructor

        #region Setters (Chaining)

        /// <summary>
        /// Sets the level metadata model <see cref="LevelMetadata.Name"/>
        /// </summary>
        /// <param name="name"></param>
        /// <returns>self</returns>
        public LevelMetadataWrapper Name(string name)
        {
            this.Model.Name = name;
            return this;
        }

        /// <summary>
        /// Sets the level metadata model <see cref="LevelMetadata.Caption"/>
        /// </summary>
        /// <param name="caption"></param>
        /// <returns>self</returns>
        public LevelMetadataWrapper Caption(string caption)
        {
            this.Model.Caption = caption;
            return this;
        }

        /// <summary>
        /// Sets the level metadata model <see cref="LevelMetadata.MemberProvider"/>
        /// </summary>
        /// <param name="memberProvider"></param>
        /// <returns>self</returns>
        public LevelMetadataWrapper MemberProvider(string memberProvider)
        {
            this.Model.MemberProvider = memberProvider;
            return this;
        }
        #endregion //Setters (Chaining)
    }
}