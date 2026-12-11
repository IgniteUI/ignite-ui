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
	/// Class describing options available for the Mobile Button.
	/// </summary>
	public class ButtonModel : MobileWidgetBase
	{
		#region private members
		private bool _isSubmitButton;
		private string _text;
		#endregion
		
		#region Constructor
		/// <summary>
		/// Create ButtonModel
		/// </summary>
		public ButtonModel()
		{
		}
		#endregion // Constructor

		#region Public Properties

		/// <summary>
		/// Gets/sets the icon to use for the button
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
		/// Gets/sets whether this button will be rendered inline
		/// </summary>
		public bool? Inline
		{
			get { return GetBool("inline"); }
			set { SetBool("inline", value); }
		}

		/// <summary>
		/// Gets/sets whether this button will have corners
		/// </summary>
		public bool? Corners
		{
			get { return GetBool("corners"); }
			set { SetBool("corners", value); }
		}

		/// <summary>
		/// Gets/sets whether this button will have shadows
		/// </summary>
		public bool? Shadow
		{
			get { return GetBool("shadow"); }
			set { SetBool("shadow", value); }
		}

		/// <summary>
		/// Gets/sets whether this button will have icon shadows
		/// </summary>
		public bool? IconShadow
		{
			get { return GetBool("iconshadow"); }
			set { SetBool("iconshadow", value); }
		}

		/// <summary>
		/// Gets/sets whether this button should be render as an input with type="submit"
		/// </summary>
		public virtual bool IsSubmitButton
		{
			get { return _isSubmitButton; }
			set { _isSubmitButton = value; }
		}

		/// <summary>
		/// Gets/sets the text that will show up in this button
		/// </summary>
		public virtual string Text
		{
			get { return _text; }
			set { _text = value; }
		}
		
		#endregion // Public Properties

		#region Overrides
		private string _selector;
		/// <summary>
		/// Returns the selector to find Button widgets via JavaScript
		/// </summary>
		public override string Selector
		{
			get
			{
				if (string.IsNullOrEmpty(_selector))
					_selector = ":jqmData(role='button')";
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
		public override string IdName { get { return "Button"; } }
		#endregion
	}
}