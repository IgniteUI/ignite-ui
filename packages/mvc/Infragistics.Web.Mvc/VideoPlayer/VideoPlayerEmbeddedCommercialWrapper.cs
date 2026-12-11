using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Wrapper for <see cref="VideoPlayerEmbeddedCommercial"/> model.
	/// </summary>
	public class VideoPlayerEmbeddedCommercialWrapper
	{
		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public VideoPlayerEmbeddedCommercial Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public VideoPlayerEmbeddedCommercialWrapper(VideoPlayerEmbeddedCommercial model)
		{
			this.Model = model;
		}
		#endregion //Constructor

		#region Setters (Chaining)
		/// <summary>
		/// <see cref="VideoPlayerEmbeddedCommercial.StartTime"/>
		/// </summary>
		/// <param name="startTime"></param>
		/// <returns></returns>
		public VideoPlayerEmbeddedCommercialWrapper StartTime(int startTime)
		{
			this.Model.StartTime = startTime;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerEmbeddedCommercial.EndTime"/>
		/// </summary>
		/// <param name="endTime"></param>
		/// <returns></returns>
		public VideoPlayerEmbeddedCommercialWrapper EndTime(int endTime)
		{
			this.Model.EndTime = endTime;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerEmbeddedCommercial.Link"/>
		/// </summary>
		/// <param name="link"></param>
		/// <returns></returns>
		public VideoPlayerEmbeddedCommercialWrapper Link(string link)
		{
			this.Model.Link = link;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerEmbeddedCommercial.Title"/>
		/// </summary>
		/// <param name="title"></param>
		/// <returns></returns>
		public VideoPlayerEmbeddedCommercialWrapper Title(string title)
		{
			this.Model.Title = title;
			return this;
		}
		#endregion //Setters (Chaining)
	}
}