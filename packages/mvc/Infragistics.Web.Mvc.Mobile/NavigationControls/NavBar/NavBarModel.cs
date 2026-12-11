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
	/// Class describing options available for the Mobile NavBar.
	/// </summary>
	public class NavBarModel : MobileWidgetBase
	{
		#region private members
		private List<NavBarItem> _items;
		private string _theme;
		#endregion
		#region Constructor
		/// <summary>
		/// Create NavBarModel
		/// </summary>
		public NavBarModel()
		{
		}
		#endregion // Constructor

		#region Public Properties

		/// <summary>
		/// Gets/sets the items that will be displayed in this nav bar 
		/// </summary>
		public List<NavBarItem> Items
		{
			get
			{
				if (_items == null)
					_items = new List<NavBarItem>();
				return _items;
			}
			set { _items = value; }
		}

		/// <summary>
		/// Gets/sets the position of the icons in the nav bar
		/// </summary>
		/// <remarks>
		/// <p class="body">If it is not set then the value of ID is used.</p>
		/// </remarks>
		public string IconPosition
		{
			get { return GetString("iconpos"); }
			set
			{
				if (value == null)
					this.Store.Remove("iconpos");
				else
					SetString("iconpos", value);
			}
		}

		/// <summary>
		/// Returns false and is hidden
		/// </summary>
		[EditorBrowsable(EditorBrowsableState.Never)]
		[Browsable(false)]
		public override bool? Mini
		{
			get
			{
				return false;
			}
			set
			{
				throw new NotSupportedException(string.Format(SR.GetString("LE_CannotSetPropertyMessage", "Mini", this.GetType().Name)));
			}
		}

		/// <summary>
		/// Returns false and is hidden
		/// </summary>
		[EditorBrowsable(EditorBrowsableState.Never)]
		[Browsable(false)]
		public override bool UseNative
		{
			get
			{
				return false;
			}
			set
			{
				throw new NotSupportedException(string.Format(SR.GetString("LE_CannotSetPropertyMessage", "UseNative", this.GetType().Name)));
			}
		}

		/// <summary>
		/// Gets/sets the swatch to use as the theme for all items, if the theme is not set on an individual item
		/// </summary>
		public override string Theme
		{
			get { return _theme; }
			set { _theme = value; }
		}
		
		#endregion // Public Properties


		private string _selector;
		/// <summary>
		/// Returns the selector to find igNavBar widgets via JavaScript
		/// </summary>
		public override string Selector
		{
			get
			{
				if (string.IsNullOrEmpty(_selector))
					_selector = ":jqmData(role='navbar')";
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
		public override string IdName { get { return "NavBar"; } }

	}
}