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
	/// Class describing options available for the Mobile Popup.
	/// </summary>
	public class PopupModel : ContentModel
	{
		#region private members
		#endregion
		
		#region Constructor
		/// <summary>
		/// Create PopupModel
		/// </summary>
		public PopupModel()
			: base()
		{
		}
		/// <summary>
		/// Create PopupModel
		/// </summary>
		/// <param name="context">The view context</param>
		public PopupModel(ViewContext context)
			: base(context)
		{
		}
		#endregion // Constructor

		#region Public Properties

		/// <summary>
		/// Gets/sets whether this popup will have corners
		/// </summary>
		public bool? Corners
		{
			get { return GetBool("corners"); }
			set { SetBool("corners", value); }
		}

		/// <summary>
		/// Gets/sets the swatch to use as the overlay them for this popup
		/// </summary>
		public string OverlayTheme
		{
			get { return GetString("overlayTheme"); }
			set { SetString("overlayTheme", value); }
		}

		/// <summary>
		/// Gets/sets whether this popup will have shadows
		/// </summary>
		public bool? Shadow
		{
			get { return GetBool("shadow"); }
			set { SetBool("shadow", value); }
		}

		/// <summary>
		/// Gets/sets the transition to use when the popup is shown from code
		/// </summary>
		public string Transition
		{
			get { return GetString("transition"); }
			set { SetString("transition", value); }
		}

		/// <summary>
		/// Gets/sets the position where the popup should appear.  Can accept any jquery selector, which will
		/// then center it over the specified element.  Also accepts "origin", which centers the popup over the 
		/// link that opens it, and "window", which centers the popup in the window.
		/// </summary>
		public string PositionTo
		{
			get { return GetString("positionTo"); }
			set { SetString("positionTo", value); }
		}

		/// <summary>
		/// Sets the minimum distance from the edge of the window for the corresponding edge of the popup.
		/// Can be a string with one number (used for all values), two numbers (first used for top/bottom 
		/// and second used for right/left), or four numbers (used for top, right, bottom, left).  Should be
		/// a comman separated string
		/// </summary>
		public string Tolerance
		{
			get { return GetString("tolerance"); }
			set { SetString("tolerance", value); }
		}
		/// <summary>
		/// Sets the tolerance to the four values given
		/// </summary>
		/// <param name="top">The top tolerance</param>
		/// <param name="right">The right tolerance</param>
		/// <param name="bottom">The bottom tolerance</param>
		/// <param name="left">The left tolerance</param>
		public void SetTolerance(int top, int right, int bottom, int left)
		{
			Tolerance = top + "," + right + "," + bottom + "," + left;
		}

		/// <summary>
		/// Sets whether to alter the url when a popup is open to support the back button.
		/// </summary>
		public bool? History
		{
			get { return GetBool("history"); }
			set { SetBool("history", value); }
		}

		#endregion // Public Properties

		#region Overrides
		private string _selector;
		/// <summary>
		/// Returns the selector to find Popup widgets via JavaScript
		/// </summary>
		public override string Selector
		{
			get
			{
				if (string.IsNullOrEmpty(_selector))
					_selector = ":jqmData(role='popup')";
				return _selector;
			}
			set
			{
				_selector = value;
			}
		}

		/// <summary>
		/// Returns the name of the id that will be used for this type of model
		/// </summary>
		public override string IdName { get { return "Popup"; } }
		#endregion
	}
}