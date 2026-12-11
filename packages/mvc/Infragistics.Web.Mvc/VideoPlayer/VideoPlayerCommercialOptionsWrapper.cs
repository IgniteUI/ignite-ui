using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Wrapper for <see cref="VideoPlayerCommercialOptions"/> model.
	/// </summary>
	public class VideoPlayerCommercialOptionsWrapper
	{
		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public VideoPlayerCommercialOptions Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public VideoPlayerCommercialOptionsWrapper(VideoPlayerCommercialOptions model)
		{
			this.Model = model;
		}
		#endregion //Constructor

		#region Setters (Chaining)
		/// <summary>
		/// <see cref="VideoPlayerCommercialOptions.LinkedCommercials"/>
		/// </summary>
		/// <param name="builderAction"></param>
		/// <returns></returns>
		public VideoPlayerCommercialOptionsWrapper LinkedCommercials(Action<VideoPlayerLinkedCommercialBuilder> builderAction)
		{
			this.Model.LinkedCommercials.Clear();
			VideoPlayerLinkedCommercialBuilder builder = new VideoPlayerLinkedCommercialBuilder(this.Model.LinkedCommercials);
			builderAction(builder);
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerCommercialOptions.EmbeddedCommercials"/>
		/// </summary>
		/// <param name="builderAction"></param>
		/// <returns></returns>
		public VideoPlayerCommercialOptionsWrapper EmbeddedCommercials(Action<VideoPlayerEmbeddedCommercialBuilder> builderAction)
		{
			VideoPlayerEmbeddedCommercialBuilder builder =
				new VideoPlayerEmbeddedCommercialBuilder(this.Model.EmbeddedCommercials);
			builderAction(builder);
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerCommercialOptions.AlwaysPlayCommercials"/>
		/// </summary>
		/// <param name="alwaysPlayCommercials"></param>
		/// <returns></returns>
		public VideoPlayerCommercialOptionsWrapper AlwaysPlayCommercials(bool alwaysPlayCommercials)
		{
			this.Model.AlwaysPlayCommercials = alwaysPlayCommercials;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerCommercialOptions.ShowBookmarks"/>
		/// </summary>
		/// <param name="showBookmarks"></param>
		/// <returns></returns>
		public VideoPlayerCommercialOptionsWrapper ShowBookmarks(bool showBookmarks)
		{
			this.Model.ShowBookmarks = showBookmarks;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerCommercialOptions.AdMessageOptions"/>
		/// </summary>
		/// <param name="wrapperAction"></param>
		/// <returns></returns>
		public VideoPlayerCommercialOptionsWrapper AdMessageOptions(Action<VideoPlayerAdMessageOptionsWrapper> wrapperAction)
		{
			VideoPlayerAdMessageOptionsWrapper wrapper = new VideoPlayerAdMessageOptionsWrapper(this.Model.AdMessageOptions);
			wrapperAction(wrapper);
			return this;
		}
		#endregion //Setters (Chaining)
	}
}