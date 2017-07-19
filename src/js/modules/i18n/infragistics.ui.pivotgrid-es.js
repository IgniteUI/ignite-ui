/*!@licesse
* Infragistics.Web.CliestUI Pivot Grid localization resources <build_number>
*
* Copyright (c) 2011-<year> Infragistics Inc.
*
* http://www.infragistics.com/
*
*/

/*global define, jQuery */
(function (factory) {
	if (typeof define === "function" && define.amd) {
		define( ["jquery"], factory );
	} else {
		factory(jQuery);
	}
}
(function ($) {
 	$ = $ || {};
    $.ig = $.ig || {};
	$.ig.PivotGrid = $.ig.PivotGrid || {};
	$.ig.locale = $.ig.locale || {};
	$.ig.locale.es = $.ig.locale.es || {};

    $.ig.locale.es.PivotGrid = {
                filtersHeader: "Soltar campos de filtro aquí",
                measuresHeader: "Soltar elemestos de datos aquí",
                rowsHeader: "Soltar campos de fila aquí",
                columnsHeader: "Soltar campos de columna aquí",
                disabledFiltersHeader: "Campos de filtro",
                disabledMeasuresHeader: "Elemestos de datos",
                disabledRowsHeader: "Campos de fila",
                disabledColumnsHeader: "Campos de columna",
                noSuchAxis: "No hay tal eje"
     }
 
    $.ig.PivotGrid.locale = $.ig.PivotGrid.locale || $.ig.locale.es.PivotGrid;
	return $.ig.locale.es.PivotGrid;
}));// REMOVE_FROM_COMBINED_FILES