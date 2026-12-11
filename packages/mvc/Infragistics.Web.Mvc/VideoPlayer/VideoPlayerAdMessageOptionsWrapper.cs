using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Wrapper for <see cref="VideoPlayerAdMessageOptions"/> model.
	/// </summary>
	public class VideoPlayerAdMessageOptionsWrapper
	{
		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public VideoPlayerAdMessageOptions Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public VideoPlayerAdMessageOptionsWrapper(VideoPlayerAdMessageOptions model)
		{
			this.Model = model;
		}
		#endregion //Constructor

		#region Setters (Chaining)
		/// <summary>
		/// <see cref="VideoPlayerAdMessageOptions.Animate"/>
		/// </summary>
		/// <param name="animate"></param>
		/// <returns></returns>
		public VideoPlayerAdMessageOptionsWrapper Animate(bool animate)
		{
			this.Model.Animate = animate;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerAdMessageOptions.AutoHide"/>
		/// </summary>
		/// <param name="autoHide"></param>
		/// <returns></returns>
		public VideoPlayerAdMessageOptionsWrapper AutoHide(bool autoHide)
		{
			this.Model.AutoHide = autoHide;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerAdMessageOptions.HideDelay"/>
		/// </summary>
		/// <param name="hideDelay"></param>
		/// <returns></returns>
		public VideoPlayerAdMessageOptionsWrapper HideDelay(int hideDelay)
		{
			this.Model.HideDelay = hideDelay;
			return this;
		}

		/// <summary>
		/// <see cref="VideoPlayerAdMessageOptions.AnimationDuration"/>
		/// </summary>
		/// <param name="animationDuration"></param>
		/// <returns></returns>
		public VideoPlayerAdMessageOptionsWrapper AnimationDuration(int animationDuration)
		{
			this.Model.AnimationDuration = animationDuration;
			return this;
		}
		#endregion //Setters (Chaining)
	}
}