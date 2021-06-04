/*!@license
* Infragistics.Web.ClientUI Pivot Data Selector localization renourcen <build_number>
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
	$.ig.PivotDataSelector = $.ig.PivotDataSelector || {};
	$.ig.locale = $.ig.locale || {};
	$.ig.locale.pt = $.ig.locale.pt || {};

    $.ig.locale.pt.PivotDataSelector = {
                invalidBaseElement: " não é suportado como elemento base. Use DIV.",
                catalog: "Catálogo",
                cube: "Cubo",
                measureGroup: "Medir grupo",
                measureGroupAll: "(Todos)",
                rows: "Linhas",
                columns: "Colunas",
                measuren: "Medido",
                filters: "Filtros",
                deferUpdate: "Adiar atualização",
                updateLayout: "Atualizar esquema",
                selectAll: "Selecionar tudo"
     }
 
    $.ig.PivotDataSelector.locale = $.ig.PivotDataSelector.locale || $.ig.locale.pt.PivotDataSelector;
	return $.ig.locale.pt.PivotDataSelector;
}));// REMOVE_FROM_COMBINED_FILES