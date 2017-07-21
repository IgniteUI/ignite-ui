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
	$.ig.locale.fr.TreeGrid = {
			    fixedVirtualizationNotSupported: 'RowVirtualization requiert un paramètre virtualizationMode différent. virtualizationMode doit être réglé sur « continuous ».'
		};

		$.ig.TreeGridPaging = $.ig.TreeGridPaging || {};

		$.ig.locale.fr.TreeGridPaging = $.extend({
			    contextRowLoadingText: "Chargement…",
				contextRowRootText: "Racine",
				columnFixingWithContextRowNotSupported: "ColumnFixing requiert un paramètre contextRowMode différent. contextRowMode doit être réglé sur « none » afin d’activer ColumnFixing."

		}, $.ig.locale.fr.GridPaging);

		$.ig.TreeGridFiltering = $.ig.TreeGridFiltering || {};

		$.ig.locale.fr.TreeGridFiltering = $.extend({
			    filterSummaryInPagerTemplate: "${currentPageMatches} de ${totalMatches} archives correspondantes"
		}, $.ig.locale.fr.GridFiltering);

		$.ig.TreeGridRowSelectors = $.ig.TreeGridRowSelectors || {};

		$.ig.locale.fr.TreeGridRowSelectors = $.extend({
			    multipleSelectionWithTriStateCheckboxesNotSupported: "La sélection multiple requiert un paramètre checkBoxMode différent. checkBoxMode doit être réglé sur biState afin d’activer la sélection multiple."
		}, $.ig.locale.fr.GridRowSelectors);

	$.ig.TreeGridGroupBy.locale = $.extend({}, $.ig.locale.fr.GridGroupBy);
	$.ig.TreeGridHiding.locale = $.extend({}, $.ig.locale.fr.GridHiding);
	$.ig.TreeGridResizing.locale = $.extend({}, $.ig.locale.fr.GridResizing);
	$.ig.TreeGridSelection.locale = $.extend({}, $.ig.locale.fr.GridSelection);
	$.ig.TreeGridSorting.locale = $.extend({}, $.ig.locale.fr.GridSorting);
	$.ig.TreeGridSummaries.locale = $.extend({}, $.ig.locale.fr.GridSummaries);
	$.ig.TreeGridUpdating.locale = $.extend({}, $.ig.locale.fr.GridUpdating);
	$.ig.TreeColumnMoving.locale = $.extend({}, $.ig.locale.fr.ColumnMoving);
	$.ig.TreeColumnFixing.locale = $.extend({}, $.ig.locale.fr.ColumnFixing);
	$.ig.TreeGridAppendRowsOnDemand.locale = $.extend({}, $.ig.locale.fr.GridAppendRowsOnDemand);
	$.ig.TreeigGridResponsive.locale = $.extend({}, $.ig.locale.fr.igGridResponsive);
	$.ig.TreeigGridMultiColumnHeaders.locale = $.extend({}, $.ig.locale.fr.igGridMultiColumnHeaders);

	return $.ig.locale.fr;
}));// REMOVE_FROM_COMBINED_FILES