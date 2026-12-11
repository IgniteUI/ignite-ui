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
	/// Class describing options available for the Mobile SelectMenu.
	/// </summary>
	public class SelectMenuModel : FormWidgetBase
	{
		#region private members
		private bool _multiple;
		private List<SelectMenuItem> _items;
		private Alignment _labelAlignment;
		#endregion
		
		#region Constructor
		/// <summary>
		/// Create SelectMenuModel
		/// </summary>
		public SelectMenuModel()
		{
			this.CloseText = SR.GetString("SelectMenu_CloseText");
		}
		#endregion // Constructor

		#region Public Properties

		/// <summary>
		/// Gets/sets the items that will be displayed in this select menu
		/// </summary>
		public List<SelectMenuItem> Items
		{
			get
			{
				if (_items == null)
					_items = new List<SelectMenuItem>();
				return _items;
			}
			set { _items = value; }
		}

		/// <summary>
		/// Gets/sets the icon to use for the select menu
		/// </summary>
		public string Icon
		{
			get { return GetString("icon"); }
			set { SetString("icon", value); }
		}

		/// <summary>
		/// Gets/sets the position of the icon (if there is one)
		/// </summary>
		public string IconPosition
		{
			get { return GetString("iconpos"); }
			set { SetString("iconpos", value); }
		}


		/// <summary>
		/// Gets/sets whether this select menu will be rendered inline
		/// </summary>
		public bool? Inline
		{
			get { return GetBool("inline"); }
			set { SetBool("inline", value); }
		}

		/// <summary>
		/// Gets/sets whether this select menu will have corners
		/// </summary>
		public bool? Corners
		{
			get { return GetBool("corners"); }
			set { SetBool("corners", value); }
		}

		/// <summary>
		/// Gets/sets whether this select menu will have shadows
		/// </summary>
		public bool? Shadow
		{
			get { return GetBool("shadow"); }
			set { SetBool("shadow", value); }
		}

		/// <summary>
		/// Gets/sets whether this select menu will have icon shadows
		/// </summary>
		public bool? IconShadow
		{
			get { return GetBool("iconShadow"); }
			set { SetBool("iconShadow", value); }
		}

		/// <summary>
		/// Gets/sets the swatch to use as the overlay theme for this select menu
		/// </summary>
		public string OverlayTheme
		{
			get { return GetString("overlayTheme"); }
			set { SetString("overlayTheme", value); }
		}

		/// <summary>
		/// Gets/sets whether to hide place holder menu items when custom menu is used
		/// </summary>
		public bool? HidePlaceholderMenuItems
		{
			get { return GetBool("hidePlaceholderMenuItems"); }
			set { SetBool("hidePlaceholderMenuItems", value); }
		}

		/// <summary>
		/// Gets/sets the text of the close button
		/// </summary>
		public string CloseText
		{
			get { return GetString("closeText"); }
			set { SetString("closeText", value); }
		}

		/// <summary>
		/// Gets/sets whether this select menu will use the native menu or a custom one
		/// </summary>
		public bool? NativeMenu
		{
			get { return GetBool("nativeMenu"); }
			set { SetBool("nativeMenu", value); }
		}

		/// <summary>
		/// Gets/sets whether to prevent focus zooming
		/// </summary>
		public bool? PreventFocusZoom
		{
			get { return GetBool("preventFocusZoom"); }
			set { SetBool("preventFocusZoom", value); }
		}

		/// <summary>
		/// Gets/sets whether the select allows multiple selections.  
		/// NOTE:  If this is true, and the native menu is used, it will not reliably work in all browsers.
		/// </summary>
		public bool Multiple
		{
			get { return _multiple; }
			set { _multiple = value; }
		}

		/// <summary>
		/// Gets/sets whether to disable the select menu from user interaction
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

		#region SelectedValues
		internal string[] SelectedValues
		{
			get;
			set;
		}
		#endregion

		#region Overrides
		private string _selector;
		/// <summary>
		/// Returns the selector to find selectMenu widgets via JavaScript
		/// </summary>
		public override string Selector
		{
			get
			{
				if (string.IsNullOrEmpty(_selector))
					_selector = ":select:not(:jqmData(role='slider'))";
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
		public override string IdName { get { return "SelectMenu"; } }
		#endregion

	}
}