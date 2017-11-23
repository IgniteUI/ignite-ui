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
	$.ig.locale.ru = $.ig.locale.ru || {};
	$.ig.TreeGridHiding = $.ig.TreeGridHiding || {};
	$.ig.locale.ru.TreeGridHiding = $.extend({}, $.ig.locale.ru.GridHiding);

	$.ig.TreeGridResizing = $.ig.TreeGridResizing || {};
	$.ig.locale.ru.TreeGridResizing = $.extend({}, $.ig.locale.ru.GridResizing);

	$.ig.TreeGridSelection = $.ig.TreeGridSelection || {};
	$.ig.locale.ru.TreeGridSelection = $.extend({}, $.ig.locale.ru.GridSelection);

	$.ig.TreeGridColumnMoving = $.ig.TreeGridColumnMoving || {};
	$.ig.locale.ru.TreeGridColumnMoving = $.extend({}, $.ig.locale.ru.ColumnMoving);

	$.ig.TreeGridColumnFixing = $.ig.TreeGridColumnFixing || {};
	$.ig.locale.ru.TreeGridColumnFixing = $.extend({}, $.ig.locale.ru.ColumnFixing);

	$.ig.TreeGridMultiColumnHeaders = $.ig.TreeGridMultiColumnHeaders || {};
	$.ig.locale.ru.TreeGridMultiColumnHeaders = $.extend({}, $.ig.locale.ru.igGridMultiColumnHeaders);

	$.ig.TreeGridSorting = $.ig.TreeGridSorting || {};
	$.ig.locale.ru.TreeGridSorting = $.extend({}, $.ig.locale.ru.GridSorting);

	$.ig.TreeGridTooltips = $.ig.TreeGridTooltips || {};
	$.ig.locale.ru.TreeGridTooltips = $.extend({}, $.ig.locale.ru.GridTooltips);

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

	$.ig.TreeGridUpdating = $.ig.TreeGridUpdating || {};
	$.ig.locale.ru.TreeGridUpdating = $.extend({}, $.ig.locale.ru.GridUpdating, {
		addChildButtonLabel: "Добавьте дочернюю строку"
	});

	$.ig.TreeGrid.locale = $.ig.TreeGrid.locale || $.ig.locale.ru.TreeGrid;
	$.ig.TreeGridHiding.locale = $.ig.TreeGridHiding.locale || $.ig.locale.ru.TreeGridHiding;
	$.ig.TreeGridPaging.locale = $.ig.TreeGridPaging.locale || $.ig.locale.ru.TreeGridPaging;
	$.ig.TreeGridResizing.locale = $.ig.TreeGridResizing.locale || $.ig.locale.ru.TreeGridResizing;
	$.ig.TreeGridSelection.locale = $.ig.TreeGridSelection.locale || $.ig.locale.ru.TreeGridSelection;
	$.ig.TreeGridRowSelectors.locale = $.ig.TreeGridRowSelectors.locale || $.ig.locale.ru.TreeGridRowSelectors;
	$.ig.TreeGridSorting.locale = $.ig.TreeGridSorting.locale || $.ig.locale.ru.TreeGridSorting;
	$.ig.TreeGridColumnMoving.locale = $.ig.TreeGridColumnMoving.locale || $.ig.locale.ru.TreeGridColumnMoving;
	$.ig.TreeGridColumnFixing.locale = $.ig.TreeGridColumnFixing.locale || $.ig.locale.ru.TreeGridColumnFixing;
	$.ig.TreeGridMultiColumnHeaders.locale = $.ig.TreeGridMultiColumnHeaders.locale || $.ig.locale.ru.TreeGridMultiColumnHeaders;
	$.ig.TreeGridFiltering.locale = $.ig.TreeGridFiltering.locale || $.ig.locale.ru.TreeGridFiltering;
	$.ig.TreeGridTooltips.locale = $.ig.TreeGridTooltips.locale || $.ig.locale.ru.TreeGridTooltips;
	$.ig.TreeGridUpdating.locale = $.ig.TreeGridUpdating.locale || $.ig.locale.ru.TreeGridUpdating;


	return $.ig.locale.ru;
}));// REMOVE_FROM_COMBINED_FILES