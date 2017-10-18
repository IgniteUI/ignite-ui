using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;


namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing the options for VideoPlayer's RelatedVideo feature
    /// </summary>
    public class VideoPlayerRelatedVideo : ModelBase
    {
        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        public VideoPlayerRelatedVideo()
        {
        }
        #endregion //Constructor

        #region Public Properties
        /// <summary>
        /// Set the image of related video.
        /// </summary>
        public string ImageUrl
        {
            get { return GetString("imageUrl"); }
            set { SetString("imageUrl", value); }
        }

        /// <summary>
        /// Set the title of the video.
        /// </summary>
        public string Title
        {
            get { return GetString("title"); }
            set { SetString("title", value); }
        }

        /// <summary>
        /// Set the width of the image.
        /// </summary>
        public string Width
        {
            get { return GetString("width"); }
            set { SetString("width", value); }
        }

        /// <summary>
        /// Set the height of the image.
        /// </summary>
        public string Height
        {
            get { return GetString("height"); }
            set { SetString("height", value); }
        }

        /// <summary>
        ///  Sets a link to a page that will play the related video. 
        ///  It will be opened in a new window. If there are sources also, the link property has a priority.
        /// </summary>
        public string Link
        {
            get { return GetString("link"); }
            set { SetString("link", value); }
        }

        /// <summary>
        /// Set the sources of the related video.
        /// </summary>
        public List<string> Sources
        {
            get { return GetIEnumerable<List<string>>("sources"); }
            set { SetIEnumerable("sources", value); }
        }

        /// <summary>
        /// Sets a custom CSS class to be applied on the related video element.
        /// </summary>
        public string CSS
        {
            get { return GetString("css"); }
            set { SetString("css", value); }
        }
        #endregion //Public Properties
    }
}