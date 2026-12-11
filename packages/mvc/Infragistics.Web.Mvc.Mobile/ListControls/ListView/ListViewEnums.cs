#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion //usings

namespace Infragistics.Web.Mvc.Mobile
{
    #region LoadOnDemandMode
    /// <summary>
    /// Defines the mode of load on demand (button, automatic)
    /// </summary>
	public enum LoadOnDemandMode
    {
        /// <summary>
        /// A button is rendered after the list to fetch more data
        /// </summary>
        Button,
        /// <summary>
        /// Data is automatically fetched when the bottom of the list scrolls above the bottom of the page
        /// </summary>
        Automatic
	}
	#endregion // LoadOnDemandMode

	#region ImageMode
    /// <summary>
    /// Defines how an image should be shown in a list item (or not)
    /// </summary>
	public enum ImageMode
    {
        /// <summary>
        /// No image is shown
        /// </summary>
        None,
        /// <summary>
        /// Image is shown as an icon
        /// </summary>
        Icon,
        /// <summary>
        /// Image is shown as a thumbnail
        /// </summary>
        ThumbNail
	}
	#endregion // ImageMode


	#region HeadingMode
	/// <summary>
	/// Defines which tag an item heading should be rendered in, if any
	/// </summary>
	public enum HeadingMode
	{
		/// <summary>
		/// No heading is shown
		/// </summary>
		None,
		/// <summary>
		/// Heading is shown in H1 tag
		/// </summary>
		H1,
		/// <summary>
		/// Heading is shown in H2 tag
		/// </summary>
		H2,
		/// <summary>
		/// Heading is shown in H3 tag
		/// </summary>
		H3,
		/// <summary>
		/// Heading is shown in H4 tag
		/// </summary>
		H4,
		/// <summary>
		/// Heading is shown in H5 tag
		/// </summary>
		H5,
		/// <summary>
		/// Heading is shown in H6 tag
		/// </summary>
		H6
	}
	#endregion // HeadingMode

	/// <summary>
	/// Used to clarify groupings of filtering logic
	/// </summary>
	public enum ParenLogic
	{
		/// <summary>
		/// No grouping starts or ends on this expression
		/// </summary>
		None,
		/// <summary>
		/// Ggrouping starts on this expression
		/// </summary>
		Start,
		/// <summary>
		/// Grouping ends on this expression
		/// </summary>
		End,
		/// <summary>
		/// The end of two groups is this expression
		/// </summary>
		DoubleEnd,
		/// <summary>
		/// This expression is both the start and end of a group
		/// </summary>
		Both
	}
}