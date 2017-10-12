using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Collections.Generic;
using System.Linq;


namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing the cube metadata for FlatDataSource.
    /// </summary>
    public class CubeMetadata : ModelBase
    {
        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        public CubeMetadata()
        {
        }
        #endregion //Constructor

        #region Public Properties

        /// <summary>
        /// Gets or sets the name.
        /// </summary>
        public string Name
        {
            get { return GetString("name"); }
            set { SetString("name", value); }
        }

        /// <summary>
        /// Gets or sets the caption.
        /// </summary>
        public string Caption
        {
            get { return GetString("caption"); }
            set { SetString("caption", value); }
        }

        /// <summary>
        /// Gets or sets the measures dimension metadata.
        /// </summary>
        [HtmlAttributeNotBound]
        public MeasuresDimensionMetadata MeasuresDimension
        {
            get { return GetModel<MeasuresDimensionMetadata>("measuresDimension"); }
            set { SetModel("measuresDimension", value); }
        }

        /// <summary>
        /// Gets or sets the dimensions metadata.
        /// </summary>
        [HtmlAttributeNotBound]
        public List<DimensionMetadata> Dimensions
        {
            get { return GetIEnumerable<List<DimensionMetadata>>("dimensions"); }
            set { SetIEnumerable("dimensions", value); }
        }
        #endregion //Public Properties
    }
}