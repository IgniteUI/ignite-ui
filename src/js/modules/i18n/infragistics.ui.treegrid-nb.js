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
	$.ig.locale.nb = $.ig.locale.nb || {};
	$.ig.TreeGridHiding = $.ig.TreeGridHiding || {};
	$.ig.locale.nb.TreeGridHiding = $.extend({}, $.ig.locale.nb.GridHiding);

	$.ig.TreeGridResizing = $.ig.TreeGridResizing || {};
	$.ig.locale.nb.TreeGridResizing = $.extend({}, $.ig.locale.nb.GridResizing);

	$.ig.TreeGridSelection = $.ig.TreeGridSelection || {};
	$.ig.locale.nb.TreeGridSelection = $.extend({}, $.ig.locale.nb.GridSelection);

	$.ig.TreeGridColumnMoving = $.ig.TreeGridColumnMoving || {};
	$.ig.locale.nb.TreeGridColumnMoving = $.extend({}, $.ig.locale.nb.ColumnMoving);

	$.ig.TreeGridColumnFixing = $.ig.TreeGridColumnFixing || {};
	$.ig.locale.nb.TreeGridColumnFixing = $.extend({}, $.ig.locale.nb.ColumnFixing);
	
	
	$.ig.TreeGridMultiColumnHeaders = $.ig.TreeGridMultiColumnHeaders || {};
	$.ig.locale.nb.TreeGridMultiColumnHeaders = $.extend({}, $.ig.locale.nb.GridMultiColumnHeaders);

	$.ig.TreeGridSorting = $.ig.TreeGridSorting || {};
	$.ig.locale.nb.TreeGridSorting = $.extend({}, $.ig.locale.nb.GridSorting);

	$.ig.TreeGridTooltips = $.ig.TreeGridTooltips || {};
	$.ig.locale.nb.TreeGridTooltips = $.extend({}, $.ig.locale.nb.GridTooltips);

	$.ig.TreeGrid = $.ig.TreeGrid || {};
	$.ig.locale.nb.TreeGrid = $.extend({}, $.ig.locale.nb.Grid, {
		fixedVirtualizationNotSupported: "Radvirtualisering krever en annen virtualizationMode-innstilling. VirtualizationMode bør settes til 'continuous'."
	});

	$.ig.TreeGridPaging = $.ig.TreeGridPaging || {};
	$.ig.locale.nb.TreeGridPaging =$.extend({}, $.ig.locale.nb.GridPaging, {
		contextRowLoadingText: "Laster inn...",
		contextRowRootText: "Rot",
		columnFixingWithContextRowNotSupported: "Kolonnefiksering krever en annen contextRowMode-innstilling. contextRowMode bør settes til 'none' for å aktivere kolonnefiksering."
	});

	$.ig.TreeGridFiltering = $.ig.TreeGridFiltering || {};
	$.ig.locale.nb.TreeGridFiltering = $.extend({}, $.ig.locale.nb.GridFiltering, {
		filterSummaryInPagerTemplate: "${currentPageMatches} av ${totalMatches} matchende poster"
	});

	$.ig.TreeGridRowSelectors = $.ig.TreeGridRowSelectors || {};
	$.ig.locale.nb.TreeGridRowSelectors = $.extend({}, $.ig.locale.nb.GridRowSelectors, {
		multipleSelectionWithTriStateCheckboxesNotSupported: "Flere valg krever en annen checkBoxMode-innstilling. checkBoxMode bør settes til biState for å muliggjøre flere valg."
	});

	$.ig.TreeGridUpdating = $.ig.TreeGridUpdating || {};
	$.ig.locale.nb.TreeGridUpdating = $.extend({}, $.ig.locale.nb.GridUpdating, {
		addChildButtonLabel: "Legg til en barnerad"
	});

	$.ig.TreeGrid.locale = $.ig.TreeGrid.locale || $.ig.locale.nb.TreeGrid;
	$.ig.TreeGridHiding.locale = $.ig.TreeGridHiding.locale || $.ig.locale.nb.TreeGridHiding;
	$.ig.TreeGridPaging.locale = $.ig.TreeGridPaging.locale || $.ig.locale.nb.TreeGridPaging;
	$.ig.TreeGridResizing.locale = $.ig.TreeGridResizing.locale || $.ig.locale.nb.TreeGridResizing;
	$.ig.TreeGridSelection.locale = $.ig.TreeGridSelection.locale || $.ig.locale.nb.TreeGridSelection;
	$.ig.TreeGridRowSelectors.locale = $.ig.TreeGridRowSelectors.locale || $.ig.locale.nb.TreeGridRowSelectors;
	$.ig.TreeGridSorting.locale = $.ig.TreeGridSorting.locale || $.ig.locale.nb.TreeGridSorting;
	$.ig.TreeGridColumnMoving.locale = $.ig.TreeGridColumnMoving.locale || $.ig.locale.nb.TreeGridColumnMoving;
	$.ig.TreeGridColumnFixing.locale = $.ig.TreeGridColumnFixing.locale || $.ig.locale.nb.TreeGridColumnFixing;
	$.ig.TreeGridMultiColumnHeaders.locale = $.ig.TreeGridMultiColumnHeaders.locale || $.ig.locale.nb.TreeGridMultiColumnHeaders;
	$.ig.TreeGridFiltering.locale = $.ig.TreeGridFiltering.locale || $.ig.locale.nb.TreeGridFiltering;
	$.ig.TreeGridTooltips.locale = $.ig.TreeGridTooltips.locale || $.ig.locale.nb.TreeGridTooltips;
	$.ig.TreeGridUpdating.locale = $.ig.TreeGridUpdating.locale || $.ig.locale.nb.TreeGridUpdating;

	return $.ig.locale.nb;
}));// REMOVE_FROM_COMBINED_FILES
