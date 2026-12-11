using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Builder for <see cref="VideoPlayerEmbeddedCommercial"/> model.
	/// </summary>
	public class VideoPlayerEmbeddedCommercialBuilder
	{
		#region Public properties
		/// <summary>
		/// A reference to the model for this builder.
		/// </summary>
		public List<VideoPlayerEmbeddedCommercial> Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public VideoPlayerEmbeddedCommercialBuilder(List<VideoPlayerEmbeddedCommercial> model)
		{
			this.Model = model;
		}
		#endregion //Constructor

		#region Setters (Chaining)
		/// <summary>
		/// Adds a new <see cref="VideoPlayerEmbeddedCommercial"/> to the model collection
		/// </summary>
		/// <returns></returns>
		public VideoPlayerEmbeddedCommercialWrapper AddEmbeddedCommercial()
		{
			VideoPlayerEmbeddedCommercial item = new VideoPlayerEmbeddedCommercial();
			Model.Add(item);
			return new VideoPlayerEmbeddedCommercialWrapper(item);
		}
		#endregion //Setters (Chaining)
	}
}