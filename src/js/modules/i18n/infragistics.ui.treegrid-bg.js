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
	$.ig.locale.bg = $.ig.locale.bg || {};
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
	$.ig.locale.bg.TreeGrid = {
                fixedVirtualizationNotSupported: 'RowVirtualization изисква различна virtualizationMode настройка, virtualizationMode трябва да бъде зададен като "continuous".'
        };

        $.ig.TreeGridPaging = $.ig.TreeGridPaging || {};

       $.ig.locale.bg.TreeGridPaging = $.extend({
                contextRowLoadingText: "Зарежда...",
                contextRowRootText: "Най-горно ниво",
                columnFixingWithContextRowNotSupported: 'ColumnFixing изисква различна настройка на contextRowMode. За да включите ColumnFixing contextRowMode трябва да бъде зададен като "none".'
        }, $.ig.locale.bg.GridPaging);

        $.ig.TreeGridFiltering = $.ig.TreeGridFiltering || {};

        $.ig.locale.bg.TreeGridFiltering = $.extend({
                filterSummaryInPagerTemplate: "${currentPageMatches} от ${totalMatches} съвпадащи записи"
        }, $.ig.locale.bg.GridFiltering);

        $.ig.TreeGridRowSelectors = $.ig.TreeGridRowSelectors || {};

        $.ig.locale.bg.TreeGridRowSelectors = $.extend({
			multipleSelectionWithTriStateCheckboxesNotSupported: "Множественото селектиране изисква различна настройка на checkBoxMode. checkBoxMode трябва да бъде зададен като biState. "
        }, $.ig.locale.bg.GridRowSelectors);

	$.ig.TreeGrid.locale = $.ig.TreeGrid.locale || $.ig.locale.bg.TreeGrid;
	
	$.ig.TreeGridGroupBy.locale = $.extend({}, $.ig.locale.bg.GridGroupBy);
	$.ig.TreeGridHiding.locale = $.extend({}, $.ig.locale.bg.GridHiding);
	$.ig.TreeGridResizing.locale = $.extend({}, $.ig.locale.bg.GridResizing);
	$.ig.TreeGridSelection.locale = $.extend({}, $.ig.locale.bg.GridSelection);
	$.ig.TreeGridSorting.locale = $.extend({}, $.ig.locale.bg.GridSorting);
	$.ig.TreeGridSummaries.locale = $.extend({}, $.ig.locale.bg.GridSummaries);
	$.ig.TreeGridUpdating.locale = $.extend({}, $.ig.locale.bg.GridUpdating);
	$.ig.TreeColumnMoving.locale = $.extend({}, $.ig.locale.bg.ColumnMoving);
	$.ig.TreeColumnFixing.locale = $.extend({}, $.ig.locale.bg.ColumnFixing);
	$.ig.TreeGridAppendRowsOnDemand.locale = $.extend({}, $.ig.locale.bg.GridAppendRowsOnDemand);
	$.ig.TreeigGridResponsive.locale = $.extend({}, $.ig.locale.bg.igGridResponsive);
	$.ig.TreeigGridMultiColumnHeaders.locale = $.extend({}, $.ig.locale.bg.igGridMultiColumnHeaders);

	return $.ig.locale.bg;
}));// REMOVE_FROM_COMBINED_FILES