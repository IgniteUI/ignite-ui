#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.ComponentModel;
using System.Web.Mvc;
#endregion // usings

namespace Infragistics.Web.Mvc.Mobile
{
	/// <summary>
	/// Model representing an item in a jQuery Mobile select menu
	/// </summary>
	public class SelectMenuGroupOption : SelectMenuItem
	{
		#region Private Members
		#endregion

		#region Constructor
		/// <summary>
		/// Creates a menu item that will act as a grouping item for the menu items 
		/// in the list until the next SelectMenuGroupOption
		/// </summary>
		public SelectMenuGroupOption()
			: base()
		{
		}
		#endregion //Constructor

		#region Properties

		/// <summary>
		/// Hides the value, as it is not needed for a group option
		/// </summary>
		[EditorBrowsable(EditorBrowsableState.Never)]
		[Browsable(false)]
		public override string Value
		{
			get
			{
				return null;
			}
		}

		/// <summary>
		/// Hides the value, as it is not needed for a group option
		/// </summary>
		[EditorBrowsable(EditorBrowsableState.Never)]
		[Browsable(false)]
		public override bool? Selected
		{
			get
			{
				return null;
			}
		}

		#endregion // Properties

		#region internal properties
		internal override string TagName
		{
			get
			{
				return "optgroup";
			}
		}

		/// <summary>
		/// Renders the first half of the optgroup tag
		/// </summary>
		/// <param name="closeGroup">If true, renders the closing optgroup tag for the previous group</param>
		/// <returns></returns>
		internal override string Render(bool closeGroup)
		{
			string result = "";
			if (closeGroup)
				result += "</" + this.TagName + ">";
			TagBuilder element = new TagBuilder(this.TagName);
			element.MergeAttributes(this.ToHtmlAttributes());
			element.MergeAttribute("label", this.Text);
			return element.ToString(TagRenderMode.StartTag);
		}
		#endregion

	}
}