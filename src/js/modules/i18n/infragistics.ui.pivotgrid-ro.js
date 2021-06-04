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
	$.ig.locale.ro = $.ig.locale.ro || {};

    $.ig.locale.ro.PivotGrid = {
		filtersHeader: "Aruncați câmpurile de filtrare aici",
		measuresHeader: "Aruncați elemente de date aici",
		rowsHeader: "Aruncați câmpurile rândului aici",
		columnsHeader: "Aruncați câmpurile de coloană aici",
		disabledFiltersHeader: "Câmpuri de filtrare",
		disabledMeasuresHeader: "Elemente de date",
		disabledRowsHeader: "Câmpuri de rând",
		disabledColumnsHeader: "Câmpuri de coloană",
		noSuchAxis: "Nu există o astfel de axă"
     }
 
    $.ig.PivotGrid.locale = $.ig.PivotGrid.locale || $.ig.locale.ro.PivotGrid;
	return $.ig.locale.ro.PivotGrid;
}));// REMOVE_FROM_COMBINED_FILES