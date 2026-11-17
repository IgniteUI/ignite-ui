using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.Grid
{
	/// <summary>
	///Settings related to content scrolling
	/// </summary>
	public class ScrollSettingsWrapper
	{
		#region Members
		internal ScrollSettings settings = new ScrollSettings();
		#endregion //Members

		/// <summary>
		///Sets gets current vertical position. 
		/// </summary>
		/// <param name="scrTop"></param>
		/// <returns></returns>
		public ScrollSettingsWrapper ScrollTop(int scrTop)
		{
			this.settings.ScrollTop = scrTop;
			return this;
		}

		/// <summary>
		///Sets gets current horizontal position.
		/// </summary>
		/// <param name="scrLeft"></param>
		/// <returns></returns>
		public ScrollSettingsWrapper ScrollLeft(int scrLeft)
		{
			this.settings.ScrollLeft = scrLeft;
			return this;
		}

		/// <summary>
		///Sets gets the step of the default scrolling behavior when using mouse wheel.
		/// </summary>
		/// <param name="wheelStep"></param>
		/// <returns></returns>
		public ScrollSettingsWrapper WheelStep(int wheelStep)
		{
			this.settings.WheelStep = wheelStep;
			return this;
		}

		/// <summary>
		///Sets gets if smoother scrolling with small intertia should be used when using mouse wheel.
		/// </summary>
		/// <param name="isSmoothing"></param>
		/// <returns></returns>
		public ScrollSettingsWrapper Smoothing(bool isSmoothing)
		{
			this.settings.Smoothing = isSmoothing;
			return this;
		}


		/// <summary>
		///Sets or gets the modifier for how many pixels will be scrolled when using the mouse wheel once. This is used only for the smooth scrolling behavior.
		/// </summary>
		/// <param name="smoothingStep"></param>
		/// <returns></returns>
		public ScrollSettingsWrapper SmoothingStep(double smoothingStep)
		{
			this.settings.SmoothingStep = smoothingStep;
			return this;
		}


		/// <summary>
		///Sets or gets the modifier for how long the scroll ‘animation’ lasts when using the mouse wheel once. This is used only for the smooth scrolling behavior.
		/// </summary>
		/// <param name="smoothingDuration"></param>
		/// <returns></returns>
        public ScrollSettingsWrapper SmoothingDuration(double smoothingDuration)
		{
			this.settings.SmoothingDuration = smoothingDuration;
			return this;
		}

		/// <summary>
		///Sets gets the modifier for how much the inertia scrolls on mobile devices.
		/// </summary>
		/// <param name="inertiaStep"></param>
		/// <returns></returns>
        public ScrollSettingsWrapper InertiaStep(double inertiaStep)
		{
			this.settings.InertiaStep = inertiaStep;
			return this;
		}

		/// <summary>
		///Sets gets the modifier for how long the inertia last on mobile devices.
		/// </summary>
		/// <param name="inertiaDuration"></param>
		/// <returns></returns>
        public ScrollSettingsWrapper InertiaDuration(double inertiaDuration)
		{
			this.settings.InertiaDuration = inertiaDuration;
			return this;
		}

	}
}