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
	$.ig.locale.pt = $.ig.locale.pt || {};

    $.ig.locale.pt.PivotGrid = {
		filtersHeader: "Largar campos de filtros aqui",
		measuresHeader: "Largar itens de dados aqui",
		rowsHeader: "Largar campos de linhas aqui",
		columnsHeader: "Largar campos de colunas aqui",
		disabledFiltersHeader: "Filtrar campos",
		disabledMeasuresHeader: "Itens de dados",
		disabledRowsHeader: "Campos de linhas",
		disabledColumnsHeader: "Campos de colunas",
		noSuchAxis: "Este eixo não existe"
     }
 
    $.ig.PivotGrid.locale = $.ig.PivotGrid.locale || $.ig.locale.pt.PivotGrid;
	return $.ig.locale.pt.PivotGrid;
}));// REMOVE_FROM_COMBINED_FILES