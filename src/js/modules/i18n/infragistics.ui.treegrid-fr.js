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
	$.ig.locale.fr = $.ig.locale.fr || {};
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
	$.ig.locale.fr.TreeGrid = $.extend({}, $.ig.locale.fr.Grid, {
		fixedVirtualizationNotSupported: 'RowVirtualization requiert un paramètre virtualizationMode différent. virtualizationMode doit être réglé sur « continuous ».'
	});

	$.ig.TreeGridPaging = $.ig.TreeGridPaging || {};

	$.ig.locale.fr.TreeGridPaging = $.extend({}, $.ig.locale.fr.GridPaging, {
		contextRowLoadingText: "Chargement…",
		contextRowRootText: "Racine",
		columnFixingWithContextRowNotSupported: "ColumnFixing requiert un paramètre contextRowMode différent. contextRowMode doit être réglé sur « none » afin d’activer ColumnFixing."
	});

	$.ig.TreeGridFiltering = $.ig.TreeGridFiltering || {};

	$.ig.locale.fr.TreeGridFiltering = $.extend({}, $.ig.locale.fr.GridFiltering, {
		filterSummaryInPagerTemplate: "${currentPageMatches} de ${totalMatches} archives correspondantes"
	});

	$.ig.TreeGridRowSelectors = $.ig.TreeGridRowSelectors || {};

	$.ig.locale.fr.TreeGridRowSelectors = $.extend({}, $.ig.locale.fr.GridRowSelectors, {
		multipleSelectionWithTriStateCheckboxesNotSupported: "La sélection multiple requiert un paramètre checkBoxMode différent. checkBoxMode doit être réglé sur biState afin d’activer la sélection multiple."
	});

	$.ig.TreeGrid.locale = $.ig.TreeGrid.locale || $.ig.locale.fr.TreeGrid;
	
	$.ig.TreeGridGroupBy.locale = $.ig.TreeGridGroupBy.locale || $.ig.locale.fr.TreeGridGroupBy;
	$.ig.TreeGridHiding.locale = $.ig.TreeGridHiding.locale || $.ig.locale.fr.TreeGridHiding;
	$.ig.TreeGridResizing.locale = $.ig.TreeGridResizing.locale || $.ig.locale.fr.TreeGridResizing;
	$.ig.TreeGridSelection.locale = $.ig.TreeGridSelection.locale || $.ig.locale.fr.TreeGridSelection;
	$.ig.TreeGridSorting.locale = $.ig.TreeGridSorting.locale || $.ig.locale.fr.TreeGridSorting;
	$.ig.TreeGridSummaries.locale = $.ig.TreeGridSummaries.locale || $.ig.locale.fr.TreeGridSummaries;
	$.ig.TreeGridUpdating.locale = $.ig.TreeGridUpdating.locale || $.ig.locale.fr.TreeGridUpdating;
	$.ig.TreeColumnMoving.locale = $.ig.TreeColumnMoving.locale || $.ig.locale.fr.TreeColumnMoving;
	$.ig.TreeColumnFixing.locale = $.ig.TreeColumnFixing.locale || $.ig.locale.fr.TreeColumnFixing;
	$.ig.TreeGridAppendRowsOnDemand.locale = $.ig.TreeGridAppendRowsOnDemand.locale || $.ig.locale.fr.TreeGridAppendRowsOnDemand;
	$.ig.TreeigGridResponsive.locale = $.ig.TreeigGridResponsive.locale || $.ig.locale.fr.TreeigGridResponsive;
	$.ig.TreeigGridMultiColumnHeaders.locale = $.ig.TreeigGridMultiColumnHeaders.locale || $.ig.locale.fr.TreeigGridMultiColumnHeaders;

	$.ig.locale.fr.TreeGridGroupBy = $.extend({}, $.ig.locale.fr.GridGroupBy);
	$.ig.locale.fr.TreeGridHiding = $.extend({}, $.ig.locale.fr.GridHiding);
	$.ig.locale.fr.TreeGridResizing = $.extend({}, $.ig.locale.fr.GridResizing);
	$.ig.locale.fr.TreeGridSelection = $.extend({}, $.ig.locale.fr.GridSelection);
	$.ig.locale.fr.TreeGridSorting = $.extend({}, $.ig.locale.fr.GridSorting);
	$.ig.locale.fr.TreeGridSummaries = $.extend({}, $.ig.locale.fr.GridSummaries);
	$.ig.locale.fr.TreeGridUpdating = $.extend({}, $.ig.locale.fr.GridUpdating);
	$.ig.locale.fr.TreeColumnMoving = $.extend({}, $.ig.locale.fr.ColumnMoving);
	$.ig.locale.fr.TreeColumnFixing = $.extend({}, $.ig.locale.fr.ColumnFixing);
	$.ig.locale.fr.TreeGridAppendRowsOnDemand = $.extend({}, $.ig.locale.fr.GridAppendRowsOnDemand);
	$.ig.locale.fr.TreeigGridResponsive = $.extend({}, $.ig.locale.fr.igGridResponsive);
	$.ig.locale.fr.TreeigGridMultiColumnHeaders = $.extend({}, $.ig.locale.fr.igGridMultiColumnHeaders);
	return $.ig.locale.fr;
}));// REMOVE_FROM_COMBINED_FILES