using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Wrapper for <see cref="VideoPlayerBookmark"/> model.
	/// </summary>
	public class VideoPlayerBookmarkWrapper
	{
		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public VideoPlayerBookmark Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public VideoPlayerBookmarkWrapper(VideoPlayerBookmark model)
		{
			this.Model = model;
		}
		#endregion //Constructor

		#region Setters (Chaining)
		/// <summary>
		/// <see cref="VideoPlayerBookmark.Time"/>
		/// </summary>
		/// <param name="time"></param>
		/// <returns></returns>
		public VideoPlayerBookmarkWrapper Time(int time)
		{
			this.Model.Time = time;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerBookmark.Title"/>
		/// </summary>
		/// <param name="title"></param>
		/// <returns></returns>
		public VideoPlayerBookmarkWrapper Title(string title)
		{
			this.Model.Title = title;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerBookmark.Disabled"/>
		/// </summary>
		/// <param name="disabled"></param>
		/// <returns></returns>
		public VideoPlayerBookmarkWrapper Disabled(bool disabled)
		{
			this.Model.Disabled = disabled;
			return this;
		}
		#endregion //Setters (Chaining)
	}
}