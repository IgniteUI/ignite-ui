using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Builder for <see cref="VideoPlayerBookmark"/> model.
	/// </summary>
	public class VideoPlayerBookmarkBuilder
	{
		#region Public properties
		/// <summary>
		/// A reference to the model for this builder.
		/// </summary>
		public List<VideoPlayerBookmark> Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public VideoPlayerBookmarkBuilder(List<VideoPlayerBookmark> model)
		{
			this.Model = model;
		}
		#endregion //Constructor

		#region Setters (Chaining)
		/// <summary>
		/// Adds a new <see cref="VideoPlayerBookmark"/> to the model collection
		/// </summary>
		/// <returns></returns>
		public VideoPlayerBookmarkWrapper AddBookmark()
		{
			VideoPlayerBookmark item = new VideoPlayerBookmark();
			this.Model.Add(item);
			return new VideoPlayerBookmarkWrapper(item);
		}
		#endregion //Setters (Chaining)
	}
}