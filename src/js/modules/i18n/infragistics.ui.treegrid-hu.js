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
	$.ig.locale.hu = $.ig.locale.hu || {};
	$.ig.TreeGridHiding = $.ig.TreeGridHiding || {};
	$.ig.locale.hu.TreeGridHiding = $.extend({}, $.ig.locale.hu.GridHiding);

	$.ig.TreeGridResizing = $.ig.TreeGridResizing || {};
	$.ig.locale.hu.TreeGridResizing = $.extend({}, $.ig.locale.hu.GridResizing);

	$.ig.TreeGridSelection = $.ig.TreeGridSelection || {};
	$.ig.locale.hu.TreeGridSelection = $.extend({}, $.ig.locale.hu.GridSelection);

	$.ig.TreeGridColumnMoving = $.ig.TreeGridColumnMoving || {};
	$.ig.locale.hu.TreeGridColumnMoving = $.extend({}, $.ig.locale.hu.ColumnMoving);

	$.ig.TreeGridColumnFixing = $.ig.TreeGridColumnFixing || {};
	$.ig.locale.hu.TreeGridColumnFixing = $.extend({}, $.ig.locale.hu.ColumnFixing);
	
	
	$.ig.TreeGridMultiColumnHeaders = $.ig.TreeGridMultiColumnHeaders || {};
	$.ig.locale.hu.TreeGridMultiColumnHeaders = $.extend({}, $.ig.locale.hu.GridMultiColumnHeaders);

	$.ig.TreeGridSorting = $.ig.TreeGridSorting || {};
	$.ig.locale.hu.TreeGridSorting = $.extend({}, $.ig.locale.hu.GridSorting);

	$.ig.TreeGridTooltips = $.ig.TreeGridTooltips || {};
	$.ig.locale.hu.TreeGridTooltips = $.extend({}, $.ig.locale.hu.GridTooltips);

	$.ig.TreeGrid = $.ig.TreeGrid || {};
	$.ig.locale.hu.TreeGrid = $.extend({}, $.ig.locale.hu.Grid, {
		fixedVirtualizationNotSupported: "A sor virtualizálásához egy másik virtualizationMode beállítása szükséges. A virtualizationMode értékét 'continuous' értékre kell beállítani."
	});

	$.ig.TreeGridPaging = $.ig.TreeGridPaging || {};
	$.ig.locale.hu.TreeGridPaging =$.extend({}, $.ig.locale.hu.GridPaging, {
		contextRowLoadingText: "Betöltés...",
		contextRowRootText: "Gyökér",
		columnFixingWithContextRowNotSupported: "Az oszlopok rögzítéséhez más contextRowMode beállítás szükséges. Az contextRowMode értékét 'none' értékre kell állítani ahhoz, hogy az oszlopok rögzítése engedélyezve legyen."
	});

	$.ig.TreeGridFiltering = $.ig.TreeGridFiltering || {};
	$.ig.locale.hu.TreeGridFiltering = $.extend({}, $.ig.locale.hu.GridFiltering, {
		filterSummaryInPagerTemplate: "${currentPageMatches}. találat, összesen: ${totalMatches}"
	});

	$.ig.TreeGridRowSelectors = $.ig.TreeGridRowSelectors || {};
	$.ig.locale.hu.TreeGridRowSelectors = $.extend({}, $.ig.locale.hu.GridRowSelectors, {
		multipleSelectionWithTriStateCheckboxesNotSupported: "A többszörös kijelöléshez más checkBoxMode beállítás szükséges. A checkBoxMode értékét 'biState' értékre kell állítani ahhoz, hogy a többszörös kijelölés engedélyezve legyen."
	});

	$.ig.TreeGridUpdating = $.ig.TreeGridUpdating || {};
	$.ig.locale.hu.TreeGridUpdating = $.extend({}, $.ig.locale.hu.GridUpdating, {
		addChildButtonLabel: "Gyermeksor hozzáadása"
	});

	$.ig.TreeGrid.locale = $.ig.TreeGrid.locale || $.ig.locale.hu.TreeGrid;
	$.ig.TreeGridHiding.locale = $.ig.TreeGridHiding.locale || $.ig.locale.hu.TreeGridHiding;
	$.ig.TreeGridPaging.locale = $.ig.TreeGridPaging.locale || $.ig.locale.hu.TreeGridPaging;
	$.ig.TreeGridResizing.locale = $.ig.TreeGridResizing.locale || $.ig.locale.hu.TreeGridResizing;
	$.ig.TreeGridSelection.locale = $.ig.TreeGridSelection.locale || $.ig.locale.hu.TreeGridSelection;
	$.ig.TreeGridRowSelectors.locale = $.ig.TreeGridRowSelectors.locale || $.ig.locale.hu.TreeGridRowSelectors;
	$.ig.TreeGridSorting.locale = $.ig.TreeGridSorting.locale || $.ig.locale.hu.TreeGridSorting;
	$.ig.TreeGridColumnMoving.locale = $.ig.TreeGridColumnMoving.locale || $.ig.locale.hu.TreeGridColumnMoving;
	$.ig.TreeGridColumnFixing.locale = $.ig.TreeGridColumnFixing.locale || $.ig.locale.hu.TreeGridColumnFixing;
	$.ig.TreeGridMultiColumnHeaders.locale = $.ig.TreeGridMultiColumnHeaders.locale || $.ig.locale.hu.TreeGridMultiColumnHeaders;
	$.ig.TreeGridFiltering.locale = $.ig.TreeGridFiltering.locale || $.ig.locale.hu.TreeGridFiltering;
	$.ig.TreeGridTooltips.locale = $.ig.TreeGridTooltips.locale || $.ig.locale.hu.TreeGridTooltips;
	$.ig.TreeGridUpdating.locale = $.ig.TreeGridUpdating.locale || $.ig.locale.hu.TreeGridUpdating;

	return $.ig.locale.hu;
}));// REMOVE_FROM_COMBINED_FILES
