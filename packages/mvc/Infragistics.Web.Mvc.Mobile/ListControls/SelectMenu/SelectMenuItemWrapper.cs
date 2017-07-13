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
	/// Wrapper for <see cref="Infragistics.Web.Mvc.Mobile.SelectMenuItem"/> model.
	/// </summary>
	public class SelectMenuItemWrapper
	{
		#region Members
		#endregion // Members

		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public SelectMenuItem MenuItem { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		public SelectMenuItemWrapper()
		{
			this.MenuItem = new SelectMenuItem();
		}
		#endregion //Constructor

		#region Setters (Chaining)

		#region Text
		/// <summary>
		/// <see cref="SelectMenuItem.Text"/>
		/// </summary>
		/// <param name="text"></param>
		/// <returns></returns>
		public SelectMenuItemWrapper Text(string text)
		{
			this.MenuItem.Text = text;
			return this;
		}
		#endregion

		#region Value
		/// <summary>
		/// <see cref="SelectMenuItem.Value"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public SelectMenuItemWrapper Value(string value)
		{
			this.MenuItem.Value = value;
			return this;
		}
		#endregion

		#region Selected
		/// <summary>
		/// <see cref="SelectMenuItem.Selected"/>
		/// </summary>
		/// <param name="selected"></param>
		/// <returns></returns>
		public SelectMenuItemWrapper Selected(bool? selected)
		{
			this.MenuItem.Selected = selected;
			return this;
		}
		#endregion

		#endregion //Setters (Chaining)
	}
}