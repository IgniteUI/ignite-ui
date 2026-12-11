using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Builder for <see cref="VideoPlayerRelatedVideo"/> model.
	/// </summary>
	public class VideoPlayerRelatedVideoBuilder
	{
		#region Public properties
		/// <summary>
		/// A reference to the model for this builder.
		/// </summary>
		public List<VideoPlayerRelatedVideo> Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public VideoPlayerRelatedVideoBuilder(List<VideoPlayerRelatedVideo> model)
		{
			this.Model = model;
		}
		#endregion //Constructor

		#region Setters (Chaining)
		/// <summary>
		/// Adds a new <see cref="VideoPlayerRelatedVideo"/> to the model collection.
		/// </summary>
		/// <returns></returns>
		public VideoPlayerRelatedVideoWrapper AddRelatedVideo()
		{
			VideoPlayerRelatedVideo item = new VideoPlayerRelatedVideo();
			this.Model.Add(item);
			return new VideoPlayerRelatedVideoWrapper(item);
		}
		#endregion //Setters (Chaining)
	}
}