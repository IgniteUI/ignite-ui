using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Microsoft.AspNetCore.Mvc.Rendering;
using Infragistics.Web.Mvc.Framework;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing the options for the VideoPlayer widget.
    /// </summary>
    public class VideoPlayerModel : LocalizationBaseModel
    {
        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        public VideoPlayerModel()
        {
        }

        public VideoPlayerModel(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {

        }
        #endregion //Constructor

        #region Public Properties
        /// <summary>
        /// Set the ID of the div on which the VideoPlayer widget will be created.
        /// </summary>
        public string ID { get; set; }

        /// <summary>
        /// Sets custom attributes of the div on which the VideoPlayer widget will be created.
        /// </summary>
        [HtmlAttributeNotBound]
        public IDictionary<string, object> HtmlAttributes { get; set; }

        /// <summary>
        /// Set a list of video sources to choose from. 
        /// Best coded/format is automatically detected by this control. 
        /// Supported Types are depending on the browser and could be one of the following mov, mp4, webm, ogv.
        /// </summary>
        public List<string> Sources
        {
            get { return GetIEnumerable<List<string>>("sources"); }
            set { SetIEnumerable("sources", value); }
        }

        /// <summary>
        /// Set the width of the control. 
        /// By default null will stretch the control to fit data, if no other widths are defined.
        /// </summary>
        public string Width
        {
            get { return GetString("width"); }
            set { SetString("width", value); }
        }

        /// <summary>
        /// Set the height of the control. 
        /// By default null will stretch the control to fit data, if no other heights are defined.
        /// </summary>
        public string Height
        {
            get { return GetString("height"); }
            set { SetString("height", value); }
        }

        /// <summary>
        /// Set a URL to an image to show, when no video data is available.
        /// </summary>
        public string PosterUrl
        {
            get { return GetString("posterUrl"); }
            set { SetString("posterUrl", value); }
        }

        /// <summary>
        /// Set whether to preload load inital data for duration of video. 
        /// If true it may start buffering the video, but this highly depends on the specific browser implementation.
        /// </summary>
        public bool? Preload
        {
            get { return GetBool("preload"); }
            set { SetBool("preload", value); }
        }

        /// <summary>
        /// Set whether the video should start playing immediately after the control is loaded.
        /// </summary>
        public bool? Autoplay
        {
            get { return GetBool("autoplay"); }
            set { SetBool("autoplay", value); }
        }

        /// <summary>
        /// Set whether player controls will auto hide when video is not hovered. 
        /// This is applicable only when Infragistics playback controls are used.
        /// </summary>
        public bool? Autohide
        {
            get { return GetBool("autohide"); }
            set { SetBool("autohide", value); }
        }

        /// <summary>
        /// Set volume slider auto hide delay.
        /// This is applicable only when Infragistics playback controls are used.
        /// </summary>
        public int? VolumeAutohideDelay
        {
            get { return GetInt("volumeAutohideDelay"); }
            set { SetInt("volumeAutohideDelay", value); }
        }

        /// <summary>
        /// 
        /// </summary>
        public int? CenterButtonHideDelay
        {
            get { return GetInt("centerButtonHideDelay"); }
            set { SetInt("centerButtonHideDelay", value); }
        }

        /// <summary>
        /// Set whether the video to start again after it has ended.
        /// </summary>
        public bool? Loop
        {
            get { return GetBool("loop"); }
            set { SetBool("loop", value); }
        }

        /// <summary>
        /// Set whether if you want to use the built in browser controls. 
        /// By default player uses Infragistics playback controls. 
        /// Note that you may have different look and feel accross different browsers if you use the built in browser controls.
        /// </summary>
        public bool? BrowserControls
        {
            get { return GetBool("browserControls"); }
            set { SetBool("browserControls", value); }
        }

        /// <summary>
        /// Set whether the video player to be in full screen or not. 
        /// This is not a pure full screen, because browsers do not allow that. 
        /// It just sets 100% width and height to the control.
        /// </summary>
        public bool? Fullscreen
        {
            get { return GetBool("fullscreen"); }
            set { SetBool("fullscreen", value); }
        }

        /// <summary>
        /// Set the video volume. 
        /// It can be between 0.0 and 1.0.
        /// </summary>
        public double? Volume
        {
            get { return GetDouble("volume"); }
            set { SetDouble("volume", value); }
        }

        /// <summary>
        /// Set whether video volume is muted.
        /// </summary>
        public bool? Muted
        {
            get { return GetBool("muted"); }
            set { SetBool("muted", value); }
        }

        /// <summary>
        /// Set video title.
        /// </summary>
        public string Title
        {
            get { return GetString("title"); }
            set { SetString("title", value); }
        }

        /// <summary>
        /// Set whether the control seek tool tip will be shown when hovering the video progress bar.
        /// </summary>
        public bool? ShowSeekTime
        {
            get { return GetBool("showSeekTime"); }
            set { SetBool("showSeekTime", value); }
        }

        /// <summary>
        /// Sets the format of the video progress label. 
        /// You should use ${currentTime} to represent current playback position and ${duration} to represent video duration.
        /// </summary>
        public string ProgressLabelFormat
        {
            get { return GetString("progressLabelFormat"); }
            set { SetString("progressLabelFormat", value); }
        }

        /// <summary>
        /// Set an array of bookmarks that will be displayed in the video player control.
        /// </summary>
        [HtmlAttributeNotBound]
        public List<VideoPlayerBookmark> Bookmarks
        {
            get { return GetIEnumerable<List<VideoPlayerBookmark>>("bookmarks"); }
            set { SetIEnumerable("bookmarks", value); }
        }

        /// <summary>
        /// Set an array of related videos that will be displayed when video playback has ended.
        /// </summary>
        [HtmlAttributeNotBound]
        public List<VideoPlayerRelatedVideo> RelatedVideos
        {
            get { return GetIEnumerable<List<VideoPlayerRelatedVideo>>("relatedVideos"); }
            set { SetIEnumerable("relatedVideos", value); }
        }

        /// <summary>
        /// Set custom banners.
        /// </summary>
        [HtmlAttributeNotBound]
        public List<VideoPlayerBanner> Banners
        {
            get { return GetIEnumerable<List<VideoPlayerBanner>>("banners"); }
            set { SetIEnumerable<List<VideoPlayerBanner>>("banners", value); }
        }

        /// <summary>
        /// 
        /// </summary>
        [HtmlAttributeNotBound]
        public VideoPlayerCommercialOptions CommercialOptions
        {
            get { return GetModel<VideoPlayerCommercialOptions>("commercials"); }
            set { SetModel("commercials", value); }
        }
        #endregion //Public Properties
    }
}