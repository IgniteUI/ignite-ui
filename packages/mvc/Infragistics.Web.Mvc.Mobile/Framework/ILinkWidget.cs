using System;

namespace Infragistics.Web.Mvc.Mobile
{
	/// <summary>
	/// An interface that link controls that actually navigate via a link should implement
	/// </summary>
	public interface ILinkWidget
	{
		string NavigateUrl { get; set; }

		/// <summary>
		/// Gets/sets the Target to use for this link.  Same as regular hyperlink target options
		/// </summary>
		string Target { get; set; }

		/// <summary>
		/// Gets/sets whether ajax is used to fetch this page
		/// </summary>
		bool? Ajax { get; set; }

		/// <summary>
		/// Gets/sets whether to reverse page animations during transition
		/// </summary>
		bool ReverseDirection { get; set; }

		/// <summary>
		/// Gets/sets whether dom caching is turned on for this link
		/// </summary>
		bool? DomCache { get; set; }

		/// <summary>
		/// Gets/sets whether the destination page is prefetched to speed up performance
		/// </summary>
		bool? Prefetch { get; set; }

		/// <summary>
		/// Gets/sets the transition to use when navigating to the new content
		/// </summary>
		string Transition { get; set; }

		/// <summary>
		/// Gets/sets the relationship of the destination as it relates to the current page. 
		/// It can be nothing (multi-page template), an external page, the page can be shown 
		/// as a popup or dialog, or the link could act as a back button.  It sets the data-rel
		/// attribute
		/// </summary>
		string DestinationRelationship { get; set; }
	}
}
