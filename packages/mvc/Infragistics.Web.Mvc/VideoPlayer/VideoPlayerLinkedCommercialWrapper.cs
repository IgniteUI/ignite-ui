using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Wrapper for <see cref="VideoPlayerLinkedCommercial"/> model.
	/// </summary>
	public class VideoPlayerLinkedCommercialWrapper
	{
		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public VideoPlayerLinkedCommercial Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public VideoPlayerLinkedCommercialWrapper(VideoPlayerLinkedCommercial model)
		{
			this.Model = model;
		}
		#endregion //Constructor

		#region Setters (Chaining)
		/// <summary>
		/// <see cref="VideoPlayerLinkedCommercial.Sources"/>
		/// </summary>
		/// <param name="sources"></param>
		/// <returns></returns>
		public VideoPlayerLinkedCommercialWrapper Sources(List<string> sources)
		{
			this.Model.Sources = sources;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerLinkedCommercial.StartTime"/>
		/// </summary>
		/// <param name="startTime"></param>
		/// <returns></returns>
		public VideoPlayerLinkedCommercialWrapper StartTime(int startTime)
		{
			this.Model.StartTime = startTime;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerLinkedCommercial.Link"/>
		/// </summary>
		/// <param name="link"></param>
		/// <returns></returns>
		public VideoPlayerLinkedCommercialWrapper Link(string link)
		{
			this.Model.Link = link;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerLinkedCommercial.Title"/>
		/// </summary>
		/// <param name="title"></param>
		/// <returns></returns>
		public VideoPlayerLinkedCommercialWrapper Title(string title)
		{
			this.Model.Title = title;
			return this;
		}
		#endregion //Setters (Chaining)
	}
}