using System;
using System.Collections.Generic;
using System.Linq;

using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Html;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Wrapper for <see cref="VideoPlayerModel"/> model.
	/// </summary>
	public class VideoPlayerWrapper
	{
		#region Members
		private IHtmlHelper _helper;
		#endregion // Members

		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public VideoPlayerModel Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="helper"></param>
		public VideoPlayerWrapper(IHtmlHelper helper)
		{
			this._helper = helper;
			this.Model = new VideoPlayerModel();
		}
		#endregion //Constructor

		#region Setters (Chaining)
		/// <summary>
		/// <see cref="VideoPlayerModel.ID"/>
		/// </summary>
		/// <param name="id"></param>
		/// <returns></returns>
		public VideoPlayerWrapper ID(string id)
		{
			this.Model.ID = id;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerModel.HtmlAttributes"/>
		/// </summary>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public VideoPlayerWrapper HtmlAttributes(IDictionary<string, object> htmlAttributes)
		{
			this.Model.HtmlAttributes = htmlAttributes;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerModel.Sources"/>
		/// </summary>
		/// <param name="sources"></param>
		/// <returns></returns>
		public VideoPlayerWrapper Sources(List<string> sources)
		{
			this.Model.Sources = sources;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerModel.Width"/>
		/// </summary>
		/// <param name="width"></param>
		/// <returns></returns>
		public VideoPlayerWrapper Width(string width)
		{
			this.Model.Width = width;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerModel.Height"/>
		/// </summary>
		/// <param name="height"></param>
		/// <returns></returns>
		public VideoPlayerWrapper Height(string height)
		{
			this.Model.Height = height;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerModel.PosterUrl"/>
		/// </summary>
		/// <param name="posterUrl"></param>
		/// <returns></returns>
		public VideoPlayerWrapper PosterUrl(string posterUrl)
		{
			this.Model.PosterUrl = posterUrl;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerModel.Preload"/>
		/// </summary>
		/// <param name="preload"></param>
		/// <returns></returns>
		public VideoPlayerWrapper Preload(bool preload)
		{
			this.Model.Preload = preload;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerModel.Autoplay"/>
		/// </summary>
		/// <param name="autoplay"></param>
		/// <returns></returns>
		public VideoPlayerWrapper Autoplay(bool autoplay)
		{
			this.Model.Autoplay = autoplay;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerModel.Autohide"/>
		/// </summary>
		/// <param name="autohide"></param>
		/// <returns></returns>
		public VideoPlayerWrapper Autohide(bool autohide)
		{
			this.Model.Autohide = autohide;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerModel.VolumeAutohideDelay"/>
		/// </summary>
		/// <param name="volumeAutohideDelay"></param>
		/// <returns></returns>
		public VideoPlayerWrapper VolumeAutohideDelay(int volumeAutohideDelay)
		{
			this.Model.VolumeAutohideDelay = volumeAutohideDelay;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerModel.CenterButtonHideDelay"/>
		/// </summary>
		/// <param name="centerButtonHideDelay"></param>
		/// <returns></returns>
		public VideoPlayerWrapper CenterButtonHideDelay(int centerButtonHideDelay)
		{
			this.Model.CenterButtonHideDelay = centerButtonHideDelay;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerModel.Loop"/>
		/// </summary>
		/// <param name="loop"></param>
		/// <returns></returns>
		public VideoPlayerWrapper Loop(bool loop)
		{
			this.Model.Loop = loop;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerModel.BrowserControls"/>
		/// </summary>
		/// <param name="browserControls"></param>
		/// <returns></returns>
		public VideoPlayerWrapper BrowserControls(bool browserControls)
		{
			this.Model.BrowserControls = browserControls;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerModel.Fullscreen"/>
		/// </summary>
		/// <param name="fullscreen"></param>
		/// <returns></returns>
		public VideoPlayerWrapper Fullscreen(bool fullscreen)
		{
			this.Model.Fullscreen = fullscreen;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerModel.Volume"/>
		/// </summary>
		/// <param name="volume"></param>
		/// <returns></returns>
		public VideoPlayerWrapper Volume(double volume)
		{
			this.Model.Volume = volume;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerModel.Muted"/>
		/// </summary>
		/// <param name="muted"></param>
		/// <returns></returns>
		public VideoPlayerWrapper Muted(bool muted)
		{
			this.Model.Muted = muted;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerModel.Title"/>
		/// </summary>
		/// <param name="title"></param>
		/// <returns></returns>
		public VideoPlayerWrapper Title(string title)
		{
			this.Model.Title = title;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerModel.ShowSeekTime"/>
		/// </summary>
		/// <param name="showSeekTime"></param>
		/// <returns></returns>
		public VideoPlayerWrapper ShowSeekTime(bool showSeekTime)
		{
			this.Model.ShowSeekTime = showSeekTime;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerModel.ProgressLabelFormat"/>
		/// </summary>
		/// <param name="progressLabelFormat"></param>
		/// <returns></returns>
		public VideoPlayerWrapper ProgressLabelFormat(string progressLabelFormat)
		{
			this.Model.ProgressLabelFormat = progressLabelFormat;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerModel.Bookmarks"/>
		/// </summary>
		/// <param name="builderAction"></param>
		/// <returns></returns>
		public VideoPlayerWrapper Bookmarks(Action<VideoPlayerBookmarkBuilder> builderAction)
		{
			this.Model.Bookmarks.Clear();
			VideoPlayerBookmarkBuilder builder = new VideoPlayerBookmarkBuilder(this.Model.Bookmarks);
			builderAction(builder);
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerModel.RelatedVideos"/>
		/// </summary>
		/// <param name="builderAction"></param>
		/// <returns></returns>
		public VideoPlayerWrapper RelatedVideos(Action<VideoPlayerRelatedVideoBuilder> builderAction)
		{
			this.Model.RelatedVideos.Clear();
			VideoPlayerRelatedVideoBuilder builder = new VideoPlayerRelatedVideoBuilder(this.Model.RelatedVideos);
			builderAction(builder);
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerModel.Banners"/>
		/// </summary>
		/// <param name="builderAction"></param>
		/// <returns></returns>
		public VideoPlayerWrapper Banners(Action<VideoPlayerBannerBuilder> builderAction)
		{
			this.Model.Banners.Clear();
			VideoPlayerBannerBuilder builder = new VideoPlayerBannerBuilder(this.Model.Banners);
			builderAction(builder);
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerModel.CommercialOptions"/>
		/// </summary>
		/// <param name="wrapperAction"></param>
		/// <returns></returns>
		public VideoPlayerWrapper CommercialOptions(Action<VideoPlayerCommercialOptionsWrapper> wrapperAction)
		{
			VideoPlayerCommercialOptionsWrapper wrapper =
				new VideoPlayerCommercialOptionsWrapper(this.Model.CommercialOptions);
			wrapperAction(wrapper);
			return this;
		}
		#endregion //Setters (Chaining)

		#region Public Methods
		/// <summary>
		/// Render the video player widget with the accumulated model changes in the wrapper.
		/// </summary>
		/// <returns>A HTML div with a script tag bellow it that adds the video player widget to the div.</returns>
		public HtmlString Render()
		{
			return new HtmlString(new VideoPlayerRenderer(this._helper, this.Model).Render());
		}
		#endregion // Public Methods

        #region Setters: ClientEvents
        /// <summary>
        /// <see cref="ModelWidgetBase.ClientEvents"/>
        /// </summary>
        /// <param name="events"></param>
        /// <returns></returns>
        public VideoPlayerWrapper ClientEvents(Dictionary<string, string> events)
        {
            this.Model.ClientEvents = events;
            return this;
        }

        /// <summary>
        /// <see cref="ModelWidgetBase.AddClientEvent"/>
        /// </summary>
        /// <param name="eventName"></param>
        /// <param name="jsFunction"></param>
        /// <returns></returns>
        public VideoPlayerWrapper AddClientEvent(string eventName, string jsFunction)
        {
            this.Model.AddClientEvent(eventName, jsFunction);
            return this;
        }

        #endregion
	}
}