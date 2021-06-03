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
	$.ig.locale.cs = $.ig.locale.cs || {};

    $.ig.locale.cs.PivotGrid = {
		filtersHeader: "Sem přetáhněte pole filtru",
		measuresHeader: "Sem přetáhněte datové položky",
		rowsHeader: "Sem přetáhněte pole řádků",
		columnsHeader: "Sem přetáhněte pole sloupců",
		disabledFiltersHeader: "Filtrování polí",
		disabledMeasuresHeader: "Datové položky",
		disabledRowsHeader: "Pole řádků",
		disabledColumnsHeader: "Sloupcová pole",
		noSuchAxis: "Žádná taková osa"
     }
 
    $.ig.PivotGrid.locale = $.ig.PivotGrid.locale || $.ig.locale.cs.PivotGrid;
	return $.ig.locale.cs.PivotGrid;
}));// REMOVE_FROM_COMBINED_FILES