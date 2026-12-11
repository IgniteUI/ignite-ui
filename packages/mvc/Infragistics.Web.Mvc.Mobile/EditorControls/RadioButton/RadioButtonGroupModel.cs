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
	/// Class describing options available for the Mobile RadioButtonGroup.
	/// </summary>
	public class RadioButtonGroupModel : MobileWidgetBase
	{
		#region private members
		private string _text;
		private int? _selectedIndex;
		private string _selectedID;
		private bool? _mini;
		private string _theme;
		private List<RadioButtonModel> _items;
		private bool _useNative;
		#endregion
		
		#region Constructor
		/// <summary>
		/// Create RadioButtonGroupModel
		/// </summary>
		public RadioButtonGroupModel()
		{
		}
		#endregion // Constructor

		#region Public Properties

		/// <summary>
		/// Gets/sets the radio buttons that will be displayed as part of this group
		/// </summary>
		public List<RadioButtonModel> Items
		{
			get
			{
				if (_items == null)
					_items = new List<RadioButtonModel>();
				return _items;
			}
			set { _items = value; }
		}

		/// <summary>
		/// Gets/sets whether radio buttons are rendered horizontally or not
		/// </summary>
		public bool Horizontal
		{
			get { return GetString("type") == "horizontal"; }
			set
			{
				if (value)
					SetString("type", "horizontal");
				else
					this.Store.Remove("type");
			}
		}

		/// <summary>
		/// Gets/sets the swatch to use as the main theme for this widget
		/// </summary>
		public override string Theme
		{
			get { return _theme; }
			set { _theme = value; }
		}

		/// <summary>
		/// Gets/sets whether to render with mini styles
		/// </summary>
		public override bool? Mini
		{
			get { return _mini; }
			set { _mini = value; }
		}

		/// <summary>
		/// Gets/sets which item is selected to begin
		/// </summary>
		/// <remarks>
		/// Note: that method will reset Selected property in all current radiobuttons defined by Items.
		/// </remarks>
		public int? SelectedIndex
		{
			get { return _selectedIndex; }
			set
			{
				_selectedIndex = value;
				this._selectedID = null;
				// remove possible Checked from items, item.Checked will be initialized within Render.
				List<RadioButtonModel> items = this.Items;
				if (items != null)
					foreach (RadioButtonModel item in items)
						if (item.Selected.HasValue)
							item.Selected = null;
			}
		}

		/// <summary>
		/// Gets/sets the text to display above the choices (if any)
		/// </summary>
		public string Text
		{
			get { return _text; }
			set { _text = value; }
		}

		/// <summary>
		/// Gets/sets whether to render all of the radio buttons as native html elements or enhanced widgets
		/// </summary>
		public override bool UseNative
		{
			get
			{
				return _useNative;
			}
			set
			{
				_useNative = value;
			}
		}
		
		#endregion // Public Properties

		#region Overrides

		/// <summary>
		/// Returns the name of the id that will be used for this type of model
		/// </summary>
		public override string IdName { get { return "RadioButtonGroup"; } }
		#endregion

		#region SelectedID
		// Gets sets ID of selected item.
		internal string SelectedID
		{
			get { return this._selectedID; }
			set
			{
				this._selectedID = value;
				this._selectedIndex = null;
				// remove possible Checked from items, item.Checked will be initialized within Render.
				List<RadioButtonModel> items = this.Items;
				if (items != null)
					foreach (RadioButtonModel item in items)
						if (item.Selected.HasValue)
							item.Selected = null;
			}
		}
		#endregion

	}
}