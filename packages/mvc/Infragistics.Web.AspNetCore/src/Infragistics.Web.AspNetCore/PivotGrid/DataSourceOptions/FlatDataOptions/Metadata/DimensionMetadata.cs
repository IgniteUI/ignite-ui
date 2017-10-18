using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Collections.Generic;
using System.Linq;


namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing a dimension metadata for FlatDataSource.
    /// </summary>
    public class DimensionMetadata : ModelBase
    {
        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        public DimensionMetadata()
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
        /// Gets or sets the hierarchies metadata.
        /// </summary>
        [HtmlAttributeNotBound]
        public List<HierarchyMetadata> Hierarchies
        {
            get { return GetIEnumerable<List<HierarchyMetadata>>("hierarchies"); }
            set { SetIEnumerable("hierarchies", value); }
        }
        #endregion //Public Properties
    }
}