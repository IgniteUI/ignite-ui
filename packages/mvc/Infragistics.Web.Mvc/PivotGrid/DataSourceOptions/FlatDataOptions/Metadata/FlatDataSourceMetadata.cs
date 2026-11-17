using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing the metadata for FlatDataSource.
    /// </summary>
    public class FlatDataSourceMetadata : ModelBase
    {
        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        public FlatDataSourceMetadata()
        {
        }
        #endregion //Constructor

        #region Public Properties

        /// <summary>
        /// Gets or sets the cube metadata.
        /// </summary>
        public CubeMetadata Cube
        {
            get { return GetModel<CubeMetadata>("cube"); }
            set { SetModel("cube", value); }
        }
        #endregion //Public Properties
    }
}