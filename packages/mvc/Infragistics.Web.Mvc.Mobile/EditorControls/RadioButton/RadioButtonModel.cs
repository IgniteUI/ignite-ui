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
	/// Class describing options available for the Mobile RadioButton.
	/// </summary>
	public class RadioButtonModel : MobileWidgetBase
	{
		#region private members
		#endregion
		
		#region Constructor
		/// <summary>
		/// Create RadioButtonModel
		/// </summary>
		public RadioButtonModel()
		{
		}
		#endregion // Constructor

		#region Public Properties

		/// <summary>
		/// Gets/sets the text that should appear in a label next to the radio button
		/// </summary>
		public string Text
		{
			get;
			set;
		}

		/// <summary>
		/// Gets/sets the name of the radio button group this button belongs to
		/// </summary>
		internal string GroupName
		{
			get;
			set;
		}

		/// <summary>
		/// Gets/sets whether this radio button renders as selected
		/// In order to support client persistence from RadioButtonGroup, default value of property should be undefined
		/// </summary>
		public bool? Selected
		{
			// in order to support client persistence from RadioButtonGroup, default value of property should be undefined
			get;
			set;
		}
		
		#endregion // Public Properties

		#region Overrides

		/// <summary>
		/// Returns the name of the id that will be used for this type of model
		/// </summary>
		public override string IdName { get { return "RadioButton"; } }

		/// <summary>
		/// Hides the UseNative property, but allows setting it
		/// </summary>
		[Browsable(false)]
		[EditorBrowsable(EditorBrowsableState.Never)]
		public override bool UseNative
		{
			get { return base.UseNative; }
			set { base.UseNative = value; }
		}

		private string _selector;
		/// <summary>
		/// Returns the selector to find radio button widget via JavaScript
		/// </summary>
		[Browsable(false)]
		[EditorBrowsable(EditorBrowsableState.Never)]
		public override string Selector
		{
			get
			{
				if (string.IsNullOrEmpty(_selector))
					_selector = "input[type='radio']";
				return _selector;
			}
			set
			{
				_selector = value;
			}
		}
		#endregion

		#region Value
		// Value of radiobutton within group
		internal string Value { get; set; }
		#endregion
	}
}
