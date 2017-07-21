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
	$.ig.locale.ja.TreeGrid = {
				fixedVirtualizationNotSupported: 'RowVirtualization に異なる virtualizationMode 設定を使用してください。virtualizationMode を "continuous" に設定してください。'
		};

		$.ig.TreeGridPaging = $.ig.TreeGridPaging || {};

		$.ig.locale.ja.TreeGridPaging = $.extend({
				contextRowLoadingText: "読み込んでいます",
				contextRowRootText: "ルート",
				columnFixingWithContextRowNotSupported: "ColumnFixing に異なる contextRowMode 設定を使用してください。contextRowMode で ColumnFixing を有効にするために none に設定してください。"
		}, $.ig.locale.ja.GridPaging);

		$.ig.TreeGridFiltering = $.ig.TreeGridFiltering || {};

		$.ig.locale.ja.TreeGridFiltering = $.extend({
				filterSummaryInPagerTemplate: "一致するレコード ${currentPageMatches} / ${totalMatches}"
		}, $.ig.locale.ja.GridFiltering);

		$.ig.TreeGridRowSelectors = $.ig.TreeGridRowSelectors || {};

		$.ig.locale.ja.TreeGridRowSelectors = $.extend({
			    multipleSelectionWithTriStateCheckboxesNotSupported: "複数セクションに他の checkBoxMode 設定を使用してください。checkBoxMode の複数セクションを有効にするために biState に設定してください。"
		}, $.ig.locale.ja.GridRowSelectors);

	$.ig.TreeGridGroupBy.locale = $.extend({}, $.ig.locale.ja.GridGroupBy);
	$.ig.TreeGridHiding.locale = $.extend({}, $.ig.locale.ja.GridHiding);
	$.ig.TreeGridResizing.locale = $.extend({}, $.ig.locale.ja.GridResizing);
	$.ig.TreeGridSelection.locale = $.extend({}, $.ig.locale.ja.GridSelection);
	$.ig.TreeGridSorting.locale = $.extend({}, $.ig.locale.ja.GridSorting);
	$.ig.TreeGridSummaries.locale = $.extend({}, $.ig.locale.ja.GridSummaries);
	$.ig.TreeGridUpdating.locale = $.extend({}, $.ig.locale.ja.GridUpdating);
	$.ig.TreeColumnMoving.locale = $.extend({}, $.ig.locale.ja.ColumnMoving);
	$.ig.TreeColumnFixing.locale = $.extend({}, $.ig.locale.ja.ColumnFixing);
	$.ig.TreeGridAppendRowsOnDemand.locale = $.extend({}, $.ig.locale.ja.GridAppendRowsOnDemand);
	$.ig.TreeigGridResponsive.locale = $.extend({}, $.ig.locale.ja.igGridResponsive);
	$.ig.TreeigGridMultiColumnHeaders.locale = $.extend({}, $.ig.locale.ja.igGridMultiColumnHeaders);

	return $.ig.locale.ja;
}));// REMOVE_FROM_COMBINED_FILES
