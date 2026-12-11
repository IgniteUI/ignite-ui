using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;


namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing the options for VideoPlayer's Banner feature.
    /// </summary>
    public class VideoPlayerBanner : ModelBase
    {
        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        public VideoPlayerBanner()
        {
        }
        #endregion //Constructor

        #region Public Properties
        /// <summary>
        /// Set the banner image url.
        /// </summary>
        public string ImageUrl
        {
            get { return GetString("imageUrl"); }
            set { SetString("imageUrl", value); }
        }

        /// <summary>
        /// Set a List of numbers. 
        /// Each number specifies on which second in the movie the banner will pop.
        /// </summary>
        public List<int> Times
        {
            get { return GetIEnumerable<List<int>>("times"); }
            set { SetIEnumerable("times", value); }
        }

        /// <summary>
        /// Set whether the user will be able to close the banner or not.
        /// </summary>
        public bool? CloseBanner
        {
            get { return GetBool("closeBanner"); }
            set { SetBool("closeBanner", value); }
        }

        /// <summary>
        /// Set whether the animate the banner display.
        /// </summary>
        public bool? Animate
        {
            get { return GetBool("animate"); }
            set { SetBool("animate", value); }
        }

        /// <summary>
        /// Set whether the banner is visible or not.
        /// </summary>
        public bool? Visible
        {
            get { return GetBool("visible"); }
            set { SetBool("visible", value); }
        }

        /// <summary>
        /// Set animation duration.
        /// </summary>
        public int? Duration
        {
            get { return GetInt("duration"); }
            set { SetInt("duration", value); }
        }

        /// <summary>
        /// Set whether auto hide is enabled or not.
        /// </summary>
        public bool? Autohide
        {
            get { return GetBool("autohide"); }
            set { SetBool("autohide", value); }
        }

        /// <summary>
        /// Set what is the auto hide delay.
        /// </summary>
        public int? Hidedelay
        {
            get { return GetInt("hidedelay"); }
            set { SetInt("hidedelay", value); }
        }

        /// <summary>
        /// Set the banner link that will open in new window.
        /// </summary>
        public string Link
        {
            get { return GetString("link"); }
            set { SetString("link", value); }
        }

        /// <summary>
        /// Set the banner width.
        /// </summary>
        public string Width
        {
            get { return GetString("width"); }
            set { SetString("width", value); }
        }

        /// <summary>
        /// Set the banner height.
        /// </summary>
        public string Height
        {
            get { return GetString("height"); }
            set { SetString("height", value); }
        }

        /// <summary>
        /// Set the banner specific css class.
        /// </summary>
        public string CSS
        {
            get { return GetString("css"); }
            set { SetString("css", value); }
        }
        #endregion //Public Properties
    }
}