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
	$.ig.locale.da = $.ig.locale.da || {};
	$.ig.TreeGridHiding = $.ig.TreeGridHiding || {};
	$.ig.locale.da.TreeGridHiding = $.extend({}, $.ig.locale.da.GridHiding);

	$.ig.TreeGridResizing = $.ig.TreeGridResizing || {};
	$.ig.locale.da.TreeGridResizing = $.extend({}, $.ig.locale.da.GridResizing);

	$.ig.TreeGridSelection = $.ig.TreeGridSelection || {};
	$.ig.locale.da.TreeGridSelection = $.extend({}, $.ig.locale.da.GridSelection);

	$.ig.TreeGridColumnMoving = $.ig.TreeGridColumnMoving || {};
	$.ig.locale.da.TreeGridColumnMoving = $.extend({}, $.ig.locale.da.ColumnMoving);

	$.ig.TreeGridColumnFixing = $.ig.TreeGridColumnFixing || {};
	$.ig.locale.da.TreeGridColumnFixing = $.extend({}, $.ig.locale.da.ColumnFixing);
	
	
	$.ig.TreeGridMultiColumnHeaders = $.ig.TreeGridMultiColumnHeaders || {};
	$.ig.locale.da.TreeGridMultiColumnHeaders = $.extend({}, $.ig.locale.da.GridMultiColumnHeaders);

	$.ig.TreeGridSorting = $.ig.TreeGridSorting || {};
	$.ig.locale.da.TreeGridSorting = $.extend({}, $.ig.locale.da.GridSorting);

	$.ig.TreeGridTooltips = $.ig.TreeGridTooltips || {};
	$.ig.locale.da.TreeGridTooltips = $.extend({}, $.ig.locale.da.GridTooltips);

	$.ig.TreeGrid = $.ig.TreeGrid || {};
	$.ig.locale.da.TreeGrid = $.extend({}, $.ig.locale.da.Grid, {
		fixedVirtualizationNotSupported: "Række Virtualisering kræver en anden virtualizationMode-indstilling. VirtualizationMode skal indstilles til 'continuous'."
	});

	$.ig.TreeGridPaging = $.ig.TreeGridPaging || {};
	$.ig.locale.da.TreeGridPaging =$.extend({}, $.ig.locale.da.GridPaging, {
		contextRowLoadingText: "Indlæser...",
		contextRowRootText: "Rod",
		columnFixingWithContextRowNotSupported: "Kolonnefiksering kræver en anden contextRowMode-indstilling. contextRowMode skal indstilles til 'none' for at muliggøre kolonnefiksering."
	});

	$.ig.TreeGridFiltering = $.ig.TreeGridFiltering || {};
	$.ig.locale.da.TreeGridFiltering = $.extend({}, $.ig.locale.da.GridFiltering, {
		filterSummaryInPagerTemplate: "${currentPageMatches} af ${totalMatches} matchende poster"
	});

	$.ig.TreeGridRowSelectors = $.ig.TreeGridRowSelectors || {};
	$.ig.locale.da.TreeGridRowSelectors = $.extend({}, $.ig.locale.da.GridRowSelectors, {
		multipleSelectionWithTriStateCheckboxesNotSupported: "Flere markeringer kræver en anden checkBoxMode-indstilling. checkBoxMode skal indstilles til biState for at aktivere flere markeringer."
	});

	$.ig.TreeGridUpdating = $.ig.TreeGridUpdating || {};
	$.ig.locale.da.TreeGridUpdating = $.extend({}, $.ig.locale.da.GridUpdating, {
		addChildButtonLabel: "Tilføj en underordnet række"
	});

	$.ig.TreeGrid.locale = $.ig.TreeGrid.locale || $.ig.locale.da.TreeGrid;
	$.ig.TreeGridHiding.locale = $.ig.TreeGridHiding.locale || $.ig.locale.da.TreeGridHiding;
	$.ig.TreeGridPaging.locale = $.ig.TreeGridPaging.locale || $.ig.locale.da.TreeGridPaging;
	$.ig.TreeGridResizing.locale = $.ig.TreeGridResizing.locale || $.ig.locale.da.TreeGridResizing;
	$.ig.TreeGridSelection.locale = $.ig.TreeGridSelection.locale || $.ig.locale.da.TreeGridSelection;
	$.ig.TreeGridRowSelectors.locale = $.ig.TreeGridRowSelectors.locale || $.ig.locale.da.TreeGridRowSelectors;
	$.ig.TreeGridSorting.locale = $.ig.TreeGridSorting.locale || $.ig.locale.da.TreeGridSorting;
	$.ig.TreeGridColumnMoving.locale = $.ig.TreeGridColumnMoving.locale || $.ig.locale.da.TreeGridColumnMoving;
	$.ig.TreeGridColumnFixing.locale = $.ig.TreeGridColumnFixing.locale || $.ig.locale.da.TreeGridColumnFixing;
	$.ig.TreeGridMultiColumnHeaders.locale = $.ig.TreeGridMultiColumnHeaders.locale || $.ig.locale.da.TreeGridMultiColumnHeaders;
	$.ig.TreeGridFiltering.locale = $.ig.TreeGridFiltering.locale || $.ig.locale.da.TreeGridFiltering;
	$.ig.TreeGridTooltips.locale = $.ig.TreeGridTooltips.locale || $.ig.locale.da.TreeGridTooltips;
	$.ig.TreeGridUpdating.locale = $.ig.TreeGridUpdating.locale || $.ig.locale.da.TreeGridUpdating;

	return $.ig.locale.da;
}));// REMOVE_FROM_COMBINED_FILES
