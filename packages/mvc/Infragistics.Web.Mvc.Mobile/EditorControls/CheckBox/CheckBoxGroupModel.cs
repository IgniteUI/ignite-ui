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
	/// Class describing options available for the Mobile CheckBoxGroup.
	/// </summary>
	public class CheckBoxGroupModel : MobileWidgetBase
	{
		#region private members
		private string _text;
		private string[] _checkedIDs;
		private bool? _mini;
		private string _theme;
		private List<CheckBoxModel> _items;
		#endregion
		
		#region Constructor
		/// <summary>
		/// Create CheckBoxGroupModel
		/// </summary>
		public CheckBoxGroupModel()
		{
		}
		#endregion // Constructor

		#region Public Properties

		/// <summary>
		/// Gets/sets the checkboxes that will be displayed as part of this group
		/// </summary>
		public List<CheckBoxModel> Items
		{
			get
			{
				if (_items == null)
					_items = new List<CheckBoxModel>();
				return _items;
			}
			set { _items = value; }
		}

		/// <summary>
		/// Gets/sets whether the checkboxes are rendered horizontally or not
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
		/// Gets/sets the text to display above the choices (if any)
		/// </summary>
		public string Text
		{
			get { return _text; }
			set { _text = value; }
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
		
		#endregion // Public Properties

		#region Overrides

		/// <summary>
		/// Returns the name of the id that will be used for this type of model
		/// </summary>
		public override string IdName { get { return "CheckBoxGroup"; } }
		#endregion

		#region CheckedIDs
		// Gets sets checked IDs of checkboxes whithin the collection of Items.
		internal string[] CheckedIDs
		{
			get { return this._checkedIDs; }
			set
			{
				this._checkedIDs = value;
				// remove possible Checked from items, item.Checked will be initialized within Render.
				List<CheckBoxModel> items = this.Items;
				if (items != null)
					foreach (CheckBoxModel item in items)
						if (item.Checked.HasValue)
							item.Checked = null;
			}
		}
		#endregion

	}
}