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
		define( [], factory );
	} else {
		factory();
	}
}
(function () {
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
	$.ig.locale.de.TreeGrid = {
				fixedVirtualizationNotSupported: 'RowVirtualization erfordert eine andere virtualizationMode-Konfiguration. Der virtualizationMode sollte auf "continuous" eingestellt sein.'
		};

		$.ig.TreeGridPaging = $.ig.TreeGridPaging || {};

		$.ig.locale.de.TreeGridPaging = $.extend({
				contextRowLoadingText: "Ladevorgang läuft...",
				contextRowRootText: "Stamm",
				columnFixingWithContextRowNotSupported: 'ColumnFixing erfordert eine andere contextRowMode-Konfiguration. contextRowMode sollte auf "none" gestellt werden, um ColumnFixing zu aktivieren.'
		}, $.ig.locale.de.GridPaging);

		$.ig.TreeGridFiltering = $.ig.TreeGridFiltering || {};

		$.ig.locale.de.TreeGridFiltering = $.extend({
				filterSummaryInPagerTemplate: "${currentPageMatches} von ${totalMatches} übereinstimmenden Datensätzen"
		}, $.ig.locale.de.GridFiltering);

		$.ig.TreeGridRowSelectors = $.ig.TreeGridRowSelectors || {};

		$.ig.locale.de.TreeGridRowSelectors = $.extend({
				multipleSelectionWithTriStateCheckboxesNotSupported: "Multiples Auswählen erfordert eine andere checkBoxMode-Konfiguration. checkBoxMode sollte auf biState gestellt werden, um multiples Auswählen zu aktivieren."
		}, $.ig.locale.de.GridRowSelectors);
	
	$.ig.TreeGridGroupBy.locale = $.extend({}, $.ig.locale.de.GridGroupBy);
	$.ig.TreeGridHiding.locale = $.extend({}, $.ig.locale.de.GridHiding);
	$.ig.TreeGridResizing.locale = $.extend({}, $.ig.locale.de.GridResizing);
	$.ig.TreeGridSelection.locale = $.extend({}, $.ig.locale.de.GridSelection);
	$.ig.TreeGridSorting.locale = $.extend({}, $.ig.locale.de.GridSorting);
	$.ig.TreeGridSummaries.locale = $.extend({}, $.ig.locale.de.GridSummaries);
	$.ig.TreeGridUpdating.locale = $.extend({}, $.ig.locale.de.GridUpdating);
	$.ig.TreeColumnMoving.locale = $.extend({}, $.ig.locale.de.ColumnMoving);
	$.ig.TreeColumnFixing.locale = $.extend({}, $.ig.locale.de.ColumnFixing);
	$.ig.TreeGridAppendRowsOnDemand.locale = $.extend({}, $.ig.locale.de.GridAppendRowsOnDemand);
	$.ig.TreeigGridResponsive.locale = $.extend({}, $.ig.locale.de.igGridResponsive);
	$.ig.TreeigGridMultiColumnHeaders.locale = $.extend({}, $.ig.locale.de.igGridMultiColumnHeaders);

	return $.ig.locale.de;
}));// REMOVE_FROM_COMBINED_FILES