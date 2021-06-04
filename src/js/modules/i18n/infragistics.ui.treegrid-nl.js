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
	$.ig.locale.nl = $.ig.locale.nl || {};
	$.ig.TreeGridHiding = $.ig.TreeGridHiding || {};
	$.ig.locale.nl.TreeGridHiding = $.extend({}, $.ig.locale.nl.GridHiding);

	$.ig.TreeGridResizing = $.ig.TreeGridResizing || {};
	$.ig.locale.nl.TreeGridResizing = $.extend({}, $.ig.locale.nl.GridResizing);

	$.ig.TreeGridSelection = $.ig.TreeGridSelection || {};
	$.ig.locale.nl.TreeGridSelection = $.extend({}, $.ig.locale.nl.GridSelection);

	$.ig.TreeGridColumnMoving = $.ig.TreeGridColumnMoving || {};
	$.ig.locale.nl.TreeGridColumnMoving = $.extend({}, $.ig.locale.nl.ColumnMoving);

	$.ig.TreeGridColumnFixing = $.ig.TreeGridColumnFixing || {};
	$.ig.locale.nl.TreeGridColumnFixing = $.extend({}, $.ig.locale.nl.ColumnFixing);
	
	
	$.ig.TreeGridMultiColumnHeaders = $.ig.TreeGridMultiColumnHeaders || {};
	$.ig.locale.nl.TreeGridMultiColumnHeaders = $.extend({}, $.ig.locale.nl.GridMultiColumnHeaders);

	$.ig.TreeGridSorting = $.ig.TreeGridSorting || {};
	$.ig.locale.nl.TreeGridSorting = $.extend({}, $.ig.locale.nl.GridSorting);

	$.ig.TreeGridTooltips = $.ig.TreeGridTooltips || {};
	$.ig.locale.nl.TreeGridTooltips = $.extend({}, $.ig.locale.nl.GridTooltips);

	$.ig.TreeGrid = $.ig.TreeGrid || {};
	$.ig.locale.nl.TreeGrid = $.extend({}, $.ig.locale.nl.Grid, {
		fixedVirtualizationNotSupported: "Rijvirtualisatie vereist een andere instelling voor virtualizationMode. De virtualizationMode moet worden ingesteld op 'continuous'."
	});

	$.ig.TreeGridPaging = $.ig.TreeGridPaging || {};
	$.ig.locale.nl.TreeGridPaging =$.extend({}, $.ig.locale.nl.GridPaging, {
		contextRowLoadingText: "Laden...",
		contextRowRootText: "Hoofdmap",
		columnFixingWithContextRowNotSupported: "Kolommen vastmaken vereist een andere instelling voor contextRowMode. contextRowMode moet worden ingesteld op 'none' om het vastmaken van kolommen mogelijk te maken."
	});

	$.ig.TreeGridFiltering = $.ig.TreeGridFiltering || {};
	$.ig.locale.nl.TreeGridFiltering = $.extend({}, $.ig.locale.nl.GridFiltering, {
		filterSummaryInPagerTemplate: "${currentPageMatches} van ${totalMatches} overeenkomende records"
	});

	$.ig.TreeGridRowSelectors = $.ig.TreeGridRowSelectors || {};
	$.ig.locale.nl.TreeGridRowSelectors = $.extend({}, $.ig.locale.nl.GridRowSelectors, {
		multipleSelectionWithTriStateCheckboxesNotSupported: "Voor meervoudige selectie is een andere checkBoxMode-instelling vereist. checkBoxMode moet worden ingesteld op biState om meervoudige selectie mogelijk te maken."
	});

	$.ig.TreeGridUpdating = $.ig.TreeGridUpdating || {};
	$.ig.locale.nl.TreeGridUpdating = $.extend({}, $.ig.locale.nl.GridUpdating, {
		addChildButtonLabel: "Een onderliggende rij toevoegen"
	});

	$.ig.TreeGrid.locale = $.ig.TreeGrid.locale || $.ig.locale.nl.TreeGrid;
	$.ig.TreeGridHiding.locale = $.ig.TreeGridHiding.locale || $.ig.locale.nl.TreeGridHiding;
	$.ig.TreeGridPaging.locale = $.ig.TreeGridPaging.locale || $.ig.locale.nl.TreeGridPaging;
	$.ig.TreeGridResizing.locale = $.ig.TreeGridResizing.locale || $.ig.locale.nl.TreeGridResizing;
	$.ig.TreeGridSelection.locale = $.ig.TreeGridSelection.locale || $.ig.locale.nl.TreeGridSelection;
	$.ig.TreeGridRowSelectors.locale = $.ig.TreeGridRowSelectors.locale || $.ig.locale.nl.TreeGridRowSelectors;
	$.ig.TreeGridSorting.locale = $.ig.TreeGridSorting.locale || $.ig.locale.nl.TreeGridSorting;
	$.ig.TreeGridColumnMoving.locale = $.ig.TreeGridColumnMoving.locale || $.ig.locale.nl.TreeGridColumnMoving;
	$.ig.TreeGridColumnFixing.locale = $.ig.TreeGridColumnFixing.locale || $.ig.locale.nl.TreeGridColumnFixing;
	$.ig.TreeGridMultiColumnHeaders.locale = $.ig.TreeGridMultiColumnHeaders.locale || $.ig.locale.nl.TreeGridMultiColumnHeaders;
	$.ig.TreeGridFiltering.locale = $.ig.TreeGridFiltering.locale || $.ig.locale.nl.TreeGridFiltering;
	$.ig.TreeGridTooltips.locale = $.ig.TreeGridTooltips.locale || $.ig.locale.nl.TreeGridTooltips;
	$.ig.TreeGridUpdating.locale = $.ig.TreeGridUpdating.locale || $.ig.locale.nl.TreeGridUpdating;

	return $.ig.locale.nl;
}));// REMOVE_FROM_COMBINED_FILES
