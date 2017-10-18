using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;


namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing the options for VideoPlayer's LinkedCommercial feature.
    /// </summary>
    public class VideoPlayerLinkedCommercial : ModelBase
    {
        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        public VideoPlayerLinkedCommercial()
        {
        }
        #endregion //Constructor

        #region Public Properties
        /// <summary>
        /// Set the sources of the commercial video.
        /// </summary>
        public List<string> Sources
        {
            get { return GetIEnumerable<List<string>>("sources"); }
            set { SetIEnumerable("sources", value); }
        }

        /// <summary>
        /// Set the second in the movie at which the commercial should play.
        /// </summary>
        public int? StartTime
        {
            get { return GetInt("startTime"); }
            set { SetInt("startTime", value); }
        }

        /// <summary>
        /// Set the link to open on commercial click.
        /// </summary>
        public string Link
        {
            get { return GetString("link"); }
            set { SetString("link", value); }
        }

        /// <summary>
        /// Set the title of the commercial video.
        /// </summary>
        public string Title
        {
            get { return GetString("title"); }
            set { SetString("title", value); }
        }
        #endregion //Public Properties
    }
}