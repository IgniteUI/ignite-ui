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
	$.ig.locale.da = $.ig.locale.da || {};
	$.ig.TreeGridHiding = $.ig.TreeGridHiding || {};
	$.ig.locale.da.TreeGridHiding = $.extend({}, $.ig.locale.da.GridHiding);

	$.ig.TreeGridResizing = $.ig.TreeGridResizing || {};
	$.ig.locale.da.TreeGridResizing = $.extend({}, $.ig.locale.da.GridResizing);

	$.ig.TreeGridSelection = $.ig.TreeGridSelection || {};
	$.ig.locale.da.TreeGridSelection = $.extend({}, $.ig.locale.da.GridSelection);

	$.ig.TreeGridColumnMoving = $.ig.TreeGridColumnMoving || {};
	$.ig.locale.da.TreeGridColumnMoving = $.extend({}, $.ig.locale.da.ColumnMoving);

	$.ig.TreeGridColumnFixing = $.ig.TreeGridColumnFixing || {};
	$.ig.locale.da.TreeGridColumnFixing = $.extend({}, $.ig.locale.da.ColumnFixing);
	
	
	$.ig.TreeGridMultiColumnHeaders = $.ig.TreeGridMultiColumnHeaders || {};
	$.ig.locale.da.TreeGridMultiColumnHeaders = $.extend({}, $.ig.locale.da.GridMultiColumnHeaders);

	$.ig.TreeGridSorting = $.ig.TreeGridSorting || {};
	$.ig.locale.da.TreeGridSorting = $.extend({}, $.ig.locale.da.GridSorting);

	$.ig.TreeGridTooltips = $.ig.TreeGridTooltips || {};
	$.ig.locale.da.TreeGridTooltips = $.extend({}, $.ig.locale.da.GridTooltips);

	$.ig.TreeGrid = $.ig.TreeGrid || {};
	$.ig.locale.da.TreeGrid = $.extend({}, $.ig.locale.da.Grid, {
		fixedVirtualizationNotSupported: "Row Virtualization requires a different virtualizationMode setting. The virtualizationMode should be set to 'continuous'."
	});

	$.ig.TreeGridPaging = $.ig.TreeGridPaging || {};
	$.ig.locale.da.TreeGridPaging =$.extend({}, $.ig.locale.da.GridPaging, {
		contextRowLoadingText: "Loading...",
		contextRowRootText: "Root",
		columnFixingWithContextRowNotSupported: "Column Fixing requires a different contextRowMode setting. contextRowMode should be set to 'none' in order to enable column fixing."
	});

	$.ig.TreeGridFiltering = $.ig.TreeGridFiltering || {};
	$.ig.locale.da.TreeGridFiltering = $.extend({}, $.ig.locale.da.GridFiltering, {
		filterSummaryInPagerTemplate: "${currentPageMatches} of ${totalMatches} matching records"
	});

	$.ig.TreeGridRowSelectors = $.ig.TreeGridRowSelectors || {};
	$.ig.locale.da.TreeGridRowSelectors = $.extend({}, $.ig.locale.da.GridRowSelectors, {
		multipleSelectionWithTriStateCheckboxesNotSupported: "Multiple selection requires a different checkBoxMode setting. checkBoxMode should be set to biState in order to enable multiple selection."
	});

	$.ig.TreeGridUpdating = $.ig.TreeGridUpdating || {};
	$.ig.locale.da.TreeGridUpdating = $.extend({}, $.ig.locale.da.GridUpdating, {
		addChildButtonLabel: "Add a child row"
	});

	$.ig.TreeGrid.locale = $.ig.TreeGrid.locale || $.ig.locale.da.TreeGrid;
	$.ig.TreeGridHiding.locale = $.ig.TreeGridHiding.locale || $.ig.locale.da.TreeGridHiding;
	$.ig.TreeGridPaging.locale = $.ig.TreeGridPaging.locale || $.ig.locale.da.TreeGridPaging;
	$.ig.TreeGridResizing.locale = $.ig.TreeGridResizing.locale || $.ig.locale.da.TreeGridResizing;
	$.ig.TreeGridSelection.locale = $.ig.TreeGridSelection.locale || $.ig.locale.da.TreeGridSelection;
	$.ig.TreeGridRowSelectors.locale = $.ig.TreeGridRowSelectors.locale || $.ig.locale.da.TreeGridRowSelectors;
	$.ig.TreeGridSorting.locale = $.ig.TreeGridSorting.locale || $.ig.locale.da.TreeGridSorting;
	$.ig.TreeGridColumnMoving.locale = $.ig.TreeGridColumnMoving.locale || $.ig.locale.da.TreeGridColumnMoving;
	$.ig.TreeGridColumnFixing.locale = $.ig.TreeGridColumnFixing.locale || $.ig.locale.da.TreeGridColumnFixing;
	$.ig.TreeGridMultiColumnHeaders.locale = $.ig.TreeGridMultiColumnHeaders.locale || $.ig.locale.da.TreeGridMultiColumnHeaders;
	$.ig.TreeGridFiltering.locale = $.ig.TreeGridFiltering.locale || $.ig.locale.da.TreeGridFiltering;
	$.ig.TreeGridTooltips.locale = $.ig.TreeGridTooltips.locale || $.ig.locale.da.TreeGridTooltips;
	$.ig.TreeGridUpdating.locale = $.ig.TreeGridUpdating.locale || $.ig.locale.da.TreeGridUpdating;

	return $.ig.locale.da;
}));// REMOVE_FROM_COMBINED_FILES
