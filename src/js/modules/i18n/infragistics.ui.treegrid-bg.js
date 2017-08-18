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

	$.ig.locale.bg.TreeGrid = $.extend({}, $.ig.locale.bg.Grid, {
		fixedVirtualizationNotSupported: 'RowVirtualization изисква различна virtualizationMode настройка, virtualizationMode трябва да бъде зададен като "continuous".'
	});

	$.ig.TreeGridPaging = $.ig.TreeGridPaging || {};

	$.ig.locale.bg.TreeGridPaging = $.extend({}, $.ig.locale.bg.GridPaging, {
		contextRowLoadingText: "Зарежда...",
		contextRowRootText: "Най-горно ниво",
		columnFixingWithContextRowNotSupported: 'ColumnFixing изисква различна настройка на contextRowMode. За да включите ColumnFixing contextRowMode трябва да бъде зададен като "none".'
	});
	
	$.ig.TreeGridFiltering = $.ig.TreeGridFiltering || {};

	$.ig.locale.bg.TreeGridFiltering = $.extend({}, $.ig.locale.bg.GridFiltering, {
			filterSummaryInPagerTemplate: "${currentPageMatches} от ${totalMatches} съвпадащи записи"
	});

	$.ig.TreeGridRowSelectors = $.ig.TreeGridRowSelectors || {};

	$.ig.locale.bg.TreeGridRowSelectors = $.extend({}, $.ig.locale.bg.GridRowSelectors, {
		multipleSelectionWithTriStateCheckboxesNotSupported: "Множественото селектиране изисква различна настройка на checkBoxMode. checkBoxMode трябва да бъде зададен като biState. "
	});

	$.ig.TreeGrid.locale = $.ig.TreeGrid.locale || $.ig.locale.bg.TreeGrid;
	
	$.ig.TreeGridGroupBy.locale = $.ig.TreeGridGroupBy.locale || $.ig.locale.bg.TreeGridGroupBy;
	$.ig.TreeGridHiding.locale = $.ig.TreeGridHiding.locale || $.ig.locale.bg.TreeGridHiding;
	$.ig.TreeGridResizing.locale = $.ig.TreeGridResizing.locale || $.ig.locale.bg.TreeGridResizing;
	$.ig.TreeGridSelection.locale = $.ig.TreeGridSelection.locale || $.ig.locale.bg.TreeGridSelection;
	$.ig.TreeGridSorting.locale = $.ig.TreeGridSorting.locale || $.ig.locale.bg.TreeGridSorting;
	$.ig.TreeGridSummaries.locale = $.ig.TreeGridSummaries.locale || $.ig.locale.bg.TreeGridSummaries;
	$.ig.TreeGridUpdating.locale = $.ig.TreeGridUpdating.locale || $.ig.locale.bg.TreeGridUpdating;
	$.ig.TreeColumnMoving.locale = $.ig.TreeColumnMoving.locale || $.ig.locale.bg.TreeColumnMoving;
	$.ig.TreeColumnFixing.locale = $.ig.TreeColumnFixing.locale || $.ig.locale.bg.TreeColumnFixing;
	$.ig.TreeGridAppendRowsOnDemand.locale = $.ig.TreeGridAppendRowsOnDemand.locale || $.ig.locale.bg.TreeGridAppendRowsOnDemand;
	$.ig.TreeigGridResponsive.locale = $.ig.TreeigGridResponsive.locale || $.ig.locale.bg.TreeigGridResponsive;
	$.ig.TreeigGridMultiColumnHeaders.locale = $.ig.TreeigGridMultiColumnHeaders.locale || $.ig.locale.bg.TreeigGridMultiColumnHeaders;

	$.ig.locale.bg.TreeGridGroupBy = $.extend({}, $.ig.locale.bg.GridGroupBy);
	$.ig.locale.bg.TreeGridHiding = $.extend({}, $.ig.locale.bg.GridHiding);
	$.ig.locale.bg.TreeGridResizing = $.extend({}, $.ig.locale.bg.GridResizing);
	$.ig.locale.bg.TreeGridSelection = $.extend({}, $.ig.locale.bg.GridSelection);
	$.ig.locale.bg.TreeGridSorting = $.extend({}, $.ig.locale.bg.GridSorting);
	$.ig.locale.bg.TreeGridSummaries = $.extend({}, $.ig.locale.bg.GridSummaries);
	$.ig.locale.bg.TreeGridUpdating = $.extend({}, $.ig.locale.bg.GridUpdating);
	$.ig.locale.bg.TreeColumnMoving = $.extend({}, $.ig.locale.bg.ColumnMoving);
	$.ig.locale.bg.TreeColumnFixing = $.extend({}, $.ig.locale.bg.ColumnFixing);
	$.ig.locale.bg.TreeGridAppendRowsOnDemand = $.extend({}, $.ig.locale.bg.GridAppendRowsOnDemand);
	$.ig.locale.bg.TreeigGridResponsive = $.extend({}, $.ig.locale.bg.igGridResponsive);
	$.ig.locale.bg.TreeigGridMultiColumnHeaders = $.extend({}, $.ig.locale.bg.igGridMultiColumnHeaders);
	return $.ig.locale.bg;
}));// REMOVE_FROM_COMBINED_FILES