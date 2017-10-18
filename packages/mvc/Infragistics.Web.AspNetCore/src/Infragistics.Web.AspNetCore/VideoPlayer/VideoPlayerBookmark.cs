using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;


namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing the options for VideoPlayer's Bookmark feature.
    /// </summary>
    public class VideoPlayerBookmark : ModelBase
    {
        #region Public Properties
        /// <summary>
        /// Set where the bookmark will be positioned. 
        /// Should be between 0 and movie duration in seconds.
        /// </summary>
        public int? Time
        {
            get { return GetInt("time"); }
            set { SetInt("time", value); }
        }

        /// <summary>
        /// Set bookmark title.
        /// It is shown as tooltip on hover.
        /// </summary>
        public string Title
        {
            get { return GetString("title"); }
            set { SetString("title", value); }
        }

        /// <summary>
        /// Set whether the bookmark is disabled or not. 
        /// </summary>
        public bool? Disabled
        {
            get { return GetBool("disabled"); }
            set { SetBool("disabled", value); }
        }
        #endregion //Public Properties
    }
}