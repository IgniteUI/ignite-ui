#region usings
using System;
using System.Collections.Generic;
using System.Linq;

#endregion //usings

namespace Infragistics.Web.Mvc
{
	#region SortingMode
	/// <summary>
	/// single or multiple sorting 
	/// </summary>
	public enum SortingMode
	{
		/// <summary>
		/// single sorting
		/// </summary>
		Single = 0,
		/// <summary>
		/// multiple sorting
		/// </summary>
		Multiple = 1
	}
	#endregion //SortingMode

	#region AnimationType
	/// <summary>
	/// 
	/// </summary>
	public enum AnimationType
	{
		/// <summary>
		/// linear animation
		/// </summary>
		Linear = 1,
		/// <summary>
		/// no animation
		/// </summary>
		None = 0
	}
	#endregion //AnimationType

	#region
	/// <summary>
	/// 
	/// </summary>
	public enum FilterMode
	{
		/// <summary>
		///  simple filtering mode where only the filter row is rendered without any multiple filters and excel-like functionality
		/// </summary>
		Simple = 0,
		/// <summary>
		/// advanced filtering (with advanced filtering dialog) 
		/// </summary>
		Advanced = 1, // Excel
	}
	#endregion //FilterMode

	#region Location
	/// <summary>
	/// 
	/// </summary>
	public enum Location
	{
		/// <summary>
		/// the entity will be placed on the left 
		/// </summary>
		Left = 0,
		/// <summary>
		/// the entity will be placed on the right
		/// </summary>
		Right = 1,
	}
	#endregion // Location

	#region SelectionMode
	/// <summary>
	/// selection mode
	/// </summary>
	public enum SelectionMode
	{
		/// <summary>
		/// selection of cells (no row selection allowed)
		/// </summary>
		Cell = 0,
		/// <summary>
		/// selection of rows (no cell selection allowed)
		/// </summary>
		Row = 1
	}
	#endregion // SelectionMode

	#region ColumnEditorType
	/// <summary>
	/// Type of column editor
	/// </summary>
	public enum ColumnEditorType
	{
		/// <summary>
		/// An igTextEditor is used
		/// </summary>
		Text = 0,
		/// <summary>
		/// An igMaskEditor is used
		/// </summary>
		Mask = 1,
		/// <summary>
		/// An igDateEditor is used
		/// </summary>
		Date = 2,
		/// <summary>
		/// An igDatePicker is used
		/// </summary>
		DatePicker = 3,
		/// <summary>
		/// An igNumericEditor is used
		/// </summary>
		Numeric = 4,
		/// <summary>
		/// An igCurrencyEditor is used
		/// </summary>
		Currency = 5,
		/// <summary>
		/// An igPercentEditor is used
		/// </summary>
		Percent = 6,
		/// <summary>
		/// An igCheckboxEditor is used 
		/// </summary>
		Checkbox = 7,
		/// <summary>
		/// The igCombo is used. To configure items and other options, use the ColumnUpdatingSetting.EditorOptions.
		/// </summary>
		Combo = 10,
		/// <summary>
		/// The igRating is used
		/// </summary>
		Rating = 11
	}
	#endregion

    #region GridEditMode
    /// <summary>
    /// Edit mode of grid
    /// </summary>
    public enum GridEditMode
    {
        /// <summary>
        /// Editors for all cells in a row are displayed
        /// </summary>
        Row,
        /// <summary>
        /// An editor is displayed only for the clicked cell
        /// </summary>
        Cell,
        /// <summary>
        /// Editing is done through a customizable dialog
        /// </summary>
        Dialog,
        /// <summary>
        /// No editing is allowed
        /// </summary>
        None
    }
    #endregion

	#region GridStartEditTriggers
	/// <summary>
	/// Events which trigger start edit mode in grid
	/// </summary>
	public enum GridStartEditTriggers
	{
		/// <summary>
		/// triggers to start edit mode are disabled
		/// </summary>
		None = 0,
		/// <summary>
		/// Only mouse click triggers start edit mode.
		/// Note: That value can be combined with others using || operation.
		/// </summary>
		Click = 1,
		/// <summary>
		/// Only mouse double click triggers start edit mode
		/// Note: That value can be combined with others using || operation.
		/// </summary>
		DblClick = 2,
		/// <summary>
		/// Only Enter key triggers edit mode (grid should have input focus)
		/// Note: That value can be combined with others using || operation.
		/// </summary>
		Enter = 4,
		/// <summary>
		/// Only F2 key triggers edit mode (grid should have input focus)
		/// Note: That value can be combined with others using || operation.
		/// </summary>
		F2 = 8
	}
	#endregion

	#region GridAutoFormat
	/// <summary>
	/// auto format options of cell values in grid for numeric and date columns
	/// </summary>
	public enum GridAutoFormat
	{
		/// <summary>
		/// cells in columns with dataType "date" are automatically formatted
		/// </summary>
		Date,
		/// <summary>
		/// cells in columns with dataType "number" are automatically formatted
		/// </summary>
		Number,
		/// <summary>
		/// cells in columns with dataType "date" and "number" are automatically formatted
		/// </summary>
		DateAndNumber,
		/// <summary>
		/// automatic format is disabled
		/// </summary>
		None
	}
	#endregion

	#region TooltipsVisibility
	/// <summary>
	/// visibility options for tooltips
	/// </summary>
	public enum TooltipsVisibility
	{
		/// <summary>
		/// tooltips are displayed for all cells
		/// </summary>
		Always,
		/// <summary>
		/// tooltips are not displayed for any cells
		/// </summary>
		Never,
		/// <summary>
		/// tooltips are displayed when the cell's text overflows the cell
		/// </summary>
		Overflow
	}
	#endregion

	#region TooltipsStyle
	/// <summary>
	/// style options for tooltips
	/// </summary>
	public enum TooltipsStyle
	{
		/// <summary>
		/// the tooltip is positioned according to the mouse cursor
		/// </summary>
		Tooltip,
		/// <summary>
		/// the tooltip is positioned according to the target element
		/// </summary>
		Popover
	}
	#endregion

	#region MovingMode
	/// <summary>
	/// Drag and Drop styles for Column Moving
	/// </summary>
	public enum MovingMode
	{
		/// <summary>
		/// Column headers will rearange as you drag with a space opening under 
		/// the cursor for the header to be dropped on.
		/// </summary>
		Immediate,
		/// <summary>
		/// A clone of the header dragged will be created and indicators will be 
		/// shown between columns to help navigate the drop.
		/// </summary>
		Deferred
	}
	#endregion

	#region MovingType
	/// <summary>
	/// Way columns will be rearranged
	/// </summary>
	public enum MovingType
	{
		/// <summary>
		/// Columns will be rearranged through dom manipulation
		/// </summary>
		Dom,
		/// <summary>
		/// Columns will not be rearranged but the grid will be 
		/// rendered again with the new column order
		/// </summary>
		Render
	}
	#endregion

	#region FixingDirection
	/// <summary>
	/// Column fixing direction - where to be set fixing area
	/// </summary>
	public enum ColumnFixingDirection
	{
		/// <summary>
		/// Set fixed columns on the left side of the main grid
		/// </summary>
		Left,
		/// <summary>
		/// Set fixed columns on the right side of the main grid
		/// </summary>
		Right
	}
	#endregion

	#region SummaryCalculateRenderMode
	/// <summary>
	/// render mode for summaries dropdown
	/// </summary>
	public enum SummaryCalculateRenderMode
	{
		/// <summary>
		/// Show OK/Cancel button in dropdown. 
		/// Only when OK is clicked the summaries are updated
		/// </summary>
		OKCancelButtons,
		/// <summary>
		/// Update summaries on check/uncheck checkboxes
		/// </summary>
		OnSelect
	}
	#endregion

	#region SummaryCompactRenderingMode
	/// <summary>
	/// compact render mode for summaries
	/// </summary>
	public enum SummaryCompactRenderingMode
	{
		/// <summary>
		/// When true indicates that the summaries may be rendered compactly, even mixing different summaries on the same line. 
		/// </summary>
		True,
		/// <summary>
		/// False ensures that each summary Type is occupying a separate line. 
		/// </summary>
		False,
		/// <summary>
		/// Auto will use True if the maximum number of visible summaries is one or less and False otherwise.
		/// </summary>
		Auto
	}
	#endregion

	#region SummaryFunction
	/// <summary>
	/// the summary function
	/// </summary>
	public enum SummaryFunction
	{
		/// <summary>
		/// Min summary function
		/// </summary>
		Min,
		/// <summary>
		/// Max summary function
		/// </summary>
		Max,
		/// <summary>
		/// Average summary function
		/// </summary>
		Avg,
		/// <summary>
		/// Count summary function
		/// </summary>
		Count,
		/// <summary>
		/// Sum 
		/// </summary>
		Sum,
		/// <summary>
		/// Custom summary function
		/// </summary>
		Custom
	}
	#endregion //SummaryFunction

	#region SummaryExecution
	/// <summary>
	/// Determines when the summary values are calculated
	/// </summary>
	public enum SummaryExecutionMode
	{
		/// <summary>
		/// Summary are calculated before filtering and paging are applied
		/// </summary>
		PriorToFilteringAndPaging,
		/// <summary>
		/// Summary are calculated after filtering and before paging
		/// </summary>
		AfterFilteringBeforePaging,
		/// <summary>
		/// Summary are calculated after filtering and paging
		/// </summary>
		AfterFilteringAndPaging
	}
	#endregion //SummaryExecution

	#region GroupAreaVisibility
	/// <summary>
	/// changes the position / state of the group area UI
	/// </summary>
	public enum GroupAreaVisibility
	{
		/// <summary>
		/// the group area UI is rendered above the column headers
		/// </summary>
		Top,
		/// <summary>
		/// the group area UI is rendered below the grid footer
		/// </summary>
		Bottom,
		/// <summary>
		/// no UI for the group by area
		/// </summary>
		Hidden
	}
	#endregion //GroupAreaVisibility

	#region GroupSummariesPositionMode
	/// <summary>
	/// changes the position of the group summaries
	/// </summary>
	public enum GroupSummariesPositionMode
	{
		/// <summary>
		/// One summary row will be displayed at the top for each group
		/// </summary>
		Top,
		/// <summary>
		/// One summary row will be displayed at the bottom for each group
		/// </summary>
		Bottom,
		/// <summary>
		/// Two summary rows will be be display for each group. One on the top and one on the bottom.
		/// </summary>
		Both
	}
	#endregion //GroupAreaVisibility

	#region CellMergingMergeType
	/// <summary>
	/// option for type of merging applied
	/// </summary>
	public enum CellMergingMergeType
	{
		/// <summary>
		/// The grid cells will be merged only visually
		/// </summary>
		Visual,
		/// <summary>
		/// The grid cell will be merged physically throughout rowspan
		/// </summary>
		Physical
	}
	#endregion

	#region CellMergingMergeOn
	/// <summary>
	/// option for when merging should be applied
	/// </summary>
	public enum CellMergingMergeOn
	{
		/// <summary>
		/// Only sorted columns will have merging applied
		/// </summary>
		Sorting,
		/// <summary>
		/// Merging will be applied to all columns always
		/// </summary>
		Always,
		/// <summary>
		/// No merging will be applied
		/// </summary>
		Never
	}
	#endregion

	#region CellMergingMergeStrategy
	/// <summary>
	/// Predefined merging strategies
	/// </summary>
	public enum CellMergingMergeStrategy
	{
		/// <summary>
		/// Duplicate values in the column will be merged together.
		/// </summary>
		Duplicate,
		/// <summary>
		/// Merging will be applied for each subsequent null value after a non-null value.
		/// </summary>
		Null
	}
	#endregion

	#region VirtualizationMode
	/// <summary>
	/// virtualization mode of the grid
	/// </summary>
	public enum VirtualizationMode
	{
		/// <summary>
		/// the body of the grid is rendered once and then repopulated when needed
		/// this mode works fine when rows height have equal size. Also, it can be used with flat grid only.
		/// </summary>
		Fixed,
		/// <summary>
		/// the body of the grid is recreated each time when new virtual rows buffer cannot visualize the required portion of data
		/// this mode can work with different row height. It can work with flat grid hierarchical grid and all their features.
		/// </summary>
		Continuous
	}
	#endregion

	#region FeatureChooserIconDisplayMode
	/// <summary>
	/// Configures how the feature chooser icon should display on header cells - e.g. to display as gear icon or to not show gear icon but on click/tap the header cell to show the feature chooser
	/// </summary>
	public enum FeatureChooserIconDisplayMode
	{
		/// <summary>
		/// Always hide the feature chooser icon; The feature chooser is shown on tapping/clicking the column header
		/// </summary>
		None,
		/// <summary>
		/// Always show the icon on desktop but hide when touch device detected
		/// </summary>
		DesktopOnly,
		/// <summary>
		/// Always show it in any environment. Chooser is shown when tapping the gear icon or column header
		/// </summary>
		Always
	}
	#endregion
	#region TemplatingEngines
	/// <summary>
	/// Templating engines supported by igGrid
	/// </summary>
	public enum GridTemplatingEngine
	{
		/// <summary>
		/// The grid will use the Infragistics Templating Engine to render its contents and
		/// some specific parts of the UI 
		/// </summary>
		Infragistics,
		/// <summary>
		/// The grid will use jsRender to render its contents and some specific parts of the UI 
		/// </summary>
		JsRender
	}
	#endregion

	#region CollapsibleColumnHidden

	/// <summary>
	/// When the group should be hidden
	/// </summary>
	public enum CollapsibleGroupHidden
	{
		/// <summary>
		/// Never hide the group.
		/// </summary>
		Never,

		/// <summary>
		/// Always hide the group.
		/// </summary>
		Always,

		/// <summary>
		/// Hide the group when its parent group is collapsed.
		/// </summary>
		ParentCollapsed,

		/// <summary>
		/// Hide the group when its parent group is expanded.
		/// </summary>
		ParentExpanded
	}

	#endregion

	#region GroupByPagingMode
	/// <summary>
	/// The type of group-by paging mode. This option is taken into account only when there is at least one grouped column and paging is applied.
	/// </summary>
	public enum GroupByPagingMode
	{
		/// <summary>
		/// All records are included in page processing - data records and group-by metadata records
		/// </summary>
		AllRecords,
		/// <summary>
		/// Only data records are included in page processing(metadata group-by records are ignored)
		/// </summary>
		DataRecordsOnly
	}
	#endregion

	#region FilteringConditions

	/// <summary>
	/// The type of the filter condition
	/// </summary>
	public enum FilterCondition
    {
        Equals,
        DoesNotEqual,
        Contains,
        DoesNotContain,
        GreaterThan,
        LessThan,
        GreaterThanOrEqualTo,
        LessThanOrEqualTo,
        True,
        False,
        Null,
        NotNull,
        Empty,
        NotEmpty,
        StartsWith,
        EndsWith,
        Today,
        Yesterday,
        On,
        NotOn,
        ThisMonth,
        LastMonth,
        NextMonth,
        Before,
        After,
        ThisYear,
        LastYear,
        NextYear
    }
    #endregion

	#region FilterLogic

	/// <summary>
	/// Filter logic
	/// </summary>
	public enum FilterLogic
	{
		AND,
		OR
	}
	#endregion

	#region DateDisplayType
	/// <summary>
	/// Represents possible display type options for date columns in igGrid.
	/// </summary>
	public enum DateDisplayType
	{
		/// <summary>
		/// The dates for this column will be rendered in the client's local timezone.
		/// </summary>
		Local,
		/// <summary>
		/// The dates for this column will be rendered in their UTC representation.
		/// </summary>
		UTC
	}
	#endregion
}