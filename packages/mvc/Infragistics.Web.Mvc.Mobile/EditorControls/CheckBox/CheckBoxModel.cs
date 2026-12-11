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
	/// Class describing options available for the Mobile CheckBox.
	/// </summary>
	public class CheckBoxModel : MobileWidgetBase
	{
		#region private members
		#endregion
		
		#region Constructor
		/// <summary>
		/// Create CheckBoxModel
		/// </summary>
		public CheckBoxModel()
		{
		}
		#endregion // Constructor

		#region Public Properties

		/// <summary>
		/// Gets/sets the text that should appear in a label next to the checkbox
		/// </summary>
		public string Text
		{
			get;
			set;
		}

		/// <summary>
		/// Gets/sets the default checked state of the checkbox.
		/// In order to support client persistence from CheckBoxGroup, default value of property should be undefined
		/// </summary>
		public bool? Checked
		{
			// in order to support client persistence from CheckBoxGroup, default value of property should be undefined
			get;
			set;
		}

		#endregion // Public Properties

		#region Overrides
		/// <summary>
		/// Returns the name of the id that will be used for this type of model
		/// </summary>
		public override string IdName { get { return "CheckBox"; } }

		private string _selector;
		/// <summary>
		/// Returns the selector to find checkbox widget via JavaScript
		/// </summary>
		[Browsable(false)]
		[EditorBrowsable(EditorBrowsableState.Never)]
		public override string Selector
		{
			get
			{
				if (string.IsNullOrEmpty(_selector))
					_selector = "input[type='checkbox']";
				return _selector;
			}
			set
			{
				_selector = value;
			}
		}
		#endregion

		#region Index
		// Value of checkbox (set by group)
		internal string Value { get; set; }
		#endregion
	}
}
