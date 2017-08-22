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
	$.ig.locale.ja = $.ig.locale.ja || {};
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
	$.ig.locale.ja.TreeGrid = $.extend({}, $.ig.locale.ja.Grid, {
		fixedVirtualizationNotSupported: 'RowVirtualization に異なる virtualizationMode 設定を使用してください。virtualizationMode を "continuous" に設定してください。'
	});

	$.ig.TreeGridPaging = $.ig.TreeGridPaging || {};

	$.ig.locale.ja.TreeGridPaging = $.extend({}, $.ig.locale.ja.GridPaging, {
		contextRowLoadingText: "読み込んでいます",
		contextRowRootText: "ルート",
		columnFixingWithContextRowNotSupported: "ColumnFixing に異なる contextRowMode 設定を使用してください。contextRowMode で ColumnFixing を有効にするために none に設定してください。"
	});

	$.ig.TreeGridFiltering = $.ig.TreeGridFiltering || {};

	$.ig.locale.ja.TreeGridFiltering = $.extend({}, $.ig.locale.ja.GridFiltering, {
		filterSummaryInPagerTemplate: "一致するレコード ${currentPageMatches} / ${totalMatches}"
	});

	$.ig.TreeGridRowSelectors = $.ig.TreeGridRowSelectors || {};

	$.ig.locale.ja.TreeGridRowSelectors = $.extend({}, $.ig.locale.ja.GridRowSelectors, {
		multipleSelectionWithTriStateCheckboxesNotSupported: "複数セクションに他の checkBoxMode 設定を使用してください。checkBoxMode の複数セクションを有効にするために biState に設定してください。"
	});

	$.ig.TreeGrid.locale = $.ig.TreeGrid.locale || $.ig.locale.ja.TreeGrid;
	
	$.ig.TreeGridGroupBy.locale = $.ig.TreeGridGroupBy.locale || $.ig.locale.ja.TreeGridGroupBy;
	$.ig.TreeGridHiding.locale = $.ig.TreeGridHiding.locale || $.ig.locale.ja.TreeGridHiding;
	$.ig.TreeGridResizing.locale = $.ig.TreeGridResizing.locale || $.ig.locale.ja.TreeGridResizing;
	$.ig.TreeGridSelection.locale = $.ig.TreeGridSelection.locale || $.ig.locale.ja.TreeGridSelection;
	$.ig.TreeGridSorting.locale = $.ig.TreeGridSorting.locale || $.ig.locale.ja.TreeGridSorting;
	$.ig.TreeGridSummaries.locale = $.ig.TreeGridSummaries.locale || $.ig.locale.ja.TreeGridSummaries;
	$.ig.TreeGridUpdating.locale = $.ig.TreeGridUpdating.locale || $.ig.locale.ja.TreeGridUpdating;
	$.ig.TreeColumnMoving.locale = $.ig.TreeColumnMoving.locale || $.ig.locale.ja.TreeColumnMoving;
	$.ig.TreeColumnFixing.locale = $.ig.TreeColumnFixing.locale || $.ig.locale.ja.TreeColumnFixing;
	$.ig.TreeGridAppendRowsOnDemand.locale = $.ig.TreeGridAppendRowsOnDemand.locale || $.ig.locale.ja.TreeGridAppendRowsOnDemand;
	$.ig.TreeigGridResponsive.locale = $.ig.TreeigGridResponsive.locale || $.ig.locale.ja.TreeigGridResponsive;
	$.ig.TreeigGridMultiColumnHeaders.locale = $.ig.TreeigGridMultiColumnHeaders.locale || $.ig.locale.ja.TreeigGridMultiColumnHeaders;

	$.ig.locale.ja.TreeGridGroupBy = $.extend({}, $.ig.locale.ja.GridGroupBy);
	$.ig.locale.ja.TreeGridHiding = $.extend({}, $.ig.locale.ja.GridHiding);
	$.ig.locale.ja.TreeGridResizing = $.extend({}, $.ig.locale.ja.GridResizing);
	$.ig.locale.ja.TreeGridSelection = $.extend({}, $.ig.locale.ja.GridSelection);
	$.ig.locale.ja.TreeGridSorting = $.extend({}, $.ig.locale.ja.GridSorting);
	$.ig.locale.ja.TreeGridSummaries = $.extend({}, $.ig.locale.ja.GridSummaries);
	$.ig.locale.ja.TreeGridUpdating = $.extend({}, $.ig.locale.ja.GridUpdating);
	$.ig.locale.ja.TreeColumnMoving = $.extend({}, $.ig.locale.ja.ColumnMoving);
	$.ig.locale.ja.TreeColumnFixing = $.extend({}, $.ig.locale.ja.ColumnFixing);
	$.ig.locale.ja.TreeGridAppendRowsOnDemand = $.extend({}, $.ig.locale.ja.GridAppendRowsOnDemand);
	$.ig.locale.ja.TreeigGridResponsive = $.extend({}, $.ig.locale.ja.igGridResponsive);
	$.ig.locale.ja.TreeigGridMultiColumnHeaders = $.extend({}, $.ig.locale.ja.igGridMultiColumnHeaders);
	return $.ig.locale.ja;
}));// REMOVE_FROM_COMBINED_FILES
