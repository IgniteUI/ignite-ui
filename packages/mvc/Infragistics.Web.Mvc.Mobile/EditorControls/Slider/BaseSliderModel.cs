#region using
using System;
using System.Web.Mvc;
using System.Text;
using System.Web.Routing;
using System.Collections;
using System.Collections.Generic;
using System.Collections.Specialized;
#endregion

namespace Infragistics.Web.Mvc.Mobile
{
	/// <summary>
	/// Class describing options in common for all widgets that use the mobile slider widget
	/// </summary>
	public abstract class BaseSliderModel : FormWidgetBase
	{
		#region private members
		private Alignment _labelAlignment;

		#endregion
		
		#region Constructor
		/// <summary>
		/// Create BaseSliderModel
		/// </summary>
		public BaseSliderModel()
		{
		}
		#endregion // Constructor

		#region Public Properties

		/// <summary>
		/// Gets/sets the swatch to use as the track theme for the slider.  
		/// The TrackTheme is applied to the track on which the handle moves.
		/// </summary>
		public string TrackTheme
		{
			get { return GetString("trackTheme"); }
			set { SetString("trackTheme", value); }
		}

		/// <summary>
		/// Gets/sets whether to disable the slider from user interaction
		/// </summary>
		public bool? Disabled
		{
			get { return GetBool("disabled"); }
			set { SetBool("disabled", value); }
		}

		/// <summary>
		/// Gets/sets the alignment of the label, if it is shown
		/// </summary>
		public Alignment LabelAlignment
		{
			get { return _labelAlignment; }
			set { _labelAlignment = value; }
		}
		
		#endregion // Public Properties

	}
}