#region using
using System;
using System.Web.Mvc;
using System.Text;
using System.Web.Routing;
using System.Collections;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.ComponentModel;
#endregion

namespace Infragistics.Web.Mvc.Mobile
{
	/// <summary>
	/// Class describing options available for customizing a fixed toolbar (header/footer).  If fixed is false, 
	/// no properties on this have any effect
	/// </summary>
	public class FixedToolBarOptionsModel : MobileModelBase
	{
		#region Members
		private PageCaptionModel _owner;
		#endregion

		#region Constructor
		/// <summary>
		/// Create FixedToolBarOptionsModel
		/// </summary>
		public FixedToolBarOptionsModel()
			: base()
		{
		}
		/// <summary>
		/// Create FixedToolBarOptionsModel with given owner
		/// </summary>
		/// <param name="owner">The owner page caption</param>
		public FixedToolBarOptionsModel(PageCaptionModel owner)
			: base()
		{
			_owner = owner;
		}
		#endregion // Constructor

		#region Public Properties

		/// <summary>
		/// The page caption (header or footer) that this object is setting options on
		/// </summary>
		public PageCaptionModel Owner
		{
			get
			{
				return _owner;
			}
		}

		/// <summary>
		/// Hides this property
		/// </summary>
		[Browsable(false)]
		[EditorBrowsable(EditorBrowsableState.Never)]
		public new string ID
		{
			get { return string.Empty; }
		}

		/// <summary>
		/// This determines whether the toolbar is visible or not when its parent page is shown
		/// </summary>
		public bool? VisibleOnPageShow
		{
			get { return GetBool("visibleOnPageShow"); }
			set { SetBool("visibleOnPageShow", value); }
		}
		
		/// <summary>
		/// This determines whether user-scaling should be disabled on pages that contain fixed toolbars
		/// </summary>
		public bool? DisablePageZoom
		{
			get { return GetBool("disablePageZoom"); }
			set { SetBool("disablePageZoom", value); }
		}

		/// <summary>
		/// Enable or disable the user's ability to toggle toolbar visibility with a tap on the screen (or a click, for mouse users)
		/// </summary>
		public bool? TapToggle
		{
			get { return GetBool("tapToggle"); }
			set { SetBool("tapToggle", value); }
		}

		/// <summary>
		/// Show/hide-transition when a tap/click occurs
		/// </summary>
		public string Transition
		{
			get { return GetString("transition"); }
			set { SetString("transition", value); }
		}

		/// <summary>
		/// A list of jQuery selectors that, when tapped, will not cause the toolbars to be toggled.
		/// The default is "a, .ui-header-fixed, .ui-footer-fixed" if this is null
		/// </summary>
		public string TapToggleBlacklist
		{
			get { return GetString("tapToggleBlacklist"); }
			set { SetString("tapToggleBlacklist", value); }
		}

		/// <summary>
		/// A list of jQuery selectors that should cause the toolbars to hide while focused, except if they are in a fixed toolbar
		/// The default is "input, select, textarea" if this is null
		/// </summary>
		public string HideDuringFocus
		{
			get { return GetString("hideDuringFocus"); }
			set { SetString("hideDuringFocus", value); }
		}

		/// <summary>
		/// Whether the padding on the page element is updated so that tall toolbars use the correct ammount of space.
		/// See more at http://jquerymobile.com/demos/1.1.0/docs/toolbars/bars-fixed-options.html
		/// </summary>
		public bool? UpdatePagePadding
		{
			get { return GetBool("updatePagePadding"); }
			set { SetBool("updatePagePadding", value); }
		}

		/// <summary>
		/// Gets/sets whether the toolbar is rendered in full screen mode, so it sits on top of the content
		/// </summary>
		public bool? FullScreen
		{
			get { return GetBool("fullscreen"); }
			set { SetBool("fullscreen", value); }
		}

		/// <summary>
		/// Gets/sets whether the header is fixed
		/// </summary>
		public bool Fixed
		{
			get { return GetString("position") == "fixed"; }
			set { SetString("position", value ? "fixed" : null); }
		}

		#endregion // Public Properties

		#region Overrides
		private string _selector;
		/// <summary>
		/// Returns the selector to find fixed toolbars widgets via JavaScript
		/// </summary>
		public override string Selector
		{
			get
			{
				if (string.IsNullOrEmpty(_selector))
					_selector = ":jqmData(position='fixed')";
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
		[Browsable(false)]
		[EditorBrowsable(EditorBrowsableState.Never)]
		public override string IdName { get { return "FixedToolBar"; } }
		#endregion
	}
}