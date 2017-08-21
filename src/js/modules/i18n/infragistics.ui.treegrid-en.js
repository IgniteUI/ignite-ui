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
		define( ["jQuery"], factory );
	} else {
		factory(jQuery);
	}
}
(function ($) {
    $.ig = $.ig || {};
	$.ig.locale = $.ig.locale || {};
	$.ig.locale.en = $.ig.locale.en || {};
	$.ig.TreeGridHiding = $.ig.TreeGridHiding || {};
	$.ig.TreeGridResizing = $.ig.TreeGridResizing || {};
	$.ig.TreeGridSelection = $.ig.TreeGridSelection || {};
	$.ig.TreeGridSummaries = $.ig.TreeGridSummaries || {};
	$.ig.TreeGridUpdating = $.ig.TreeGridUpdating || {};
	$.ig.TreeColumnMoving = $.ig.TreeColumnMoving || {};
	$.ig.TreeColumnFixing = $.ig.TreeColumnFixing || {};
	$.ig.TreeGridAppendRowsOnDemand = $.ig.TreeGridAppendRowsOnDemand || {};
	$.ig.TreeigGridResponsive = $.ig.TreeigGridResponsive || {};
	$.ig.TreeigGridMultiColumnHeaders = $.ig.TreeigGridMultiColumnHeaders || {};
	$.ig.TreeGridGroupBy = $.ig.TreeGridGroupBy || {};
	$.ig.TreeGridSorting = $.ig.TreeGridSorting || {};

	$.ig.TreeGrid = $.ig.TreeGrid || {};
	$.ig.locale.en.TreeGrid = $.extend({}, $.ig.locale.en.Grid, {
		fixedVirtualizationNotSupported: "Row Virtualization requires a different virtualizationMode setting. The virtualizationMode should be set to 'continuous'."
	});

	$.ig.TreeGridPaging = $.ig.TreeGridPaging || {};

	$.ig.locale.en.TreeGridPaging =$.extend({}, $.ig.locale.en.GridPaging, {
		contextRowLoadingText: "Loading...",
		contextRowRootText: "Root",
		columnFixingWithContextRowNotSupported: "Column Fixing requires a different contextRowMode setting. contextRowMode should be set to 'none' in order to enable column fixing."
	});

	$.ig.TreeGridFiltering = $.ig.TreeGridFiltering || {};

	$.ig.locale.en.TreeGridFiltering = $.extend({}, $.ig.locale.en.GridFiltering, {
		filterSummaryInPagerTemplate: "${currentPageMatches} of ${totalMatches} matching records"
	});

	$.ig.TreeGridRowSelectors = $.ig.TreeGridRowSelectors || {};

	$.ig.locale.en.TreeGridRowSelectors = $.extend({}, $.ig.locale.en.GridRowSelectors, {
		multipleSelectionWithTriStateCheckboxesNotSupported: "Multiple selection requires a different checkBoxMode setting. checkBoxMode should be set to biState in order to enable multiple selection."
	});

	$.ig.TreeGrid.locale = $.ig.TreeGrid.locale || $.ig.locale.en.TreeGrid;
	
	$.ig.TreeGridGroupBy.locale = $.ig.TreeGridGroupBy.locale || $.ig.locale.en.TreeGridGroupBy;
	$.ig.TreeGridHiding.locale = $.ig.TreeGridHiding.locale || $.ig.locale.en.TreeGridHiding;
	$.ig.TreeGridResizing.locale = $.ig.TreeGridResizing.locale || $.ig.locale.en.TreeGridResizing;
	$.ig.TreeGridSelection.locale = $.ig.TreeGridSelection.locale || $.ig.locale.en.TreeGridSelection;
	$.ig.TreeGridSorting.locale = $.ig.TreeGridSorting.locale || $.ig.locale.en.TreeGridSorting;
	$.ig.TreeGridSummaries.locale = $.ig.TreeGridSummaries.locale || $.ig.locale.en.TreeGridSummaries;
	$.ig.TreeGridUpdating.locale = $.ig.TreeGridUpdating.locale || $.ig.locale.en.TreeGridUpdating;
	$.ig.TreeColumnMoving.locale = $.ig.TreeColumnMoving.locale || $.ig.locale.en.TreeColumnMoving;
	$.ig.TreeColumnFixing.locale = $.ig.TreeColumnFixing.locale || $.ig.locale.en.TreeColumnFixing;
	$.ig.TreeGridAppendRowsOnDemand.locale = $.ig.TreeGridAppendRowsOnDemand.locale || $.ig.locale.en.TreeGridAppendRowsOnDemand;
	$.ig.TreeigGridResponsive.locale = $.ig.TreeigGridResponsive.locale || $.ig.locale.en.TreeigGridResponsive;
	$.ig.TreeigGridMultiColumnHeaders.locale = $.ig.TreeigGridMultiColumnHeaders.locale || $.ig.locale.en.TreeigGridMultiColumnHeaders;

	$.ig.locale.en.TreeGridGroupBy = $.extend({}, $.ig.locale.en.GridGroupBy);
	$.ig.locale.en.TreeGridHiding = $.extend({}, $.ig.locale.en.GridHiding);
	$.ig.locale.en.TreeGridResizing = $.extend({}, $.ig.locale.en.GridResizing);
	$.ig.locale.en.TreeGridSelection = $.extend({}, $.ig.locale.en.GridSelection);
	$.ig.locale.en.TreeGridSorting = $.extend({}, $.ig.locale.en.GridSorting);
	$.ig.locale.en.TreeGridSummaries = $.extend({}, $.ig.locale.en.GridSummaries);
	$.ig.locale.en.TreeGridUpdating = $.extend({}, $.ig.locale.en.GridUpdating);
	$.ig.locale.en.TreeColumnMoving = $.extend({}, $.ig.locale.en.ColumnMoving);
	$.ig.locale.en.TreeColumnFixing = $.extend({}, $.ig.locale.en.ColumnFixing);
	$.ig.locale.en.TreeGridAppendRowsOnDemand = $.extend({}, $.ig.locale.en.GridAppendRowsOnDemand);
	$.ig.locale.en.TreeigGridResponsive = $.extend({}, $.ig.locale.en.igGridResponsive);
	$.ig.locale.en.TreeigGridMultiColumnHeaders = $.extend({}, $.ig.locale.en.igGridMultiColumnHeaders);
	return $.ig.locale.en;
}));// REMOVE_FROM_COMBINED_FILES