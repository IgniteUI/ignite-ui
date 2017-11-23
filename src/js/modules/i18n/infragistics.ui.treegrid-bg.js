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
	$.ig.locale.bg = $.ig.locale.bg || {};
	$.ig.TreeGridHiding = $.ig.TreeGridHiding || {};
	$.ig.locale.bg.TreeGridHiding = $.extend({}, $.ig.locale.bg.GridHiding);

	$.ig.TreeGridResizing = $.ig.TreeGridResizing || {};
	$.ig.locale.bg.TreeGridResizing = $.extend({}, $.ig.locale.bg.GridResizing);

	$.ig.TreeGridSelection = $.ig.TreeGridSelection || {};
	$.ig.locale.bg.TreeGridSelection = $.extend({}, $.ig.locale.bg.GridSelection);

	$.ig.TreeGridColumnMoving = $.ig.TreeGridColumnMoving || {};
	$.ig.locale.bg.TreeGridColumnMoving = $.extend({}, $.ig.locale.bg.ColumnMoving);

	$.ig.TreeGridColumnFixing = $.ig.TreeGridColumnFixing || {};
	$.ig.locale.bg.TreeGridColumnFixing = $.extend({}, $.ig.locale.bg.ColumnFixing);

	$.ig.TreeGridMultiColumnHeaders = $.ig.TreeGridMultiColumnHeaders || {};
	$.ig.locale.bg.TreeGridMultiColumnHeaders = $.extend({}, $.ig.locale.bg.igGridMultiColumnHeaders);

	$.ig.TreeGridSorting = $.ig.TreeGridSorting || {};
	$.ig.locale.bg.TreeGridSorting = $.extend({}, $.ig.locale.bg.GridSorting);

	$.ig.TreeGridTooltips = $.ig.TreeGridTooltips || {};
	$.ig.locale.bg.TreeGridTooltips = $.extend({}, $.ig.locale.bg.GridTooltips);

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

	$.ig.TreeGridUpdating = $.ig.TreeGridUpdating || {};
	$.ig.locale.bg.TreeGridUpdating = $.extend({}, $.ig.locale.bg.GridUpdating, {
		addChildButtonLabel: "Добави нов подред"
	});

	$.ig.TreeGrid.locale = $.ig.TreeGrid.locale || $.ig.locale.bg.TreeGrid;
	$.ig.TreeGridHiding.locale = $.ig.TreeGridHiding.locale || $.ig.locale.bg.TreeGridHiding;
	$.ig.TreeGridPaging.locale = $.ig.TreeGridPaging.locale || $.ig.locale.bg.TreeGridPaging;
	$.ig.TreeGridResizing.locale = $.ig.TreeGridResizing.locale || $.ig.locale.bg.TreeGridResizing;
	$.ig.TreeGridSelection.locale = $.ig.TreeGridSelection.locale || $.ig.locale.bg.TreeGridSelection;
	$.ig.TreeGridRowSelectors.locale = $.ig.TreeGridRowSelectors.locale || $.ig.locale.bg.TreeGridRowSelectors;
	$.ig.TreeGridSorting.locale = $.ig.TreeGridSorting.locale || $.ig.locale.bg.TreeGridSorting;
	$.ig.TreeGridColumnMoving.locale = $.ig.TreeGridColumnMoving.locale || $.ig.locale.bg.TreeGridColumnMoving;
	$.ig.TreeGridColumnFixing.locale = $.ig.TreeGridColumnFixing.locale || $.ig.locale.bg.TreeGridColumnFixing;
	$.ig.TreeGridMultiColumnHeaders.locale = $.ig.TreeGridMultiColumnHeaders.locale || $.ig.locale.bg.TreeGridMultiColumnHeaders;
	$.ig.TreeGridFiltering.locale = $.ig.TreeGridFiltering.locale || $.ig.locale.bg.TreeGridFiltering;
	$.ig.TreeGridTooltips.locale = $.ig.TreeGridTooltips.locale || $.ig.locale.bg.TreeGridTooltips;
	$.ig.TreeGridUpdating.locale = $.ig.TreeGridUpdating.locale || $.ig.locale.bg.TreeGridUpdating;

	return $.ig.locale.bg;
}));// REMOVE_FROM_COMBINED_FILES
