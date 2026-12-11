using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.Grid
{

	/// <summary>
	///Settings related to content scrolling
	/// </summary>
	public class ScrollSettings : ModelWidgetBase
	{

		/// <summary>
		///Sets gets current vertical position. 
		/// </summary>
		public int? ScrollTop {
			get { return GetInt("scrollTop"); }
			set { SetInt("scrollTop", value); }
		}

		/// <summary>
		///Sets gets current horizontal position.
		/// </summary>
		public int? ScrollLeft {
			get { return GetInt("scrollLeft"); }
			set { SetInt("scrollLeft", value); }
		}

		/// <summary>
		///Sets gets the step of the default scrolling behavior when using mouse wheel.
		/// </summary>
		public int? WheelStep {
			get { return GetInt("wheelStep"); }
			set { SetInt("wheelStep", value); }
		}

		/// <summary>
		///Sets gets if smoother scrolling with small intertia should be used when using mouse wheel.
		/// </summary>
		public bool? Smoothing
		{
			get { return GetBool("smoothing"); }
			set { SetBool("smoothing", value); }
		}

		/// <summary>
		///Sets or gets the modifier for how many pixels will be scrolled when using the mouse wheel once. This is used only for the smooth scrolling behavior.
		/// </summary>
		public double? SmoothingStep {
            get { return GetDouble("smoothingStep"); }
            set { SetDouble("smoothingStep", value); }
		}

		/// <summary>
		///Sets or gets the modifier for how long the scroll ‘animation’ lasts when using the mouse wheel once. This is used only for the smooth scrolling behavior.
		/// </summary>
		public double? SmoothingDuration {
            get { return GetDouble("smoothingDuration"); }
            set { SetDouble("smoothingDuration", value); }
		}
		
		/// <summary>
		///Sets gets the modifier for how much the inertia scrolls on mobile devices.
		/// </summary>
		public double? InertiaStep {
            get { return GetDouble("inertiaStep"); }
            set { SetDouble("inertiaStep", value); }
		}

		/// <summary>
		///Sets gets the modifier for how long the inertia last on mobile devices.
		/// </summary>
		public double? InertiaDuration {
            get { return GetDouble("inertiaDuration"); }
            set { SetDouble("inertiaDuration", value); }
		}
	}
}