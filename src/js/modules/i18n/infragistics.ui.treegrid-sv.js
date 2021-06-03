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
	$.ig.locale.sv = $.ig.locale.sv || {};
	$.ig.TreeGridHiding = $.ig.TreeGridHiding || {};
	$.ig.locale.sv.TreeGridHiding = $.extend({}, $.ig.locale.sv.GridHiding);

	$.ig.TreeGridResizing = $.ig.TreeGridResizing || {};
	$.ig.locale.sv.TreeGridResizing = $.extend({}, $.ig.locale.sv.GridResizing);

	$.ig.TreeGridSelection = $.ig.TreeGridSelection || {};
	$.ig.locale.sv.TreeGridSelection = $.extend({}, $.ig.locale.sv.GridSelection);

	$.ig.TreeGridColumnMoving = $.ig.TreeGridColumnMoving || {};
	$.ig.locale.sv.TreeGridColumnMoving = $.extend({}, $.ig.locale.sv.ColumnMoving);

	$.ig.TreeGridColumnFixing = $.ig.TreeGridColumnFixing || {};
	$.ig.locale.sv.TreeGridColumnFixing = $.extend({}, $.ig.locale.sv.ColumnFixing);
	
	
	$.ig.TreeGridMultiColumnHeaders = $.ig.TreeGridMultiColumnHeaders || {};
	$.ig.locale.sv.TreeGridMultiColumnHeaders = $.extend({}, $.ig.locale.sv.GridMultiColumnHeaders);

	$.ig.TreeGridSorting = $.ig.TreeGridSorting || {};
	$.ig.locale.sv.TreeGridSorting = $.extend({}, $.ig.locale.sv.GridSorting);

	$.ig.TreeGridTooltips = $.ig.TreeGridTooltips || {};
	$.ig.locale.sv.TreeGridTooltips = $.extend({}, $.ig.locale.sv.GridTooltips);

	$.ig.TreeGrid = $.ig.TreeGrid || {};
	$.ig.locale.sv.TreeGrid = $.extend({}, $.ig.locale.sv.Grid, {
		fixedVirtualizationNotSupported: "Radvirtualisering kräver en annan virtualizationMode-inställning. virtualizationMode bör ställas in på 'kontinuerlig'."
	});

	$.ig.TreeGridPaging = $.ig.TreeGridPaging || {};
	$.ig.locale.sv.TreeGridPaging =$.extend({}, $.ig.locale.sv.GridPaging, {
		contextRowLoadingText: "Läser in...",
		contextRowRootText: "Rot",
		columnFixingWithContextRowNotSupported: "Kolumnfixering kräver en annan contextRowMode-inställning. contextRowMode bör ställas in på 'none' för att möjliggöra kolumnfixering."
	});

	$.ig.TreeGridFiltering = $.ig.TreeGridFiltering || {};
	$.ig.locale.sv.TreeGridFiltering = $.extend({}, $.ig.locale.sv.GridFiltering, {
		filterSummaryInPagerTemplate: "$ {currentPageMatches} av $ {totalMatches} matchande poster"
	});

	$.ig.TreeGridRowSelectors = $.ig.TreeGridRowSelectors || {};
	$.ig.locale.sv.TreeGridRowSelectors = $.extend({}, $.ig.locale.sv.GridRowSelectors, {
		multipleSelectionWithTriStateCheckboxesNotSupported: "Flera val kräver en annan checkBoxMode-inställning. checkBoxMode ska ställas in på biState för att möjliggöra flera val."
	});

	$.ig.TreeGridUpdating = $.ig.TreeGridUpdating || {};
	$.ig.locale.sv.TreeGridUpdating = $.extend({}, $.ig.locale.sv.GridUpdating, {
		addChildButtonLabel: "Lägg till en underordnad rad"
	});

	$.ig.TreeGrid.locale = $.ig.TreeGrid.locale || $.ig.locale.sv.TreeGrid;
	$.ig.TreeGridHiding.locale = $.ig.TreeGridHiding.locale || $.ig.locale.sv.TreeGridHiding;
	$.ig.TreeGridPaging.locale = $.ig.TreeGridPaging.locale || $.ig.locale.sv.TreeGridPaging;
	$.ig.TreeGridResizing.locale = $.ig.TreeGridResizing.locale || $.ig.locale.sv.TreeGridResizing;
	$.ig.TreeGridSelection.locale = $.ig.TreeGridSelection.locale || $.ig.locale.sv.TreeGridSelection;
	$.ig.TreeGridRowSelectors.locale = $.ig.TreeGridRowSelectors.locale || $.ig.locale.sv.TreeGridRowSelectors;
	$.ig.TreeGridSorting.locale = $.ig.TreeGridSorting.locale || $.ig.locale.sv.TreeGridSorting;
	$.ig.TreeGridColumnMoving.locale = $.ig.TreeGridColumnMoving.locale || $.ig.locale.sv.TreeGridColumnMoving;
	$.ig.TreeGridColumnFixing.locale = $.ig.TreeGridColumnFixing.locale || $.ig.locale.sv.TreeGridColumnFixing;
	$.ig.TreeGridMultiColumnHeaders.locale = $.ig.TreeGridMultiColumnHeaders.locale || $.ig.locale.sv.TreeGridMultiColumnHeaders;
	$.ig.TreeGridFiltering.locale = $.ig.TreeGridFiltering.locale || $.ig.locale.sv.TreeGridFiltering;
	$.ig.TreeGridTooltips.locale = $.ig.TreeGridTooltips.locale || $.ig.locale.sv.TreeGridTooltips;
	$.ig.TreeGridUpdating.locale = $.ig.TreeGridUpdating.locale || $.ig.locale.sv.TreeGridUpdating;

	return $.ig.locale.sv;
}));// REMOVE_FROM_COMBINED_FILES
