using System;

namespace Infragistics.Web.Mvc.Mobile
{
	/*
	/// <summary>
	/// An enumeration containing the jQuery mobile options defined for data-rel of a link
	/// </summary>
	public enum LinkRelOptions
	{
		/// <summary>
		/// The link will move back in the history
		/// </summary>
		Back = 0,
		/// <summary>
		/// The link will open the new page as a dialog (not tracked in the history)
		/// </summary>
		Dialog = 1,
		/// <summary>
		/// Used for linking to another domain
		/// </summary>
		External = 2,
		/// <summary>
		/// Used for showing that the link is pointing to a popup
		/// </summary>
		Popup
	}*/

	/// <summary>
	/// An enumeration defining the locations where a label can be placed
	/// </summary>
	public enum Alignment
	{
		/// <summary>
		/// Align the content at the top
		/// </summary>
		Top = 0,
		/// <summary>
		/// Align the content on the right side
		/// </summary>
		Right = 1,
		/// <summary>
		/// Align the content at the bottom
		/// </summary>
		Bottom = 2,
		/// <summary>
		/// Align the content on the left side
		/// </summary>
		Left = 3
	}

	/// <summary>
	/// An enumeration defining the display style attribute to have on an element
	/// </summary>
	public enum DisplayMode
	{
		/// <summary>
		/// Display with 'inline-block'
		/// </summary>
		Inline = 0,
		/// <summary>
		/// Display with 'block'
		/// </summary>
		Block = 1,
		/// <summary>
		/// Display with 'none'
		/// </summary>
		None = 2
	}

	/// <summary>
	/// An enumeration defining the different modes a link can be rendered in
	/// </summary>
	public enum LinkRenderMode
	{
		/// <summary>
		/// link is enhanced by jquery mobile with extra styles
		/// </summary>
		Link = 0,
		/// <summary>
		/// The link is rendered as a button widget
		/// </summary>
		Button = 1,
		/// <summary>
		/// The link shows up as its native html element
		/// </summary>
		Native = 2
	}
}