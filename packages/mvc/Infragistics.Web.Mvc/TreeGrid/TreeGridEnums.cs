#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion //usings

namespace Infragistics.Web.Mvc
{

	/// <summary>
	/// display mode of tree grid filtering
	/// </summary>
	public enum TreeGridFilteringDisplayMode
	{
		/// <summary>
		///showWithAncestors mode is used
		/// </summary>
		ShowWithAncestors,
		/// <summary>
		///showWithAncestorsAndDescendants mode is used
		/// </summary>
		ShowWithAncestorsAndDescendants
	}
	/// <summary>
	/// mode of tree grid paging
	/// </summary>
	public enum TreeGridPagingMode
	{
		/// <summary>
		///rootLevelOnly mode is used
		/// </summary>
		RootLevelOnly,
		/// <summary>
		///allLevels mode is used
		/// </summary>
		AllLevels
	}
	/// <summary>
	/// When data flows to the next page there are a couple of different modes that can help communicate the context of a leaf level row.
	/// </summary>
	public enum TreeGridPagingContextRowMode
	{
		/// <summary>
		/// Does not render the contextual row
		/// </summary>
		None,
		/// <summary>
		/// Renders a read-only representation of the immediate parent row
		/// </summary>
		Parent,
		/// <summary>
		///  Renders a read-only breadcrumb trail representing the full path through all ancestors 
		/// </summary>
		Breadcrumb,

	}
	/// <summary>
	/// Determines row numbering format of the row selectors
	/// </summary>
	public enum TreeGridRowSelectorNumberingMode
	{
		/// <summary>
		/// Defines numbering format to be the index of the visible records
		/// </summary>
		Sequential,
		/// <summary>
		/// Defines numbering format to be concatenatenation of the parent and children indexes
		/// </summary>
		Hierarchical
	}
	/// <summary>
	/// Defines the mode of the checboxes for the row selectors
	/// </summary>
	public enum TreeGridCheckBoxMode
	{
		/// <summary>
		/// Bi state checkboxes, Only checked row will be marked as checked
		/// </summary>
		BiState,
		/// <summary>
		/// Tri state checkboxes, checking a row will check all of its children and mark its parents
		/// </summary>
		TriState
	}
}