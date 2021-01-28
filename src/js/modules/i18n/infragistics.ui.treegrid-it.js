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
	$.ig.locale.it = $.ig.locale.it || {};
	$.ig.TreeGridHiding = $.ig.TreeGridHiding || {};
	$.ig.locale.it.TreeGridHiding = $.extend({}, $.ig.locale.it.GridHiding);

	$.ig.TreeGridResizing = $.ig.TreeGridResizing || {};
	$.ig.locale.it.TreeGridResizing = $.extend({}, $.ig.locale.it.GridResizing);

	$.ig.TreeGridSelection = $.ig.TreeGridSelection || {};
	$.ig.locale.it.TreeGridSelection = $.extend({}, $.ig.locale.it.GridSelection);

	$.ig.TreeGridColumnMoving = $.ig.TreeGridColumnMoving || {};
	$.ig.locale.it.TreeGridColumnMoving = $.extend({}, $.ig.locale.it.ColumnMoving);

	$.ig.TreeGridColumnFixing = $.ig.TreeGridColumnFixing || {};
	$.ig.locale.it.TreeGridColumnFixing = $.extend({}, $.ig.locale.it.ColumnFixing);
	
	
	$.ig.TreeGridMultiColumnHeaders = $.ig.TreeGridMultiColumnHeaders || {};
	$.ig.locale.it.TreeGridMultiColumnHeaders = $.extend({}, $.ig.locale.it.GridMultiColumnHeaders);

	$.ig.TreeGridSorting = $.ig.TreeGridSorting || {};
	$.ig.locale.it.TreeGridSorting = $.extend({}, $.ig.locale.it.GridSorting);

	$.ig.TreeGridTooltips = $.ig.TreeGridTooltips || {};
	$.ig.locale.it.TreeGridTooltips = $.extend({}, $.ig.locale.it.GridTooltips);

	$.ig.TreeGrid = $.ig.TreeGrid || {};
	$.ig.locale.it.TreeGrid = $.extend({}, $.ig.locale.it.Grid, {
		fixedVirtualizationNotSupported: "Row Virtualization richiede un'impostazione virtualizationMode diversa. virtualizationMode deve essere impostato su 'continuous'."
	});

	$.ig.TreeGridPaging = $.ig.TreeGridPaging || {};
	$.ig.locale.it.TreeGridPaging =$.extend({}, $.ig.locale.it.GridPaging, {
		contextRowLoadingText: "Caricamento in corso...",
		contextRowRootText: "Root",
		columnFixingWithContextRowNotSupported: "La correzione delle colonne richiede un'impostazione contextRowMode diversa. contextRowMode deve essere impostato su 'none' per abilitare il fissaggio delle colonne."
	});

	$.ig.TreeGridFiltering = $.ig.TreeGridFiltering || {};
	$.ig.locale.it.TreeGridFiltering = $.extend({}, $.ig.locale.it.GridFiltering, {
		filterSummaryInPagerTemplate: "${currentPageMatches} di ${totalMatches} record corrispondenti"
	});

	$.ig.TreeGridRowSelectors = $.ig.TreeGridRowSelectors || {};
	$.ig.locale.it.TreeGridRowSelectors = $.extend({}, $.ig.locale.it.GridRowSelectors, {
		multipleSelectionWithTriStateCheckboxesNotSupported: "La selezione multipla richiede un'impostazione checkBoxMode diversa. checkBoxMode deve essere impostato su biState per abilitare la selezione multipla."
	});

	$.ig.TreeGridUpdating = $.ig.TreeGridUpdating || {};
	$.ig.locale.it.TreeGridUpdating = $.extend({}, $.ig.locale.it.GridUpdating, {
		addChildButtonLabel: "Aggiungi una riga figlio"
	});

	$.ig.TreeGrid.locale = $.ig.TreeGrid.locale || $.ig.locale.it.TreeGrid;
	$.ig.TreeGridHiding.locale = $.ig.TreeGridHiding.locale || $.ig.locale.it.TreeGridHiding;
	$.ig.TreeGridPaging.locale = $.ig.TreeGridPaging.locale || $.ig.locale.it.TreeGridPaging;
	$.ig.TreeGridResizing.locale = $.ig.TreeGridResizing.locale || $.ig.locale.it.TreeGridResizing;
	$.ig.TreeGridSelection.locale = $.ig.TreeGridSelection.locale || $.ig.locale.it.TreeGridSelection;
	$.ig.TreeGridRowSelectors.locale = $.ig.TreeGridRowSelectors.locale || $.ig.locale.it.TreeGridRowSelectors;
	$.ig.TreeGridSorting.locale = $.ig.TreeGridSorting.locale || $.ig.locale.it.TreeGridSorting;
	$.ig.TreeGridColumnMoving.locale = $.ig.TreeGridColumnMoving.locale || $.ig.locale.it.TreeGridColumnMoving;
	$.ig.TreeGridColumnFixing.locale = $.ig.TreeGridColumnFixing.locale || $.ig.locale.it.TreeGridColumnFixing;
	$.ig.TreeGridMultiColumnHeaders.locale = $.ig.TreeGridMultiColumnHeaders.locale || $.ig.locale.it.TreeGridMultiColumnHeaders;
	$.ig.TreeGridFiltering.locale = $.ig.TreeGridFiltering.locale || $.ig.locale.it.TreeGridFiltering;
	$.ig.TreeGridTooltips.locale = $.ig.TreeGridTooltips.locale || $.ig.locale.it.TreeGridTooltips;
	$.ig.TreeGridUpdating.locale = $.ig.TreeGridUpdating.locale || $.ig.locale.it.TreeGridUpdating;

	return $.ig.locale.it;
}));// REMOVE_FROM_COMBINED_FILES
