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
	/// Class describing options available for the Mobile ToggleSwitch.
	/// </summary>
	public class ToggleSwitchModel : BaseSliderModel
	{
		#region private members
		private string _onText;
		private string _offText;
		private string _width;
		#endregion
		
		#region Constructor
		/// <summary>
		/// Create ToggleSwitchModel
		/// </summary>
		public ToggleSwitchModel()
		{
			_onText = SR.GetString("ToggleSwitch_DefaultOnText");
			_offText = SR.GetString("ToggleSwitch_DefaultOffText");
		}
		#endregion // Constructor

		#region Public Properties

		/// <summary>
		/// Gets/sets the text that is used for the on state
		/// </summary>
		public string OnText
		{
			get { return _onText; }
			set { _onText = value; }
		}

		/// <summary>
		/// Gets/sets the text that is used for the off state
		/// </summary>
		public string OffText
		{
			get { return _offText; }
			set { _offText = value; }
		}

		/// <summary>
		/// Gets/sets whether the ToggleSwitch is switched on
		/// </summary>
		public bool? SwitchedState
		{
			get;
			set;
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
		/// Sets the width of the toggle switch's slider div
		/// </summary>
		public string Width
		{
			get { return _width; }
			set { _width = value; }
		}
		
		#endregion // Public Properties

		#region Overrides
		private string _selector;
		/// <summary>
		/// Returns the selector to find ToggleSwitch widgets via JavaScript
		/// </summary>
		public override string Selector
		{
			get
			{
				if (string.IsNullOrEmpty(_selector))
					_selector = ":jqmData(role='slider')";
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
		public override string IdName { get { return "ToggleSwitch"; } }
		#endregion
		
	}
}