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
	$.ig.locale.sv = $.ig.locale.sv || {};

    $.ig.locale.sv.PivotGrid = {
		filtersHeader: "Släpp filterfält här",
		measuresHeader: "Släpp data här",
		rowsHeader: "Släpp radfält här",
		columnsHeader: "Släpp kolumnfält här",
		disabledFiltersHeader: "Filtrera fält",
		disabledMeasuresHeader: "Dataobjekt",
		disabledRowsHeader: "Radfält",
		disabledColumnsHeader: "Kolumnfält",
		noSuchAxis: "Ingen sådan axel"
     }
 
    $.ig.PivotGrid.locale = $.ig.PivotGrid.locale || $.ig.locale.sv.PivotGrid;
	return $.ig.locale.sv.PivotGrid;
}));// REMOVE_FROM_COMBINED_FILES