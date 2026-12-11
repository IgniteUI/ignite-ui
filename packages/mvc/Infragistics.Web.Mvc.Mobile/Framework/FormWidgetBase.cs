using System;

namespace Infragistics.Web.Mvc.Mobile
{
	/// <summary>
	/// A base class for mobile widgets that contains common properties
	/// </summary>
	public abstract class FormWidgetBase : MobileWidgetBase
	{
		#region Private members
		private bool _hideLabel;
		private string _label;
		#endregion

		/// <summary>
		/// Gets/sets the text that is displayed before the form element, if any
		/// </summary>
		public string Label
		{
			get { return _label; }
			set { _label = value; }
		}

		/// <summary>
		/// Gets/sets whether to render the label with a css class to hide it from view
		/// </summary>
		public virtual bool HideLabel
		{
			get { return _hideLabel; }
			set { _hideLabel = value; }
		}
	}
}
