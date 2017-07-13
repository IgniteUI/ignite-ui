#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.ComponentModel;
#endregion // usings

namespace Infragistics.Web.Mvc.Mobile
{
	/// <summary>
	/// Model representing an item in a jQuery Mobile select menu
	/// </summary>
	public class SelectMenuItemPlaceholder : SelectMenuItem
	{
		#region Private Members
		#endregion

		#region Constructor
		/// <summary>
		/// Creates a new menu item that will act as a place holder for select at the start
		/// </summary>
		public SelectMenuItemPlaceholder() : base ()
		{
			// set the data-attribute that makes this a place holder
			this.SetString("placeholder", "true");
		}
		#endregion //Constructor

		#region Properties
		/// <summary>
		/// Hides the value, as it is not needed for a place holder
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
		/// Hides the value, as it is not needed for a place holder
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

	}
}