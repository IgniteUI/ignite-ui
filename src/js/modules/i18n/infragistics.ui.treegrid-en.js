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
		define( [], factory );
	} else {
		factory();
	}
}
(function () {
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
	$.ig.locale.en.TreeGrid = {
            	fixedVirtualizationNotSupported: "Row Virtualization requires a different virtualizationMode setting. The virtualizationMode should be set to 'continuous'."
        };

		$.ig.TreeGridPaging = $.ig.TreeGridPaging || {};

		$.ig.locale.en.TreeGridPaging = $.extend({
				contextRowLoadingText: "Loading...",
				contextRowRootText: "Root",
				columnFixingWithContextRowNotSupported: "Column Fixing requires a different contextRowMode setting. contextRowMode should be set to 'none' in order to enable column fixing."
		}, $.ig.locale.en.GridPaging);

		$.ig.TreeGridFiltering = $.ig.TreeGridFiltering || {};

		$.ig.locale.en.TreeGridFiltering = $.extend({
				filterSummaryInPagerTemplate: "${currentPageMatches} of ${totalMatches} matching records"
		}, $.ig.locale.en.GridFiltering);

		$.ig.TreeGridRowSelectors = $.ig.TreeGridRowSelectors || {};

		$.ig.locale.en.TreeGridRowSelectors = $.extend({
				multipleSelectionWithTriStateCheckboxesNotSupported: "Multiple selection requires a different checkBoxMode setting. checkBoxMode should be set to biState in order to enable multiple selection."
		}, $.ig.locale.en.GridRowSelectors);

	$.ig.TreeGridGroupBy.locale = $.extend({}, $.ig.locale.en.GridGroupBy);
	$.ig.TreeGridHiding.locale = $.extend({}, $.ig.locale.en.GridHiding);
	$.ig.TreeGridResizing.locale = $.extend({}, $.ig.locale.en.GridResizing);
	$.ig.TreeGridSelection.locale = $.extend({}, $.ig.locale.en.GridSelection);
	$.ig.TreeGridSorting.locale = $.extend({}, $.ig.locale.en.GridSorting);
	$.ig.TreeGridSummaries.locale = $.extend({}, $.ig.locale.en.GridSummaries);
	$.ig.TreeGridUpdating.locale = $.extend({}, $.ig.locale.en.GridUpdating);
	$.ig.TreeColumnMoving.locale = $.extend({}, $.ig.locale.en.ColumnMoving);
	$.ig.TreeColumnFixing.locale = $.extend({}, $.ig.locale.en.ColumnFixing);
	$.ig.TreeGridAppendRowsOnDemand.locale = $.extend({}, $.ig.locale.en.GridAppendRowsOnDemand);
	$.ig.TreeigGridResponsive.locale = $.extend({}, $.ig.locale.en.igGridResponsive);
	$.ig.TreeigGridMultiColumnHeaders.locale = $.extend({}, $.ig.locale.en.igGridMultiColumnHeaders);

	return $.ig.locale.en;
}));// REMOVE_FROM_COMBINED_FILES