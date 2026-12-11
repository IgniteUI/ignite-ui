using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing the options for VideoPlayer's AdMessage feature.
    /// </summary>
    public class VideoPlayerAdMessageOptions : ModelBase
    {
        #region Public Properties
        /// <summary>
        /// Set whether to animate the showing of the ad message.
        /// </summary>
        public bool? Animate
        {
            get { return GetBool("animate"); }
            set { SetBool("animate", value); }
        }

        /// <summary>
        /// Set whether the ad message will auto hide.
        /// </summary>
        public bool? AutoHide
        {
            get { return GetBool("autoHide"); }
            set { SetBool("autoHide", value); }
        }

        /// <summary>
        /// Set the ad message hide delay.
        /// </summary>
        public int? HideDelay
        {
            get { return GetInt("hideDelay"); }
            set { SetInt("hideDelay", value); }
        }

        /// <summary>
        /// 
        /// </summary>
        public int? AnimationDuration
        {
            get { return GetInt("animationDuration"); }
            set { SetInt("animationDuration", value); }
        }
        #endregion //Public Properties
    }
}