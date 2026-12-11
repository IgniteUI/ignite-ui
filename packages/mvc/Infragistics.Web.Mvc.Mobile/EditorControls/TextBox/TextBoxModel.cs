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
	/// Class describing options available for the Mobile TextBox.
	/// </summary>
	public class TextBoxModel : FormWidgetBase
	{
		#region private members
		private TextEditorTextMode _mode;
		private string _text;
		private bool _disabled;
		#endregion
		
		#region Constructor
		/// <summary>
		/// Create TextBoxModel
		/// </summary>
		public TextBoxModel()
		{
			this.ClearSearchButtonText = SR.GetString("ClearSearchButtonTextDefault");
		}
		#endregion // Constructor

		#region Public Properties

		/// <summary>
		/// Gets/sets the mode of the text box
		/// </summary>
		public TextEditorTextMode Mode
		{
			get { return _mode; }
			set { _mode = value; }
		}

		/// <summary>
		/// Sets the starting text to appear in the text box
		/// </summary>
		public string Text
		{
			get { return _text; }
			set { _text = value; }
		}

		/// <summary>
		/// When this text box functions as a search box, this sets the text/tooltip of the close button.  
		/// Works in Jquery Mobile 1.1 and up.
		/// </summary>
		public string ClearSearchButtonText
		{
			get { return GetString("clearSearchButtonText"); }
			set { SetString("clearSearchButtonText", value); }
		}

		/// <summary>
		/// Gets/sets whether to disable the textbox.  When it is disabled, it is read-only and looks greyed out.
		/// </summary>
		public bool Disabled
		{
			get { return _disabled; }
			set { _disabled = value; }
		}
		
		#endregion // Public Properties

		#region Overrides
		private string _selector;
		/// <summary>
		/// Returns the selector to find TextBox widgets via JavaScript
		/// </summary>
		public override string Selector
		{
			get
			{
				if (string.IsNullOrEmpty(_selector))
					_selector = "input[type='text'], input[type='search'], :jqmData(type='search'), input[type='number'], :jqmData(type='number'), input[type='password'], input[type='email'], input[type='url'], input[type='tel'], textarea, input[type='time'], input[type='date'], input[type='month'], input[type='week'], input[type='datetime'], input[type='datetime-local'], input[type='color'], input:not([type])";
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
		public override string IdName { get { return "TextBox"; } }
		#endregion

	}
}