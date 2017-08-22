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
	$.ig.locale.es.TreeGrid = $.extend({}, $.ig.locale.es.Grid, {
		fixedVirtualizationNotSupported: 'RowVirtualization requiere un ajuste de virtualizationMode diferente. virtualizationMode debería ajustarse a "continuous ".'
	});

	$.ig.TreeGridPaging = $.ig.TreeGridPaging || {};

	$.ig.locale.es.TreeGridPaging = $.extend({}, $.ig.locale.es.GridPaging, {
		contextRowLoadingText: "Cargando...",
		contextRowRootText: "Raíz",
		columnFixingWithContextRowNotSupported: 'ColumnFixing requiere un ajuste de contextRowMode diferente. contextRowMode debe ajustarse a "none" para habilitar ColumnFixing.'
	});

	$.ig.TreeGridFiltering = $.ig.TreeGridFiltering || {};

	$.ig.locale.es.TreeGridFiltering = $.extend({}, $.ig.locale.es.GridFiltering, {
		filterSummaryInPagerTemplate: "${currentPageMatches} de ${totalMatches} registros coincidentes"
	});

	$.ig.TreeGridRowSelectors = $.ig.TreeGridRowSelectors || {};

	$.ig.locale.es.TreeGridRowSelectors = $.extend({}, $.ig.locale.es.GridRowSelectors, {
		multipleSelectionWithTriStateCheckboxesNotSupported: "La selección múltiple requiere un ajuste de checkBoxMode diferente. checkBoxMode debe ajustarse a biState para habilitar la selección múltiple."
	});

	$.ig.TreeGrid.locale = $.ig.TreeGrid.locale || $.ig.locale.es.TreeGrid;
	
	$.ig.TreeGridGroupBy.locale = $.ig.TreeGridGroupBy.locale || $.ig.locale.es.TreeGridGroupBy;
	$.ig.TreeGridHiding.locale = $.ig.TreeGridHiding.locale || $.ig.locale.es.TreeGridHiding;
	$.ig.TreeGridResizing.locale = $.ig.TreeGridResizing.locale || $.ig.locale.es.TreeGridResizing;
	$.ig.TreeGridSelection.locale = $.ig.TreeGridSelection.locale || $.ig.locale.es.TreeGridSelection;
	$.ig.TreeGridSorting.locale = $.ig.TreeGridSorting.locale || $.ig.locale.es.TreeGridSorting;
	$.ig.TreeGridSummaries.locale = $.ig.TreeGridSummaries.locale || $.ig.locale.es.TreeGridSummaries;
	$.ig.TreeGridUpdating.locale = $.ig.TreeGridUpdating.locale || $.ig.locale.es.TreeGridUpdating;
	$.ig.TreeColumnMoving.locale = $.ig.TreeColumnMoving.locale || $.ig.locale.es.TreeColumnMoving;
	$.ig.TreeColumnFixing.locale = $.ig.TreeColumnFixing.locale || $.ig.locale.es.TreeColumnFixing;
	$.ig.TreeGridAppendRowsOnDemand.locale = $.ig.TreeGridAppendRowsOnDemand.locale || $.ig.locale.es.TreeGridAppendRowsOnDemand;
	$.ig.TreeigGridResponsive.locale = $.ig.TreeigGridResponsive.locale || $.ig.locale.es.TreeigGridResponsive;
	$.ig.TreeigGridMultiColumnHeaders.locale = $.ig.TreeigGridMultiColumnHeaders.locale || $.ig.locale.es.TreeigGridMultiColumnHeaders;

	$.ig.locale.es.TreeGridGroupBy = $.extend({}, $.ig.locale.es.GridGroupBy);
	$.ig.locale.es.TreeGridHiding = $.extend({}, $.ig.locale.es.GridHiding);
	$.ig.locale.es.TreeGridResizing = $.extend({}, $.ig.locale.es.GridResizing);
	$.ig.locale.es.TreeGridSelection = $.extend({}, $.ig.locale.es.GridSelection);
	$.ig.locale.es.TreeGridSorting = $.extend({}, $.ig.locale.es.GridSorting);
	$.ig.locale.es.TreeGridSummaries = $.extend({}, $.ig.locale.es.GridSummaries);
	$.ig.locale.es.TreeGridUpdating = $.extend({}, $.ig.locale.es.GridUpdating);
	$.ig.locale.es.TreeColumnMoving = $.extend({}, $.ig.locale.es.ColumnMoving);
	$.ig.locale.es.TreeColumnFixing = $.extend({}, $.ig.locale.es.ColumnFixing);
	$.ig.locale.es.TreeGridAppendRowsOnDemand = $.extend({}, $.ig.locale.es.GridAppendRowsOnDemand);
	$.ig.locale.es.TreeigGridResponsive = $.extend({}, $.ig.locale.es.igGridResponsive);
	$.ig.locale.es.TreeigGridMultiColumnHeaders = $.extend({}, $.ig.locale.es.igGridMultiColumnHeaders);
	return $.ig.locale.es;
}));// REMOVE_FROM_COMBINED_FILES