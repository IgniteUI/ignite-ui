#region using
using System;
using System.Web.Mvc;
using System.Text;
using System.Web.Routing;
using System.Collections;
using System.Collections.Generic;
#endregion

namespace Infragistics.Web.Mvc.Mobile
{
	/// <summary>
	/// Wrapper for <see cref="Infragistics.Web.Mvc.Mobile.SelectMenuItemPlaceholder"/> model.
	/// </summary>
	public class SelectMenuItemPlaceholderWrapper
	{
		#region Members
		#endregion // Members

		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public SelectMenuItemPlaceholder Placeholder { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		public SelectMenuItemPlaceholderWrapper()
		{
			this.Placeholder = new SelectMenuItemPlaceholder();
		}
		#endregion //Constructor

		#region Setters (Chaining)

		#region Text
		/// <summary>
		/// <see cref="SelectMenuItem.Text"/>
		/// </summary>
		/// <param name="text"></param>
		/// <returns></returns>
		public SelectMenuItemPlaceholderWrapper Text(string text)
		{
			this.Placeholder.Text = text;
			return this;
		}
		#endregion

		#endregion //Setters (Chaining)
	}
}