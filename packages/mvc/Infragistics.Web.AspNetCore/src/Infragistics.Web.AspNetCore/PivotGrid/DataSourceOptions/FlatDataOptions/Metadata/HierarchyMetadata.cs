using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Collections.Generic;
using System.Linq;


namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing a hierarchy metadata for FlatDataSource.
    /// </summary>
    public class HierarchyMetadata : ModelBase
    {
        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        public HierarchyMetadata()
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
        /// Gets or sets the display folder.
        /// </summary>
        public string DisplayFolder
        {
            get { return GetString("displayFolder"); }
            set { SetString("displayFolder", value); }
        }

        /// <summary>
        /// Gets or sets the levels metadata.
        /// </summary>
        [HtmlAttributeNotBound]
        public List<LevelMetadata> Levels
        {
            get { return GetIEnumerable<List<LevelMetadata>>("levels"); }
            set { SetIEnumerable("levels", value); }
        }
        #endregion //Public Properties
    }
}