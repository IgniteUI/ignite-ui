using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing the options for VideoPlayer's EmbeddedCommercial feature.
    /// </summary>
    public class VideoPlayerEmbeddedCommercial : ModelBase
    {
        #region Public Properties
        /// <summary>
        /// Set the start second of the commercial.
        /// </summary>
        public int? StartTime
        {
            get { return GetInt("startTime"); }
            set { SetInt("startTime", value); }
        }

        /// <summary>
        /// Set the end second of the commercial.
        /// </summary>
        public int? EndTime
        {
            get { return GetInt("endTime"); }
            set { SetInt("endTime", value); }
        }

        /// <summary>
        /// Set the commercial sponsored link.
        /// </summary>
        public string Link
        {
            get { return GetString("link"); }
            set { SetString("link", value); }
        }

        /// <summary>
        /// Set the title of the commercial.
        /// </summary>
        public string Title
        {
            get { return GetString("title"); }
            set { SetString("title", value); }
        }
        #endregion //Public Properties
    }
}