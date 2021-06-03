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
	$.ig.locale.ro = $.ig.locale.ro || {};
	$.ig.TreeGridHiding = $.ig.TreeGridHiding || {};
	$.ig.locale.ro.TreeGridHiding = $.extend({}, $.ig.locale.ro.GridHiding);

	$.ig.TreeGridResizing = $.ig.TreeGridResizing || {};
	$.ig.locale.ro.TreeGridResizing = $.extend({}, $.ig.locale.ro.GridResizing);

	$.ig.TreeGridSelection = $.ig.TreeGridSelection || {};
	$.ig.locale.ro.TreeGridSelection = $.extend({}, $.ig.locale.ro.GridSelection);

	$.ig.TreeGridColumnMoving = $.ig.TreeGridColumnMoving || {};
	$.ig.locale.ro.TreeGridColumnMoving = $.extend({}, $.ig.locale.ro.ColumnMoving);

	$.ig.TreeGridColumnFixing = $.ig.TreeGridColumnFixing || {};
	$.ig.locale.ro.TreeGridColumnFixing = $.extend({}, $.ig.locale.ro.ColumnFixing);
	
	
	$.ig.TreeGridMultiColumnHeaders = $.ig.TreeGridMultiColumnHeaders || {};
	$.ig.locale.ro.TreeGridMultiColumnHeaders = $.extend({}, $.ig.locale.ro.GridMultiColumnHeaders);

	$.ig.TreeGridSorting = $.ig.TreeGridSorting || {};
	$.ig.locale.ro.TreeGridSorting = $.extend({}, $.ig.locale.ro.GridSorting);

	$.ig.TreeGridTooltips = $.ig.TreeGridTooltips || {};
	$.ig.locale.ro.TreeGridTooltips = $.extend({}, $.ig.locale.ro.GridTooltips);

	$.ig.TreeGrid = $.ig.TreeGrid || {};
	$.ig.locale.ro.TreeGrid = $.extend({}, $.ig.locale.ro.Grid, {
		fixedVirtualizationNotSupported: "Virtualizarea pe rând necesită o setare diferită a modului de virtualizare. VirtualizationMode trebuie setat la 'continuous'."
	});

	$.ig.TreeGridPaging = $.ig.TreeGridPaging || {};
	$.ig.locale.ro.TreeGridPaging =$.extend({}, $.ig.locale.ro.GridPaging, {
		contextRowLoadingText: "Se încarcă...",
		contextRowRootText: "Rădăcină",
		columnFixingWithContextRowNotSupported: "Fixarea coloanei necesită o altă setare contextRowMode. contextRowMode trebuie setat la 'none' pentru a permite fixarea coloanei."
	});

	$.ig.TreeGridFiltering = $.ig.TreeGridFiltering || {};
	$.ig.locale.ro.TreeGridFiltering = $.extend({}, $.ig.locale.ro.GridFiltering, {
		filterSummaryInPagerTemplate: "$ {currentPageMatches} din $ {totalMatches} înregistrări de potrivire"
	});

	$.ig.TreeGridRowSelectors = $.ig.TreeGridRowSelectors || {};
	$.ig.locale.ro.TreeGridRowSelectors = $.extend({}, $.ig.locale.ro.GridRowSelectors, {
		multipleSelectionWithTriStateCheckboxesNotSupported: "Selecția multiplă necesită o setare de checkBoxMode diferită. checkBoxMode trebuie setat la biState pentru a permite selectarea multiplă."
	});

	$.ig.TreeGridUpdating = $.ig.TreeGridUpdating || {};
	$.ig.locale.ro.TreeGridUpdating = $.extend({}, $.ig.locale.ro.GridUpdating, {
		addChildButtonLabel: "Adăugați un rând copil"
	});

	$.ig.TreeGrid.locale = $.ig.TreeGrid.locale || $.ig.locale.ro.TreeGrid;
	$.ig.TreeGridHiding.locale = $.ig.TreeGridHiding.locale || $.ig.locale.ro.TreeGridHiding;
	$.ig.TreeGridPaging.locale = $.ig.TreeGridPaging.locale || $.ig.locale.ro.TreeGridPaging;
	$.ig.TreeGridResizing.locale = $.ig.TreeGridResizing.locale || $.ig.locale.ro.TreeGridResizing;
	$.ig.TreeGridSelection.locale = $.ig.TreeGridSelection.locale || $.ig.locale.ro.TreeGridSelection;
	$.ig.TreeGridRowSelectors.locale = $.ig.TreeGridRowSelectors.locale || $.ig.locale.ro.TreeGridRowSelectors;
	$.ig.TreeGridSorting.locale = $.ig.TreeGridSorting.locale || $.ig.locale.ro.TreeGridSorting;
	$.ig.TreeGridColumnMoving.locale = $.ig.TreeGridColumnMoving.locale || $.ig.locale.ro.TreeGridColumnMoving;
	$.ig.TreeGridColumnFixing.locale = $.ig.TreeGridColumnFixing.locale || $.ig.locale.ro.TreeGridColumnFixing;
	$.ig.TreeGridMultiColumnHeaders.locale = $.ig.TreeGridMultiColumnHeaders.locale || $.ig.locale.ro.TreeGridMultiColumnHeaders;
	$.ig.TreeGridFiltering.locale = $.ig.TreeGridFiltering.locale || $.ig.locale.ro.TreeGridFiltering;
	$.ig.TreeGridTooltips.locale = $.ig.TreeGridTooltips.locale || $.ig.locale.ro.TreeGridTooltips;
	$.ig.TreeGridUpdating.locale = $.ig.TreeGridUpdating.locale || $.ig.locale.ro.TreeGridUpdating;

	return $.ig.locale.ro;
}));// REMOVE_FROM_COMBINED_FILES
