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
		define( ["jQuery"], factory );
	} else {
		factory(jQuery);
	}
}
(function ($) {
	$.ig = $.ig || {};
	$.ig.locale = $.ig.locale || {};
	$.ig.locale.de = $.ig.locale.de || {};
	$.ig.TreeGridHiding = $.ig.TreeGridHiding || {};
	$.ig.TreeGridResizing = $.ig.TreeGridResizing || {};
	$.ig.TreeGridSelection = $.ig.TreeGridSelection || {};
	$.ig.TreeGridSummaries = $.ig.TreeGridSummaries || {};
	$.ig.TreeGridUpdating = $.ig.TreeGridUpdating || {};
	$.ig.TreeColumnMoving = $.ig.TreeColumnMoving || {};
	$.ig.TreeColumnFixing = $.ig.TreeColumnFixing || {};
	$.ig.TreeGridAppendRowsOnDemand = $.ig.TreeGridAppendRowsOnDemand || {};
	$.ig.TreeigGridResponsive = $.ig.TreeigGridResponsive || {};
	$.ig.TreeigGridMultiColumnHeaders = $.ig.TreeigGridMultiColumnHeaders || {};
	$.ig.TreeGridGroupBy = $.ig.TreeGridGroupBy || {};
	$.ig.TreeGridSorting = $.ig.TreeGridSorting || {};

	$.ig.TreeGrid = $.ig.TreeGrid || {};
	$.ig.locale.de.TreeGrid = $.extend({}, $.ig.locale.de.Grid, {
				fixedVirtualizationNotSupported: 'RowVirtualization erfordert eine andere virtualizationMode-Konfiguration. Der virtualizationMode sollte auf "continuous" eingestellt sein.'
	});

	$.ig.TreeGridPaging = $.ig.TreeGridPaging || {};

	$.ig.locale.de.TreeGridPaging = $.extend({}, $.ig.locale.de.GridPaging, {
			contextRowLoadingText: "Ladevorgang läuft...",
			contextRowRootText: "Stamm",
			columnFixingWithContextRowNotSupported: 'ColumnFixing erfordert eine andere contextRowMode-Konfiguration. contextRowMode sollte auf "none" gestellt werden, um ColumnFixing zu aktivieren.'
	});

	$.ig.TreeGridFiltering = $.ig.TreeGridFiltering || {};

	$.ig.locale.de.TreeGridFiltering = $.extend({}, $.ig.locale.de.GridFiltering, {
			filterSummaryInPagerTemplate: "${currentPageMatches} von ${totalMatches} übereinstimmenden Datensätzen"
	});

	$.ig.TreeGridRowSelectors = $.ig.TreeGridRowSelectors || {};

	$.ig.locale.de.TreeGridRowSelectors = $.extend({}, $.ig.locale.de.GridRowSelectors, {
			multipleSelectionWithTriStateCheckboxesNotSupported: "Multiples Auswählen erfordert eine andere checkBoxMode-Konfiguration. checkBoxMode sollte auf biState gestellt werden, um multiples Auswählen zu aktivieren."
	});
	
	$.ig.TreeGrid.locale = $.ig.TreeGrid.locale || $.ig.locale.de.TreeGrid;
	
	$.ig.TreeGridGroupBy.locale = $.ig.TreeGridGroupBy.locale || $.ig.locale.de.TreeGridGroupBy;
	$.ig.TreeGridHiding.locale = $.ig.TreeGridHiding.locale || $.ig.locale.de.TreeGridHiding;
	$.ig.TreeGridResizing.locale = $.ig.TreeGridResizing.locale || $.ig.locale.de.TreeGridResizing;
	$.ig.TreeGridSelection.locale = $.ig.TreeGridSelection.locale || $.ig.locale.de.TreeGridSelection;
	$.ig.TreeGridSorting.locale = $.ig.TreeGridSorting.locale || $.ig.locale.de.TreeGridSorting;
	$.ig.TreeGridSummaries.locale = $.ig.TreeGridSummaries.locale || $.ig.locale.de.TreeGridSummaries;
	$.ig.TreeGridUpdating.locale = $.ig.TreeGridUpdating.locale || $.ig.locale.de.TreeGridUpdating;
	$.ig.TreeColumnMoving.locale = $.ig.TreeColumnMoving.locale || $.ig.locale.de.TreeColumnMoving;
	$.ig.TreeColumnFixing.locale = $.ig.TreeColumnFixing.locale || $.ig.locale.de.TreeColumnFixing;
	$.ig.TreeGridAppendRowsOnDemand.locale = $.ig.TreeGridAppendRowsOnDemand.locale || $.ig.locale.de.TreeGridAppendRowsOnDemand;
	$.ig.TreeigGridResponsive.locale = $.ig.TreeigGridResponsive.locale || $.ig.locale.de.TreeigGridResponsive;
	$.ig.TreeigGridMultiColumnHeaders.locale = $.ig.TreeigGridMultiColumnHeaders.locale || $.ig.locale.de.TreeigGridMultiColumnHeaders;

	$.ig.locale.de.TreeGridGroupBy = $.extend({}, $.ig.locale.de.GridGroupBy);
	$.ig.locale.de.TreeGridHiding = $.extend({}, $.ig.locale.de.GridHiding);
	$.ig.locale.de.TreeGridResizing = $.extend({}, $.ig.locale.de.GridResizing);
	$.ig.locale.de.TreeGridSelection = $.extend({}, $.ig.locale.de.GridSelection);
	$.ig.locale.de.TreeGridSorting = $.extend({}, $.ig.locale.de.GridSorting);
	$.ig.locale.de.TreeGridSummaries = $.extend({}, $.ig.locale.de.GridSummaries);
	$.ig.locale.de.TreeGridUpdating = $.extend({}, $.ig.locale.de.GridUpdating);
	$.ig.locale.de.TreeColumnMoving = $.extend({}, $.ig.locale.de.ColumnMoving);
	$.ig.locale.de.TreeColumnFixing = $.extend({}, $.ig.locale.de.ColumnFixing);
	$.ig.locale.de.TreeGridAppendRowsOnDemand = $.extend({}, $.ig.locale.de.GridAppendRowsOnDemand);
	$.ig.locale.de.TreeigGridResponsive = $.extend({}, $.ig.locale.de.igGridResponsive);
	$.ig.locale.de.TreeigGridMultiColumnHeaders = $.extend({}, $.ig.locale.de.igGridMultiColumnHeaders);
	return $.ig.locale.de;
}));// REMOVE_FROM_COMBINED_FILES