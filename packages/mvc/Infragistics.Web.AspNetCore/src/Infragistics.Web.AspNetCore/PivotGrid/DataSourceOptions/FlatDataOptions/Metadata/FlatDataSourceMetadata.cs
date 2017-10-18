using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Collections.Generic;
using System.Linq;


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
        [HtmlAttributeNotBound]
        public CubeMetadata Cube
        {
            get { return GetModel<CubeMetadata>("cube"); }
            set { SetModel("cube", value); }
        }
        #endregion //Public Properties
    }
}