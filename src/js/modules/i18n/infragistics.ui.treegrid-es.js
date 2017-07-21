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
	$.ig.locale.es = $.ig.locale.es || {};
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
	$.ig.locale.es.TreeGrid = {
			    fixedVirtualizationNotSupported: 'RowVirtualization requiere un ajuste de virtualizationMode diferente. virtualizationMode debería ajustarse a "continuous ".'
		};

		$.ig.TreeGridPaging = $.ig.TreeGridPaging || {};

		$.ig.locale.es.TreeGridPaging = $.extend({
			    contextRowLoadingText: "Cargando...",
				contextRowRootText: "Raíz",
				columnFixingWithContextRowNotSupported: 'ColumnFixing requiere un ajuste de contextRowMode diferente. contextRowMode debe ajustarse a "none" para habilitar ColumnFixing.'
		}, $.ig.locale.es.GridPaging);

		$.ig.TreeGridFiltering = $.ig.TreeGridFiltering || {};

		$.ig.locale.es.TreeGridFiltering = $.extend({
			    filterSummaryInPagerTemplate: "${currentPageMatches} de ${totalMatches} registros coincidentes"
		}, $.ig.locale.es.GridFiltering);

		$.ig.TreeGridRowSelectors = $.ig.TreeGridRowSelectors || {};

		$.ig.locale.es.TreeGridRowSelectors = $.extend({
			    multipleSelectionWithTriStateCheckboxesNotSupported: "La selección múltiple requiere un ajuste de checkBoxMode diferente. checkBoxMode debe ajustarse a biState para habilitar la selección múltiple."
		}, $.ig.locale.es.GridRowSelectors);

	$.ig.TreeGridGroupBy.locale = $.extend({}, $.ig.locale.es.GridGroupBy);
	$.ig.TreeGridHiding.locale = $.extend({}, $.ig.locale.es.GridHiding);
	$.ig.TreeGridResizing.locale = $.extend({}, $.ig.locale.es.GridResizing);
	$.ig.TreeGridSelection.locale = $.extend({}, $.ig.locale.es.GridSelection);
	$.ig.TreeGridSorting.locale = $.extend({}, $.ig.locale.es.GridSorting);
	$.ig.TreeGridSummaries.locale = $.extend({}, $.ig.locale.es.GridSummaries);
	$.ig.TreeGridUpdating.locale = $.extend({}, $.ig.locale.es.GridUpdating);
	$.ig.TreeColumnMoving.locale = $.extend({}, $.ig.locale.es.ColumnMoving);
	$.ig.TreeColumnFixing.locale = $.extend({}, $.ig.locale.es.ColumnFixing);
	$.ig.TreeGridAppendRowsOnDemand.locale = $.extend({}, $.ig.locale.es.GridAppendRowsOnDemand);
	$.ig.TreeigGridResponsive.locale = $.extend({}, $.ig.locale.es.igGridResponsive);
	$.ig.TreeigGridMultiColumnHeaders.locale = $.extend({}, $.ig.locale.es.igGridMultiColumnHeaders);

	 return $.ig.locale.es;
}));// REMOVE_FROM_COMBINED_FILES