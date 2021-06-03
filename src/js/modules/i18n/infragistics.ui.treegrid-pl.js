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
	$.ig.locale.pl = $.ig.locale.pl || {};
	$.ig.TreeGridHiding = $.ig.TreeGridHiding || {};
	$.ig.locale.pl.TreeGridHiding = $.extend({}, $.ig.locale.pl.GridHiding);

	$.ig.TreeGridResizing = $.ig.TreeGridResizing || {};
	$.ig.locale.pl.TreeGridResizing = $.extend({}, $.ig.locale.pl.GridResizing);

	$.ig.TreeGridSelection = $.ig.TreeGridSelection || {};
	$.ig.locale.pl.TreeGridSelection = $.extend({}, $.ig.locale.pl.GridSelection);

	$.ig.TreeGridColumnMoving = $.ig.TreeGridColumnMoving || {};
	$.ig.locale.pl.TreeGridColumnMoving = $.extend({}, $.ig.locale.pl.ColumnMoving);

	$.ig.TreeGridColumnFixing = $.ig.TreeGridColumnFixing || {};
	$.ig.locale.pl.TreeGridColumnFixing = $.extend({}, $.ig.locale.pl.ColumnFixing);
	
	
	$.ig.TreeGridMultiColumnHeaders = $.ig.TreeGridMultiColumnHeaders || {};
	$.ig.locale.pl.TreeGridMultiColumnHeaders = $.extend({}, $.ig.locale.pl.GridMultiColumnHeaders);

	$.ig.TreeGridSorting = $.ig.TreeGridSorting || {};
	$.ig.locale.pl.TreeGridSorting = $.extend({}, $.ig.locale.pl.GridSorting);

	$.ig.TreeGridTooltips = $.ig.TreeGridTooltips || {};
	$.ig.locale.pl.TreeGridTooltips = $.extend({}, $.ig.locale.pl.GridTooltips);

	$.ig.TreeGrid = $.ig.TreeGrid || {};
	$.ig.locale.pl.TreeGrid = $.extend({}, $.ig.locale.pl.Grid, {
		fixedVirtualizationNotSupported: "Wirtualizacja wierszy wymaga innego ustawienia virtualizationMode. Element virtualizationMode powinien być ustawiony na 'continuous'."
	});

	$.ig.TreeGridPaging = $.ig.TreeGridPaging || {};
	$.ig.locale.pl.TreeGridPaging =$.extend({}, $.ig.locale.pl.GridPaging, {
		contextRowLoadingText: "Ładowanie...",
		contextRowRootText: "Katalog główny",
		columnFixingWithContextRowNotSupported: "Blokowanie kolumn wymaga innego ustawienia contextRowMode. Aby umożliwić blokowanie kolumn, tryb ContextRowMode należy ustawić na 'none'."
	});

	$.ig.TreeGridFiltering = $.ig.TreeGridFiltering || {};
	$.ig.locale.pl.TreeGridFiltering = $.extend({}, $.ig.locale.pl.GridFiltering, {
		filterSummaryInPagerTemplate: "Pasujące rekordy: ${currentPageMatches} z ${totalMatches}"
	});

	$.ig.TreeGridRowSelectors = $.ig.TreeGridRowSelectors || {};
	$.ig.locale.pl.TreeGridRowSelectors = $.extend({}, $.ig.locale.pl.GridRowSelectors, {
		multipleSelectionWithTriStateCheckboxesNotSupported: "Wybór wielokrotny wybór wymaga innego ustawienia checkBoxMode. Aby umożliwić wielokrotny wybór, checkBoxMode należy ustawić na 'biState'."
	});

	$.ig.TreeGridUpdating = $.ig.TreeGridUpdating || {};
	$.ig.locale.pl.TreeGridUpdating = $.extend({}, $.ig.locale.pl.GridUpdating, {
		addChildButtonLabel: "Dodaj wiersz podrzędny"
	});

	$.ig.TreeGrid.locale = $.ig.TreeGrid.locale || $.ig.locale.pl.TreeGrid;
	$.ig.TreeGridHiding.locale = $.ig.TreeGridHiding.locale || $.ig.locale.pl.TreeGridHiding;
	$.ig.TreeGridPaging.locale = $.ig.TreeGridPaging.locale || $.ig.locale.pl.TreeGridPaging;
	$.ig.TreeGridResizing.locale = $.ig.TreeGridResizing.locale || $.ig.locale.pl.TreeGridResizing;
	$.ig.TreeGridSelection.locale = $.ig.TreeGridSelection.locale || $.ig.locale.pl.TreeGridSelection;
	$.ig.TreeGridRowSelectors.locale = $.ig.TreeGridRowSelectors.locale || $.ig.locale.pl.TreeGridRowSelectors;
	$.ig.TreeGridSorting.locale = $.ig.TreeGridSorting.locale || $.ig.locale.pl.TreeGridSorting;
	$.ig.TreeGridColumnMoving.locale = $.ig.TreeGridColumnMoving.locale || $.ig.locale.pl.TreeGridColumnMoving;
	$.ig.TreeGridColumnFixing.locale = $.ig.TreeGridColumnFixing.locale || $.ig.locale.pl.TreeGridColumnFixing;
	$.ig.TreeGridMultiColumnHeaders.locale = $.ig.TreeGridMultiColumnHeaders.locale || $.ig.locale.pl.TreeGridMultiColumnHeaders;
	$.ig.TreeGridFiltering.locale = $.ig.TreeGridFiltering.locale || $.ig.locale.pl.TreeGridFiltering;
	$.ig.TreeGridTooltips.locale = $.ig.TreeGridTooltips.locale || $.ig.locale.pl.TreeGridTooltips;
	$.ig.TreeGridUpdating.locale = $.ig.TreeGridUpdating.locale || $.ig.locale.pl.TreeGridUpdating;

	return $.ig.locale.pl;
}));// REMOVE_FROM_COMBINED_FILES
