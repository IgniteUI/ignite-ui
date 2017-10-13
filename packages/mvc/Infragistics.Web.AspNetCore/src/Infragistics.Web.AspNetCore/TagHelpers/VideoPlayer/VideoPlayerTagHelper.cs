using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.VideoPlayer
{
    [HtmlTargetElement(Constants.VideoPlayerTagHelper.ElementName)]
    [RestrictChildren(Constants.VideoPlayerCommercialOptionsTagHelper.ElementName,
        Constants.VideoPlayerBookmarksTagHelper.ElementName,
        Constants.VideoPlayerRelatedVideosTagHelper.ElementName,
        Constants.VideoPlayerBannersTagHelper.ElementName)]
    public class VideoPlayerTagHelper : VideoPlayerModel
    {
        public VideoPlayerTagHelper(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {

        }

        private string _ended;

        /// <summary>
        /// Occurs when video has ended.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.source to get the url of the playing video.<br></br>
        /// Use ui.duration to get the video duration in seconds.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.VideoPlayerTagHelper.EndedEventAttributeName)]
        public string Ended
        {
            get { return _ended; }
            set
            {
                _ended = value;
                ClientEvents.Add(VideoPlayerClientEvents.Ended, _ended);
            }
        }

        private string _playing;

        /// <summary>
        /// Occurs when video gets playing.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.source to get the url of the playing video.<br></br>
        /// Use ui.duration to get the video duration in seconds.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.VideoPlayerTagHelper.PlayingEventAttributeName)]
        public string Playing
        {
            get { return _playing; }
            set
            {
                _playing = value;
                ClientEvents.Add(VideoPlayerClientEvents.Playing, _playing);
            }
        }

        private string _paused;

        /// <summary>
        /// Occurs when video is paused.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.source to get the url of the playing video.<br></br>
        /// Use ui.duration to get the video duration in seconds.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.VideoPlayerTagHelper.PausedEventAttributeName)]
        public string Paused
        {
            get { return _paused; }
            set
            {
                _paused = value;
                ClientEvents.Add(VideoPlayerClientEvents.Paused, _paused);
            }
        }

        private string _buffering;

        /// <summary>
        /// Occurs when a chunk of data is buffered.<br></br>
        /// Use ui.source to get the url of the playing video.<br></br>
        /// Use ui.buffered to get buffered percentage.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.VideoPlayerTagHelper.BufferingEventAttributeName)]
        public string Buffering
        {
            get { return _buffering; }
            set
            {
                _buffering = value;
                ClientEvents.Add(VideoPlayerClientEvents.Buffering, _buffering);
            }
        }

        private string _progress;

        /// <summary>
        /// Occurs when video has advanced the playback position.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.source to get the url of the playing video.<br></br>
        /// Use ui.currentTime to get current position in the video at which the event was fired.<br></br>
        /// Use ui.duration to get the video duration in seconds.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.VideoPlayerTagHelper.ProgressEventAttributeName)]
        public string Progress
        {
            get { return _progress; }
            set
            {
                _progress = value;
                ClientEvents.Add(VideoPlayerClientEvents.Progress, _progress);
            }
        }

        private string _waiting;

        /// <summary>
        /// Occurs when igVideoPlayer is waiting for data from the server.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.source to get the url of the playing video.<br></br>
        /// Use ui.currentTime to get current position in the video at which the event was fired.<br></br>
        /// Use ui.duration to get the video duration in seconds.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.VideoPlayerTagHelper.WaitingEventAttributeName)]
        public string Waiting
        {
            get { return _waiting; }
            set
            {
                _waiting = value;
                ClientEvents.Add(VideoPlayerClientEvents.Waiting, _waiting);
            }
        }

        private string _bookmarkHit;

        /// <summary>
        /// Occurs when the bookmark is hit.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.source to get the url of the playing video.<br></br>
        /// Use ui.bookmark to get the bookmark object from the bookmarks array.<br></br>
        /// Use ui.bookmarkElement to get the html element in the DOM.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.VideoPlayerTagHelper.BookmarkHitEventAttributeName)]
        public string BookmarkHit
        {
            get { return _bookmarkHit; }
            set
            {
                _bookmarkHit = value;
                ClientEvents.Add(VideoPlayerClientEvents.BookmarkHit, _bookmarkHit);
            }
        }

        private string _bookmarkClick;

        /// <summary>
        /// Occurs when the bookmark is clicked.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.bookmark to get the bookmark object from the bookmarks array.<br></br>
        /// Use ui.bookmarkElement to get the html element in the DOM.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.VideoPlayerTagHelper.BookmarkClickEventAttributeName)]
        public string BookmarkClick
        {
            get { return _bookmarkClick; }
            set
            {
                _bookmarkClick = value;
                ClientEvents.Add(VideoPlayerClientEvents.BookmarkClick, _bookmarkClick);
            }
        }

        private string _enterFullScreen;

        /// <summary>
        /// Occurs when igVideoPlayer enters full screen mode.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.source to get the url of the playing video.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.VideoPlayerTagHelper.EnterFullScreenEventAttributeName)]
        public string EnterFullScreen
        {
            get { return _enterFullScreen; }
            set
            {
                _enterFullScreen = value;
                ClientEvents.Add(VideoPlayerClientEvents.EnterFullScreen, _enterFullScreen);
            }
        }

        private string _exitFullScreen;

        /// <summary>
        /// Occurs when igVideoPlayer exits full screen mode.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.source to get the url of the playing video.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.VideoPlayerTagHelper.ExitFullScreenEventAttributeName)]
        public string ExitFullScreen
        {
            get { return _exitFullScreen; }
            set
            {
                _exitFullScreen = value;
                ClientEvents.Add(VideoPlayerClientEvents.ExitFullScreen, _exitFullScreen);
            }
        }

        private string _relatedVideoClick;

        /// <summary>
        /// Occurs when related video is clicked.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.relatedVideo to get the relatedVideo object from the relatedVideos array.<br></br>
        /// Use ui.relatedVideoElement to get the relatedVideo html element in the DOM.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.VideoPlayerTagHelper.RelatedVideoClickEventAttributeName)]
        public string RelatedVideoClick
        {
            get { return _relatedVideoClick; }
            set
            {
                _relatedVideoClick = value;
                ClientEvents.Add(VideoPlayerClientEvents.RelatedVideoClick, _relatedVideoClick);
            }
        }

        private string _bannerVisible;

        /// <summary>
        /// Defines the name of the player banner visible event. Fired when the banner has been displayed.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.index to get the banner index in the banners array.<br></br>
        /// Use ui.banner to get the banner object from the banners array.<br></br>
        /// Use ui.bannerElement to get the banner html element in the DOM.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.VideoPlayerTagHelper.BannerVisibleEventAttributeName)]
        public string BannerVisible
        {
            get { return _bannerVisible; }
            set
            {
                _bannerVisible = value;
                ClientEvents.Add(VideoPlayerClientEvents.BannerVisible, _bannerVisible);
            }
        }

        private string _bannerHidden;

        /// <summary>
        /// Occurs when the banner is hidden.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.index to get the banner index in the banners array.<br></br>
        /// Use ui.banner to get the banner object from the banners array.<br></br>
        /// Use ui.bannerElement to get the banner html element in the DOM.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.VideoPlayerTagHelper.BannerHiddenEventAttributeName)]
        public string BannerHidden
        {
            get { return _bannerHidden; }
            set
            {
                _bannerHidden = value;
                ClientEvents.Add(VideoPlayerClientEvents.BannerHidden, _bannerHidden);
            }
        }

        private string _bannerClick;

        /// <summary>
        /// Occurs when the banner is clicked.<br></br>
        /// Function takes arguments evt and ui.<br></br>
        /// Use ui.bannerElement to get the banner html element in the DOM.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.VideoPlayerTagHelper.BannerClickEventAttributeName)]
        public string BannerClick
        {
            get { return _bannerClick; }
            set
            {
                _bannerClick = value;
                ClientEvents.Add(VideoPlayerClientEvents.BannerClick, _bannerClick);
            }
        }

        private string _browserNotSupported;

        /// <summary>
        /// Occurs when browser does not support HTML 5 video.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.VideoPlayerTagHelper.BrowserNotSupportedEventAttributeName)]
        public string BrowserNotSupported
        {
            get { return _browserNotSupported; }
            set
            {
                _browserNotSupported = value;
                ClientEvents.Add(VideoPlayerClientEvents.BrowserNotSupported, _browserNotSupported);
            }
        }

        public override async Task ProcessAsync(TagHelperContext context, TagHelperOutput output)
        {
            if (context == null)
            {
                throw new ArgumentNullException(nameof(context));
            }

            if (output == null)
            {
                throw new ArgumentNullException(nameof(output));
            }

            this.ContextualizeViewContext();

            context.Items.Add<VideoPlayerTagHelper>(this);

            await output.GetChildContentAsync();

                        this.HtmlAttributes = this.GetCustomAttributes(output);

            var renderer = new VideoPlayerRenderer(this.HtmlHelper, this);

            output.TagName = string.Empty;
            output.Content.AppendHtml(renderer.Render());
        }
    }
}
