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
	$.ig.locale['zh-tw'] = $.ig.locale['zh-tw'] || {};
	$.ig.TreeGridHiding = $.ig.TreeGridHiding || {};
	$.ig.locale['zh-tw'].TreeGridHiding = $.extend({}, $.ig.locale['zh-tw'].GridHiding);

	$.ig.TreeGridResizing = $.ig.TreeGridResizing || {};
	$.ig.locale['zh-tw'].TreeGridResizing = $.extend({}, $.ig.locale['zh-tw'].GridResizing);

	$.ig.TreeGridSelection = $.ig.TreeGridSelection || {};
	$.ig.locale['zh-tw'].TreeGridSelection = $.extend({}, $.ig.locale['zh-tw'].GridSelection);

	$.ig.TreeGridColumnMoving = $.ig.TreeGridColumnMoving || {};
	$.ig.locale['zh-tw'].TreeGridColumnMoving = $.extend({}, $.ig.locale['zh-tw'].ColumnMoving);

	$.ig.TreeGridColumnFixing = $.ig.TreeGridColumnFixing || {};
	$.ig.locale['zh-tw'].TreeGridColumnFixing = $.extend({}, $.ig.locale['zh-tw'].ColumnFixing);
	
	
	$.ig.TreeGridMultiColumnHeaders = $.ig.TreeGridMultiColumnHeaders || {};
	$.ig.locale['zh-tw'].TreeGridMultiColumnHeaders = $.extend({}, $.ig.locale['zh-tw'].GridMultiColumnHeaders);

	$.ig.TreeGridSorting = $.ig.TreeGridSorting || {};
	$.ig.locale['zh-tw'].TreeGridSorting = $.extend({}, $.ig.locale['zh-tw'].GridSorting);

	$.ig.TreeGridTooltips = $.ig.TreeGridTooltips || {};
	$.ig.locale['zh-tw'].TreeGridTooltips = $.extend({}, $.ig.locale['zh-tw'].GridTooltips);

	$.ig.TreeGrid = $.ig.TreeGrid || {};
	$.ig.locale['zh-tw'].TreeGrid = $.extend({}, $.ig.locale['zh-tw'].Grid, {
		fixedVirtualizationNotSupported: "Row Virtualization requires a different virtualizationMode setting. The virtualizationMode should be set to 'continuous'."
	});

	$.ig.TreeGridPaging = $.ig.TreeGridPaging || {};
	$.ig.locale['zh-tw'].TreeGridPaging =$.extend({}, $.ig.locale['zh-tw'].GridPaging, {
		contextRowLoadingText: "Loading...",
		contextRowRootText: "Root",
		columnFixingWithContextRowNotSupported: "Column Fixing requires a different contextRowMode setting. contextRowMode should be set to 'none' in order to enable column fixing."
	});

	$.ig.TreeGridFiltering = $.ig.TreeGridFiltering || {};
	$.ig.locale['zh-tw'].TreeGridFiltering = $.extend({}, $.ig.locale['zh-tw'].GridFiltering, {
		filterSummaryInPagerTemplate: "${currentPageMatches} of ${totalMatches} matching records"
	});

	$.ig.TreeGridRowSelectors = $.ig.TreeGridRowSelectors || {};
	$.ig.locale['zh-tw'].TreeGridRowSelectors = $.extend({}, $.ig.locale['zh-tw'].GridRowSelectors, {
		multipleSelectionWithTriStateCheckboxesNotSupported: "Multiple selection requires a different checkBoxMode setting. checkBoxMode should be set to biState in order to enable multiple selection."
	});

	$.ig.TreeGridUpdating = $.ig.TreeGridUpdating || {};
	$.ig.locale['zh-tw'].TreeGridUpdating = $.extend({}, $.ig.locale['zh-tw'].GridUpdating, {
		addChildButtonLabel: "Add a child row"
	});

	$.ig.TreeGrid.locale = $.ig.TreeGrid.locale || $.ig.locale['zh-tw'].TreeGrid;
	$.ig.TreeGridHiding.locale = $.ig.TreeGridHiding.locale || $.ig.locale['zh-tw'].TreeGridHiding;
	$.ig.TreeGridPaging.locale = $.ig.TreeGridPaging.locale || $.ig.locale['zh-tw'].TreeGridPaging;
	$.ig.TreeGridResizing.locale = $.ig.TreeGridResizing.locale || $.ig.locale['zh-tw'].TreeGridResizing;
	$.ig.TreeGridSelection.locale = $.ig.TreeGridSelection.locale || $.ig.locale['zh-tw'].TreeGridSelection;
	$.ig.TreeGridRowSelectors.locale = $.ig.TreeGridRowSelectors.locale || $.ig.locale['zh-tw'].TreeGridRowSelectors;
	$.ig.TreeGridSorting.locale = $.ig.TreeGridSorting.locale || $.ig.locale['zh-tw'].TreeGridSorting;
	$.ig.TreeGridColumnMoving.locale = $.ig.TreeGridColumnMoving.locale || $.ig.locale['zh-tw'].TreeGridColumnMoving;
	$.ig.TreeGridColumnFixing.locale = $.ig.TreeGridColumnFixing.locale || $.ig.locale['zh-tw'].TreeGridColumnFixing;
	$.ig.TreeGridMultiColumnHeaders.locale = $.ig.TreeGridMultiColumnHeaders.locale || $.ig.locale['zh-tw'].TreeGridMultiColumnHeaders;
	$.ig.TreeGridFiltering.locale = $.ig.TreeGridFiltering.locale || $.ig.locale['zh-tw'].TreeGridFiltering;
	$.ig.TreeGridTooltips.locale = $.ig.TreeGridTooltips.locale || $.ig.locale['zh-tw'].TreeGridTooltips;
	$.ig.TreeGridUpdating.locale = $.ig.TreeGridUpdating.locale || $.ig.locale['zh-tw'].TreeGridUpdating;

	return $.ig.locale['zh-tw'];
}));// REMOVE_FROM_COMBINED_FILES
