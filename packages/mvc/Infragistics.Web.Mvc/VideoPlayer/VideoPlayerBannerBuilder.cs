using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Builder for <see cref="VideoPlayerBanner"/> model.
	/// </summary>
	public class VideoPlayerBannerBuilder
	{
		#region Public properties
		/// <summary>
		/// A reference to the model for this builder.
		/// </summary>
		public List<VideoPlayerBanner> Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public VideoPlayerBannerBuilder(List<VideoPlayerBanner> model)
		{
			this.Model = model;
		}
		#endregion //Constructor

		#region Setters (Chaining)
		/// <summary>
		/// Adds a new <see cref="VideoPlayerBanner"/> to the model collection.
		/// </summary>
		/// <returns></returns>
		public VideoPlayerBannerWrapper AddBanner()
		{
			VideoPlayerBanner item = new VideoPlayerBanner();
			this.Model.Add(item);
			return new VideoPlayerBannerWrapper(item);
		}
		#endregion //Setters (Chaining)
	}
}