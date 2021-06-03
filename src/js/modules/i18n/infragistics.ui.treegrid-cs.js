/*!@license
* Infragistics.Web.ClientUI Tree Grid localization resources <build_number>
*
* Copyright (c) 2011-<year> Infragistics Inc.
*
* http://www.infragistics.com/
*
*/

/*global define, jQuery */
(function (factory) {
	if (typeof define === "function" && define.amd) {
		define( ["jquery"], factory );
	} else {
		return factory(jQuery);
	}
}
(function ($) {
	$.ig = $.ig || {};
	$.ig.locale = $.ig.locale || {};
	$.ig.locale.cs = $.ig.locale.cs || {};
	$.ig.TreeGridHiding = $.ig.TreeGridHiding || {};
	$.ig.locale.cs.TreeGridHiding = $.extend({}, $.ig.locale.cs.GridHiding);

	$.ig.TreeGridResizing = $.ig.TreeGridResizing || {};
	$.ig.locale.cs.TreeGridResizing = $.extend({}, $.ig.locale.cs.GridResizing);

	$.ig.TreeGridSelection = $.ig.TreeGridSelection || {};
	$.ig.locale.cs.TreeGridSelection = $.extend({}, $.ig.locale.cs.GridSelection);

	$.ig.TreeGridColumnMoving = $.ig.TreeGridColumnMoving || {};
	$.ig.locale.cs.TreeGridColumnMoving = $.extend({}, $.ig.locale.cs.ColumnMoving);

	$.ig.TreeGridColumnFixing = $.ig.TreeGridColumnFixing || {};
	$.ig.locale.cs.TreeGridColumnFixing = $.extend({}, $.ig.locale.cs.ColumnFixing);
	
	
	$.ig.TreeGridMultiColumnHeaders = $.ig.TreeGridMultiColumnHeaders || {};
	$.ig.locale.cs.TreeGridMultiColumnHeaders = $.extend({}, $.ig.locale.cs.GridMultiColumnHeaders);

	$.ig.TreeGridSorting = $.ig.TreeGridSorting || {};
	$.ig.locale.cs.TreeGridSorting = $.extend({}, $.ig.locale.cs.GridSorting);

	$.ig.TreeGridTooltips = $.ig.TreeGridTooltips || {};
	$.ig.locale.cs.TreeGridTooltips = $.extend({}, $.ig.locale.cs.GridTooltips);

	$.ig.TreeGrid = $.ig.TreeGrid || {};
	$.ig.locale.cs.TreeGrid = $.extend({}, $.ig.locale.cs.Grid, {
		fixedVirtualizationNotSupported: "Row Virtualization requires a different virtualizationMode setting. The virtualizationMode should be set to 'continuous'."
	});

	$.ig.TreeGridPaging = $.ig.TreeGridPaging || {};
	$.ig.locale.cs.TreeGridPaging =$.extend({}, $.ig.locale.cs.GridPaging, {
		contextRowLoadingText: "Loading...",
		contextRowRootText: "Root",
		columnFixingWithContextRowNotSupported: "Column Fixing requires a different contextRowMode setting. contextRowMode should be set to 'none' in order to enable column fixing."
	});

	$.ig.TreeGridFiltering = $.ig.TreeGridFiltering || {};
	$.ig.locale.cs.TreeGridFiltering = $.extend({}, $.ig.locale.cs.GridFiltering, {
		filterSummaryInPagerTemplate: "${currentPageMatches} of ${totalMatches} matching records"
	});

	$.ig.TreeGridRowSelectors = $.ig.TreeGridRowSelectors || {};
	$.ig.locale.cs.TreeGridRowSelectors = $.extend({}, $.ig.locale.cs.GridRowSelectors, {
		multipleSelectionWithTriStateCheckboxesNotSupported: "Multiple selection requires a different checkBoxMode setting. checkBoxMode should be set to biState in order to enable multiple selection."
	});

	$.ig.TreeGridUpdating = $.ig.TreeGridUpdating || {};
	$.ig.locale.cs.TreeGridUpdating = $.extend({}, $.ig.locale.cs.GridUpdating, {
		addChildButtonLabel: "Add a child row"
	});

	$.ig.TreeGrid.locale = $.ig.TreeGrid.locale || $.ig.locale.cs.TreeGrid;
	$.ig.TreeGridHiding.locale = $.ig.TreeGridHiding.locale || $.ig.locale.cs.TreeGridHiding;
	$.ig.TreeGridPaging.locale = $.ig.TreeGridPaging.locale || $.ig.locale.cs.TreeGridPaging;
	$.ig.TreeGridResizing.locale = $.ig.TreeGridResizing.locale || $.ig.locale.cs.TreeGridResizing;
	$.ig.TreeGridSelection.locale = $.ig.TreeGridSelection.locale || $.ig.locale.cs.TreeGridSelection;
	$.ig.TreeGridRowSelectors.locale = $.ig.TreeGridRowSelectors.locale || $.ig.locale.cs.TreeGridRowSelectors;
	$.ig.TreeGridSorting.locale = $.ig.TreeGridSorting.locale || $.ig.locale.cs.TreeGridSorting;
	$.ig.TreeGridColumnMoving.locale = $.ig.TreeGridColumnMoving.locale || $.ig.locale.cs.TreeGridColumnMoving;
	$.ig.TreeGridColumnFixing.locale = $.ig.TreeGridColumnFixing.locale || $.ig.locale.cs.TreeGridColumnFixing;
	$.ig.TreeGridMultiColumnHeaders.locale = $.ig.TreeGridMultiColumnHeaders.locale || $.ig.locale.cs.TreeGridMultiColumnHeaders;
	$.ig.TreeGridFiltering.locale = $.ig.TreeGridFiltering.locale || $.ig.locale.cs.TreeGridFiltering;
	$.ig.TreeGridTooltips.locale = $.ig.TreeGridTooltips.locale || $.ig.locale.cs.TreeGridTooltips;
	$.ig.TreeGridUpdating.locale = $.ig.TreeGridUpdating.locale || $.ig.locale.cs.TreeGridUpdating;

	return $.ig.locale.cs;
}));// REMOVE_FROM_COMBINED_FILES
