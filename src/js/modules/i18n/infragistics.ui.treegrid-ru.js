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
	$.ig.locale.ru.TreeGrid = $.extend({}, $.ig.locale.ru.Grid, {
		fixedVirtualizationNotSupported: 'Для RowVirtualization требуется другая установка virtualizationMode. Для virtualizationMode следует задать значение "continuous ".'
	});

	$.ig.TreeGridPaging = $.ig.TreeGridPaging || {};

	$.ig.locale.ru.TreeGridPaging = $.extend({}, $.ig.locale.ru.GridPaging, {
		contextRowLoadingText: "Загрузка...",
		contextRowRootText: "Корень",
		columnFixingWithContextRowNotSupported: 'Для ColumnFixing требуется другая установка contextRowMode. Для contextRowMode следует задать значение "none", чтобы включить ColumnFixing.'
	});

	$.ig.TreeGridFiltering = $.ig.TreeGridFiltering || {};

	$.ig.locale.ru.TreeGridFiltering = $.extend({}, $.ig.locale.ru.GridFiltering, {
		filterSummaryInPagerTemplate: "${currentPageMatches} из ${totalMatches} соответствующих записей"
	});

	$.ig.TreeGridRowSelectors = $.ig.TreeGridRowSelectors || {};

	$.ig.locale.ru.TreeGridRowSelectors = $.extend({}, $.ig.locale.ru.GridRowSelectors, {
		multipleSelectionWithTriStateCheckboxesNotSupported: "Для выбора нескольких элементов требуется другая установка checkBoxMode. Для checkBoxMode следует задать значение biState, чтобы включить функцию выбора нескольких элементов."
	});

	$.ig.TreeGrid.locale = $.ig.TreeGrid.locale || $.ig.locale.ru.TreeGrid;
	
	$.ig.TreeGridGroupBy.locale = $.ig.TreeGridGroupBy.locale || $.ig.locale.ru.TreeGridGroupBy;
	$.ig.TreeGridHiding.locale = $.ig.TreeGridHiding.locale || $.ig.locale.ru.TreeGridHiding;
	$.ig.TreeGridResizing.locale = $.ig.TreeGridResizing.locale || $.ig.locale.ru.TreeGridResizing;
	$.ig.TreeGridSelection.locale = $.ig.TreeGridSelection.locale || $.ig.locale.ru.TreeGridSelection;
	$.ig.TreeGridSorting.locale = $.ig.TreeGridSorting.locale || $.ig.locale.ru.TreeGridSorting;
	$.ig.TreeGridSummaries.locale = $.ig.TreeGridSummaries.locale || $.ig.locale.ru.TreeGridSummaries;
	$.ig.TreeGridUpdating.locale = $.ig.TreeGridUpdating.locale || $.ig.locale.ru.TreeGridUpdating;
	$.ig.TreeColumnMoving.locale = $.ig.TreeColumnMoving.locale || $.ig.locale.ru.TreeColumnMoving;
	$.ig.TreeColumnFixing.locale = $.ig.TreeColumnFixing.locale || $.ig.locale.ru.TreeColumnFixing;
	$.ig.TreeGridAppendRowsOnDemand.locale = $.ig.TreeGridAppendRowsOnDemand.locale || $.ig.locale.ru.TreeGridAppendRowsOnDemand;
	$.ig.TreeigGridResponsive.locale = $.ig.TreeigGridResponsive.locale || $.ig.locale.ru.TreeigGridResponsive;
	$.ig.TreeigGridMultiColumnHeaders.locale = $.ig.TreeigGridMultiColumnHeaders.locale || $.ig.locale.ru.TreeigGridMultiColumnHeaders;

	$.ig.locale.ru.TreeGridGroupBy = $.extend({}, $.ig.locale.ru.GridGroupBy);
	$.ig.locale.ru.TreeGridHiding = $.extend({}, $.ig.locale.ru.GridHiding);
	$.ig.locale.ru.TreeGridResizing = $.extend({}, $.ig.locale.ru.GridResizing);
	$.ig.locale.ru.TreeGridSelection = $.extend({}, $.ig.locale.ru.GridSelection);
	$.ig.locale.ru.TreeGridSorting = $.extend({}, $.ig.locale.ru.GridSorting);
	$.ig.locale.ru.TreeGridSummaries = $.extend({}, $.ig.locale.ru.GridSummaries);
	$.ig.locale.ru.TreeGridUpdating = $.extend({}, $.ig.locale.ru.GridUpdating);
	$.ig.locale.ru.TreeColumnMoving = $.extend({}, $.ig.locale.ru.ColumnMoving);
	$.ig.locale.ru.TreeColumnFixing = $.extend({}, $.ig.locale.ru.ColumnFixing);
	$.ig.locale.ru.TreeGridAppendRowsOnDemand = $.extend({}, $.ig.locale.ru.GridAppendRowsOnDemand);
	$.ig.locale.ru.TreeigGridResponsive = $.extend({}, $.ig.locale.ru.igGridResponsive);
	$.ig.locale.ru.TreeigGridMultiColumnHeaders = $.extend({}, $.ig.locale.ru.igGridMultiColumnHeaders);
	return $.ig.locale.ru;
}));// REMOVE_FROM_COMBINED_FILES