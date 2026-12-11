using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Builder for <see cref="VideoPlayerLinkedCommercial"/> model.
	/// </summary>
	public class VideoPlayerLinkedCommercialBuilder
	{
		#region Public properties
		/// <summary>
		/// A reference to the model for this builder.
		/// </summary>
		public List<VideoPlayerLinkedCommercial> Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public VideoPlayerLinkedCommercialBuilder(List<VideoPlayerLinkedCommercial> model)
		{
			this.Model = model;
		}
		#endregion //Constructor

		#region Setters (Chaining)
		/// <summary>
		/// Adds a new <see cref="VideoPlayerLinkedCommercial"/> to the model collection
		/// </summary>
		/// <returns></returns>
		public VideoPlayerLinkedCommercialWrapper AddLinkedCommercial()
		{
			VideoPlayerLinkedCommercial item = new VideoPlayerLinkedCommercial();
			this.Model.Add(item);
			return new VideoPlayerLinkedCommercialWrapper(item);
		}
		#endregion //Setters (Chaining)
	}
}