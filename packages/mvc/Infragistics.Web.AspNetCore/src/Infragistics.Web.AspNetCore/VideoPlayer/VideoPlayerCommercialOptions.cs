using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;


namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing the options for VideoPlayer's Commercial feature.
    /// </summary>
    public class VideoPlayerCommercialOptions : ModelBase
    {
        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        public VideoPlayerCommercialOptions()
        {
        }
        #endregion //Constructor

        #region Public Properties
        /// <summary>
        /// Sets a lsit of linked commercials.
        /// </summary>
        [HtmlAttributeNotBound]
        public List<VideoPlayerLinkedCommercial> LinkedCommercials
        {
            get { return GetIEnumerable<List<VideoPlayerLinkedCommercial>>("linkedCommercials"); }
            set { SetIEnumerable("linkedCommercials", value); }
        }

        /// <summary>
        /// Sets array of objects that mark start time and end time for a commercial range. 
        /// The values are in seconds.
        /// </summary>
        [HtmlAttributeNotBound]
        public List<VideoPlayerEmbeddedCommercial> EmbeddedCommercials
        {
            get { return GetIEnumerable<List<VideoPlayerEmbeddedCommercial>>("embeddedCommercials"); }
            set { SetIEnumerable("embeddedCommercials", value); }
        }

        /// <summary>
        /// Sets whether the commercials will always play or not.
        /// </summary>
        public bool? AlwaysPlayCommercials
        {
            get { return GetBool("alwaysPlayCommercials"); }
            set { SetBool("alwaysPlayCommercials", value); }
        }

        /// <summary>
        /// Sets whether to show commercial locations or not.
        /// </summary>
        public bool? ShowBookmarks
        {
            get { return GetBool("showBookmarks"); }
            set { SetBool("showBookmarks", value); }
        }

        /// <summary>
        /// Aditional options for the ad message that will be presented to the client.
        /// </summary>
        [HtmlAttributeNotBound]
        public VideoPlayerAdMessageOptions AdMessageOptions
        {
            get { return GetModel<VideoPlayerAdMessageOptions>("adMessage"); }
            set { SetModel("adMessage", value); }
        }
        #endregion //Public Properties
    }
}