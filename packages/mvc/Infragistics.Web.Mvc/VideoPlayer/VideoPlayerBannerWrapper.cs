using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Wrapper for <see cref="VideoPlayerBanner"/> model.
	/// </summary>
	public class VideoPlayerBannerWrapper
	{
		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public VideoPlayerBanner Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public VideoPlayerBannerWrapper(VideoPlayerBanner model)
		{
			this.Model = model;
		}
		#endregion //Constructor

		#region Setters (Chaining)
		/// <summary>
		/// <see cref="VideoPlayerBanner.ImageUrl"/>
		/// </summary>
		/// <param name="imageUrl"></param>
		/// <returns></returns>
		public VideoPlayerBannerWrapper ImageUrl(string imageUrl)
		{
			this.Model.ImageUrl = imageUrl;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerBanner.Times"/>
		/// </summary>
		/// <param name="times"></param>
		/// <returns></returns>
		public VideoPlayerBannerWrapper Times(List<int> times)
		{
			this.Model.Times = times;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerBanner.CloseBanner"/>
		/// </summary>
		/// <param name="closeBanner"></param>
		/// <returns></returns>
		public VideoPlayerBannerWrapper CloseBanner(bool closeBanner)
		{
			this.Model.CloseBanner = closeBanner;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerBanner.Animate"/>
		/// </summary>
		/// <param name="animate"></param>
		/// <returns></returns>
		public VideoPlayerBannerWrapper Animate(bool animate)
		{
			this.Model.Animate = animate;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerBanner.Visible"/>
		/// </summary>
		/// <param name="visible"></param>
		/// <returns></returns>
		public VideoPlayerBannerWrapper Visible(bool visible)
		{
			this.Model.Visible = visible;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerBanner.Duration"/>
		/// </summary>
		/// <param name="duration"></param>
		/// <returns></returns>
		public VideoPlayerBannerWrapper Duration(int duration)
		{
			this.Model.Duration = duration;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerBanner.Autohide"/>
		/// </summary>
		/// <param name="autohide"></param>
		/// <returns></returns>
		public VideoPlayerBannerWrapper Autohide(bool autohide)
		{
			this.Model.Autohide = autohide;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerBanner.Hidedelay"/>
		/// </summary>
		/// <param name="hidedelay"></param>
		/// <returns></returns>
		public VideoPlayerBannerWrapper Hidedelay(int hidedelay)
		{
			this.Model.Hidedelay = hidedelay;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerBanner.Link"/>
		/// </summary>
		/// <param name="link"></param>
		/// <returns></returns>
		public VideoPlayerBannerWrapper Link(string link)
		{
			this.Model.Link = link;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerBanner.Width"/>
		/// </summary>
		/// <param name="width"></param>
		/// <returns></returns>
		public VideoPlayerBannerWrapper Width(string width)
		{
			this.Model.Width = width;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerBanner.Height"/>
		/// </summary>
		/// <param name="height"></param>
		/// <returns></returns>
		public VideoPlayerBannerWrapper Height(string height)
		{
			this.Model.Height = height;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerBanner.CSS"/>
		/// </summary>
		/// <param name="css"></param>
		/// <returns></returns>
		public VideoPlayerBannerWrapper CSS(string css)
		{
			this.Model.CSS = css;
			return this;
		}
		#endregion //Setters (Chaining)
	}
}