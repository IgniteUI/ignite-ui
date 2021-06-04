/*!@license
* Infragistics.Web.ClientUI Pivot Grid localization resources <build_number>
*
* Copyright (c) 2011-<year> Infragistics Inc.
*
* http://www.infragistics.com/
*
*/

/*global define */
(function (factory) {
	if (typeof define === "function" && define.amd) {
		define( ["jquery"], factory );
	} else {
		return factory(jQuery);
	}
}
(function ($) {
	$.ig = $.ig || {};
	$.ig.PivotGrid = $.ig.PivotGrid || {};
	$.ig.locale = $.ig.locale || {};
	$.ig.locale.da = $.ig.locale.da || {};

    $.ig.locale.da.PivotGrid = {
		filtersHeader: "Slip filterfelter her",
		measuresHeader: "Slip dataelementer her",
		rowsHeader: "Slip rækkefelter her",
		columnsHeader: "Slip kolonnefelter her",
		disabledFiltersHeader: "Filtrer felter",
		disabledMeasuresHeader: "Dataelementer",
		disabledRowsHeader: "Rækkefelter",
		disabledColumnsHeader: "Kolonnefelter",
		noSuchAxis: "Ingen sådan akse"
     }
 
    $.ig.PivotGrid.locale = $.ig.PivotGrid.locale || $.ig.locale.da.PivotGrid;
	return $.ig.locale.da.PivotGrid;
}));// REMOVE_FROM_COMBINED_FILES