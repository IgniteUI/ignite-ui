namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Names of client events exposed by Video Player (igVideoPlayer widget)
    /// </summary>
    public static class VideoPlayerClientEvents
    {
        /// <summary>
        /// Occurs when video has ended.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.source to get the url of the playing video.<br></br>
        /// Use ui.duration to get the video duration in seconds.<br></br>
        /// </summary>
        public const string Ended = "ended";
        /// <summary>
        /// Occurs when video gets playing.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.source to get the url of the playing video.<br></br>
        /// Use ui.duration to get the video duration in seconds.<br></br>
        /// </summary>
        public const string Playing = "playing";
        /// <summary>
        /// Occurs when video is paused.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.source to get the url of the playing video.<br></br>
        /// Use ui.duration to get the video duration in seconds.<br></br>
        /// </summary>
        public const string Paused = "paused";
        /// <summary>
        /// Occurs when a chunk of data is buffered.<br></br>
        /// Use ui.source to get the url of the playing video.<br></br>
        /// Use ui.buffered to get buffered percentage.<br></br>
        /// </summary>
        public const string Buffering = "buffering";
        /// <summary>
        /// Occurs when video has advanced the playback position.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.source to get the url of the playing video.<br></br>
        /// Use ui.currentTime to get current position in the video at which the event was fired.<br></br>
        /// Use ui.duration to get the video duration in seconds.<br></br>
        /// </summary>
        public const string Progress = "progress";
        /// <summary>
        /// Occurs when igVideoPlayer is waiting for data from the server.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        ///	Use ui.source to get the url of the playing video.<br></br>
        ///	Use ui.currentTime to get current position in the video at which the event was fired.<br></br>
        ///	Use ui.duration to get the video duration in seconds.<br></br>
        /// </summary>
        public const string Waiting = "waiting";
        /// <summary>
        /// Occurs when the bookmark is hit.<br></br>
        ///	Function takes arguments evt and ui.<br></br>
        ///	Use ui.source to get the url of the playing video.<br></br>
        ///	Use ui.bookmark to get the bookmark object from the bookmarks array.<br></br>
        ///	Use ui.bookmarkElement to get the html element in the DOM.<br></br>
        /// </summary>
        public const string BookmarkHit = "bookmarkHit";
        /// <summary>
        /// Occurs when the bookmark is clicked.<br></br>
        ///	Function takes arguments evt and ui.<br></br>
        ///	Use ui.bookmark to get the bookmark object from the bookmarks array.<br></br>
        ///	Use ui.bookmarkElement to get the html element in the DOM.<br></br>
        /// </summary>
        public const string BookmarkClick = "bookmarkClick";
        /// <summary>
        /// Occurs when igVideoPlayer enters full screen mode.<br></br>
        ///	Function takes arguments evt and ui.<br></br>
        ///	Use ui.source to get the url of the playing video.<br></br>
        /// </summary>
        public const string EnterFullScreen = "enterFullScreen";
        /// <summary>
        /// Occurs when igVideoPlayer exits full screen mode.<br></br>
        ///	Function takes arguments evt and ui.<br></br>
        ///	Use ui.source to get the url of the playing video.<br></br>
        /// </summary>
        public const string ExitFullScreen = "exitFullScreen";
        /// <summary>
        /// Occurs when related video is clicked.<br></br>
        ///	Function takes arguments evt and ui.<br></br>
        ///	Use ui.relatedVideo to get the relatedVideo object from the relatedVideos array.<br></br>
        ///	Use ui.relatedVideoElement to get the relatedVideo html element in the DOM.<br></br>
        /// </summary>
        public const string RelatedVideoClick = "relatedVideoClick";
        /// <summary>
        /// Defines the name of the player banner visible event. Fired when the banner has been displayed.<br></br>
        ///	Function takes arguments evt and ui.<br></br>
        ///	Use ui.index to get the banner index in the banners array.<br></br>
        ///	Use ui.banner to get the banner object from the banners array.<br></br>
        ///	Use ui.bannerElement to get the banner html element in the DOM.<br></br>
        /// </summary>
        public const string BannerVisible = "bannerVisible";
        /// <summary>
        /// Occurs when the banner is hidden.<br></br>
        ///	Function takes arguments evt and ui.<br></br>
        ///	Use ui.index to get the banner index in the banners array.<br></br>
        ///	Use ui.banner to get the banner object from the banners array.<br></br>
        ///	Use ui.bannerElement to get the banner html element in the DOM.<br></br>
        /// </summary>
        public const string BannerHidden = "bannerHidden";
        /// <summary>
        /// Occurs when the banner is clicked.<br></br>
        ///	Function takes arguments evt and ui.<br></br>
        ///	Use ui.bannerElement to get the banner html element in the DOM.<br></br>
        /// </summary>
        public const string BannerClick = "bannerClick";
        /// <summary>
        /// Occurs when browser does not support HTML 5 video.<br></br>
        /// </summary>
        public const string BrowserNotSupported = "browserNotSupported";
    }
}