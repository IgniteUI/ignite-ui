#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.ComponentModel;
#endregion // usings

namespace Infragistics.Web.Mvc.Mobile
{
	/// <summary>
	/// Model representing an item in a jQuery Mobile select menu
	/// </summary>
	public class SelectMenuItem : MobileModelBase
	{
		#region Private Members
		private string _text;
		private string _value;
		#endregion

		#region Constructor
		/// <summary>
		/// Creates a new select menu item
		/// </summary>
		public SelectMenuItem()
		{
			_text = "";
		}
		#endregion //Constructor

		#region Properties

		/// <summary>
		/// The text dislayed in the option
		/// </summary>
		public string Text
		{
			get { return _text; }
			set { _text = value; }
		}

		/// <summary>
		/// The value attribute set on the element.  If not set, it is the same as the text
		/// </summary>
		public virtual string Value
		{
			get
			{
				if (!string.IsNullOrEmpty(_value))
					return _value;
				return this.Text;
			}
			set { _value = value; }
		}

		/// <summary>
		/// The selected attribute of the element
		/// </summary>
		public virtual bool? Selected
		{
			get;
			set;
		}

		#endregion // Properties

		#region internal properties
		internal virtual string TagName
		{
			get
			{
				return "option";
			}
		}

		/// <summary>
		/// Renders the select menu item
		/// </summary>
		/// <param name="closeGroup">Has no effect on regular items</param>
		/// <returns></returns>
		internal virtual string Render(bool closeGroup)
		{
			TagBuilder element = new TagBuilder(this.TagName);
			element.MergeAttributes(this.ToHtmlAttributes());
			element.MergeAttribute("value", this.Value);
			if (this.Selected.HasValue && this.Selected.Value)
				element.MergeAttribute("selected", "selected");
			if (!string.IsNullOrEmpty(this.Text))
				element.InnerHtml = this.Text;
			return element.ToString(TagRenderMode.Normal);
		}
		#endregion

		#region Overrides
		/// <summary>
		/// Returns the name of the id that will be used for this type of model
		/// </summary>
		public override string IdName { get { return "SelectMenuItem"; } }

		/// <summary>
		/// Sets the ID of the element that will be rendered for this model
		/// </summary>
		[Browsable(false)]
		[EditorBrowsable(EditorBrowsableState.Never)]
		public new string ID { get; set; }

		/// <summary>
		/// Returns the selector used to identify this widget on the client
		/// </summary>
		[Browsable(false)]
		[EditorBrowsable(EditorBrowsableState.Never)]
		public override string Selector
		{
			get { return base.Selector; }
			set { base.Selector = value; }
		}
		#endregion

	}
}