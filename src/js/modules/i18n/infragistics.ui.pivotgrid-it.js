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
	$.ig.locale.it = $.ig.locale.it || {};

    $.ig.locale.it.PivotGrid = {
		filtersHeader: "Trascinare qui i campi filtro",
		measuresHeader: "Rilascia elementi dati qui",
		rowsHeader: "Trascinare qui i campi delle righe",
		columnsHeader: "Trascinare qui i campi delle colonne",
		disabledFiltersHeader: "Campi filtro",
		disabledMeasuresHeader: "Elementi dati",
		disabledRowsHeader: "Campi riga",
		disabledColumnsHeader: "Campi colonna",
		noSuchAxis: "Nessun asse di questo tipo"
     }
 
    $.ig.PivotGrid.locale = $.ig.PivotGrid.locale || $.ig.locale.it.PivotGrid;
	return $.ig.locale.it.PivotGrid;
}));// REMOVE_FROM_COMBINED_FILES