using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Wrapper for <see cref="VideoPlayerRelatedVideo"/> model.
	/// </summary>
	public class VideoPlayerRelatedVideoWrapper
	{
		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public VideoPlayerRelatedVideo Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public VideoPlayerRelatedVideoWrapper(VideoPlayerRelatedVideo model)
		{
			this.Model = model;
		}
		#endregion //Constructor

		#region Setters (Chaining)
		/// <summary>
		/// <see cref="VideoPlayerRelatedVideo.ImageUrl"/>
		/// </summary>
		/// <param name="imageUrl"></param>
		/// <returns></returns>
		public VideoPlayerRelatedVideoWrapper ImageUrl(string imageUrl)
		{
			this.Model.ImageUrl = imageUrl;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerRelatedVideo.Title"/>
		/// </summary>
		/// <param name="title"></param>
		/// <returns></returns>
		public VideoPlayerRelatedVideoWrapper Title(string title)
		{
			this.Model.Title = title;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerRelatedVideo.Width"/>
		/// </summary>
		/// <param name="width"></param>
		/// <returns></returns>
		public VideoPlayerRelatedVideoWrapper Width(string width)
		{
			this.Model.Width = width;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerRelatedVideo.Height"/>
		/// </summary>
		/// <param name="height"></param>
		/// <returns></returns>
		public VideoPlayerRelatedVideoWrapper Height(string height)
		{
			this.Model.Height = height;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerRelatedVideo.Link"/>
		/// </summary>
		/// <param name="link"></param>
		/// <returns></returns>
		public VideoPlayerRelatedVideoWrapper Link(string link)
		{
			this.Model.Link = link;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerRelatedVideo.Sources"/>
		/// </summary>
		/// <param name="sources"></param>
		/// <returns></returns>
		public VideoPlayerRelatedVideoWrapper Sources(List<string> sources)
		{
			this.Model.Sources = sources;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerRelatedVideo.CSS"/>
		/// </summary>
		/// <param name="css"></param>
		/// <returns></returns>
		public VideoPlayerRelatedVideoWrapper CSS(string css)
		{
			this.Model.CSS = css;
			return this;
		}
		#endregion //Setters (Chaining)
	}
}