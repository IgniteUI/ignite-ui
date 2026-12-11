using System;

namespace Infragistics.Web.Mvc.Mobile
{
	#region DefaultIcons
	/// <summary>
	/// A static class containing the icons already defined in jQuery Mobile styles
	/// </summary>
	public static class DefaultIcons
	{
		#region Arrows
		/// <summary>
		/// An icon with an arrow pointing left
		/// </summary>
		public static string LeftArrow = "arrow-l";
		/// <summary>
		/// An icon with an arrow pointing right
		/// </summary>
		public static string RightArrow = "arrow-r";
		/// <summary>
		/// An icon with an arrow pointing down
		/// </summary>
		public static string DownArrow = "arrow-d";
		/// <summary>
		/// An icon with an arrow pointing up
		/// </summary>
		public static string UpArrow = "arrow-u";
		#endregion

		/// <summary>
		/// An icon with an 'X' or some other delete representation
		/// </summary>
		public static string Delete = "delete";

		/// <summary>
		/// An icon with a plus symbol
		/// </summary>
		public static string Plus = "plus";
		/// <summary>
		/// An icon with a minus sign
		/// </summary>
		public static string Minus = "minus";

		/// <summary>
		/// An icon with a minus sign
		/// </summary>
		public static string Check = "check";

		/// <summary>
		/// An icon with a gear
		/// </summary>
		public static string Gear = "gear";

		/// <summary>
		/// An icon with a refresh symbol, a circular arrow going clockwise
		/// </summary>
		public static string Refresh = "refresh";
		/// <summary>
		/// An icon with an arrow curving around to face backwards (left by default)
		/// </summary>
		public static string Back = "back";
		/// <summary>
		/// An icon with an arrow curving around to face forward (right by default)
		/// </summary>
		public static string Forward = "forward";

		/// <summary>
		/// An icon with a grid symbol
		/// </summary>
		public static string Grid = "grid";

		/// <summary>
		/// An icon with a star
		/// </summary>
		public static string Star = "star";

		/// <summary>
		/// An icon with an alert symbol
		/// </summary>
		public static string Alert = "alert";

		/// <summary>
		/// An icon with a lower case letter 'i'
		/// </summary>
		public static string Info = "info";

		/// <summary>
		/// An icon with a little house icon
		/// </summary>
		public static string Home = "home";

		/// <summary>
		/// An icon with a magnifying glass or other search icon
		/// </summary>
		public static string Search = "search";
	}
	#endregion

	#region IconPositions
	/// <summary>
	/// A class containing the jQuery mobile defined icon positions
	/// </summary>
	public static class IconPositions
	{
		/// <summary>
		/// An icon where there is no text in the element
		/// </summary>
		public static string NoText = "notext";
		/// <summary>
		/// Render without an icon.
		/// </summary>
		public static string None = "none";
		/// <summary>
		/// Align the icon to the left
		/// </summary>
		public static string Left = "left";
		/// <summary>
		/// Align the icon to the right
		/// </summary>
		public static string Right = "right";
		/// <summary>
		/// Align the icon to the top
		/// </summary>
		public static string Top = "top";
		/// <summary>
		/// Align the icon to the bottom
		/// </summary>
		public static string Bottom = "bottom";
	}
	#endregion

	#region Transitions
	/// <summary>
	/// A class containing the jQuery mobile defined transitions
	/// </summary>
	public static class Transitions
	{
		/// <summary>
		/// The new content will fade in
		/// </summary>
		public static string Fade = "fade";
		/// <summary>
		/// The new content will pop in
		/// </summary>
		public static string Pop = "pop";
		/// <summary>
		/// The new content will appear by flipping over the previous content
		/// </summary>
		public static string Flip = "flip";
		/// <summary>
		/// The new content will appear by turning around the previous content
		/// </summary>
		public static string Turn = "turn";
		/// <summary>
		/// The new content will flow in
		/// </summary>
		public static string Flow = "flow";
		/// <summary>
		/// The new content will slide and fade
		/// </summary>
		public static string SlideFade = "slidefade";
		/// <summary>
		/// The new content will slide in
		/// </summary>
		public static string Slide = "slide";
		/// <summary>
		/// The new content will slide in upward
		/// </summary>
		public static string SlideUp = "slideup";
		/// <summary>
		/// The new content will slide in down
		/// </summary>
		public static string SlideDown = "slidedown";
		/// <summary>
		/// The new content will have no transition.  It just appears
		/// </summary>
		public static string None = "none";
	}
	#endregion

	#region LinkRelOptions
	/// <summary>
	/// A class containing the jQuery mobile options defined for data-rel of a link
	/// </summary>
	public static class LinkDestinationRelationshipOptions
	{
		/// <summary>
		/// The link will move back in the history
		/// </summary>
		public static string Back = "back";
		/// <summary>
		/// The link will open the new page as a dialog (not tracked in the history)
		/// </summary>
		public static string Dialog = "dialog";
		/// <summary>
		/// Used for linking to another domain
		/// </summary>
		public static string External = "external";
		/// <summary>
		/// Used for showing that the link is pointing to a popup (available in JQM 1.2)
		/// </summary>
		public static string Popup = "popup";
		
	}
	#endregion
}