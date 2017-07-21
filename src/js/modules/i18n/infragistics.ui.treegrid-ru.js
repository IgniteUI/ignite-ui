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
	$.ig.locale.ru = $.ig.locale.ru || {};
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
	$.ig.locale.ru.TreeGrid = {
			    fixedVirtualizationNotSupported: 'Для RowVirtualization требуется другая установка virtualizationMode. Для virtualizationMode следует задать значение "continuous ".'
		};

		$.ig.TreeGridPaging = $.ig.TreeGridPaging || {};

		$.ig.locale.ru.TreeGridPaging = $.extend({
			    contextRowLoadingText: "Загрузка...",
				contextRowRootText: "Корень",
				columnFixingWithContextRowNotSupported: 'Для ColumnFixing требуется другая установка contextRowMode. Для contextRowMode следует задать значение "none", чтобы включить ColumnFixing.'
		}, $.ig.locale.ru.GridPaging);

		$.ig.TreeGridFiltering = $.ig.TreeGridFiltering || {};

		$.ig.locale.ru.TreeGridFiltering = $.extend({
			    filterSummaryInPagerTemplate: "${currentPageMatches} из ${totalMatches} соответствующих записей"
		}, $.ig.locale.ru.GridFiltering);

		$.ig.TreeGridRowSelectors = $.ig.TreeGridRowSelectors || {};

		$.ig.locale.ru.TreeGridRowSelectors = $.extend({
			    multipleSelectionWithTriStateCheckboxesNotSupported: "Для выбора нескольких элементов требуется другая установка checkBoxMode. Для checkBoxMode следует задать значение biState, чтобы включить функцию выбора нескольких элементов."
		}, $.ig.locale.ru.GridRowSelectors);

	$.ig.TreeGridGroupBy.locale = $.extend({}, $.ig.locale.ru.GridGroupBy);
	$.ig.TreeGridHiding.locale = $.extend({}, $.ig.locale.ru.GridHiding);
	$.ig.TreeGridResizing.locale = $.extend({}, $.ig.locale.ru.GridResizing);
	$.ig.TreeGridSelection.locale = $.extend({}, $.ig.locale.ru.GridSelection);
	$.ig.TreeGridSorting.locale = $.extend({}, $.ig.locale.ru.GridSorting);
	$.ig.TreeGridSummaries.locale = $.extend({}, $.ig.locale.ru.GridSummaries);
	$.ig.TreeGridUpdating.locale = $.extend({}, $.ig.locale.ru.GridUpdating);
	$.ig.TreeColumnMoving.locale = $.extend({}, $.ig.locale.ru.ColumnMoving);
	$.ig.TreeColumnFixing.locale = $.extend({}, $.ig.locale.ru.ColumnFixing);
	$.ig.TreeGridAppendRowsOnDemand.locale = $.extend({}, $.ig.locale.ru.GridAppendRowsOnDemand);
	$.ig.TreeigGridResponsive.locale = $.extend({}, $.ig.locale.ru.igGridResponsive);
	$.ig.TreeigGridMultiColumnHeaders.locale = $.extend({}, $.ig.locale.ru.igGridMultiColumnHeaders);

	return $.ig.locale.ru;
}));// REMOVE_FROM_COMBINED_FILES