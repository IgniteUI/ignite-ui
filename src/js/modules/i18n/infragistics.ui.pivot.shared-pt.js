/*!@license
* Infragistics.Web.ClientUI Pivot Shared localization resources <build_number>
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
		return factory(jQuery);
	}
}
(function ($) {
	$.ig = $.ig || {};
	$.ig.locale = $.ig.locale || {};
	$.ig.locale.pt = $.ig.locale.pt || {};
	
	$.ig.PivotShared = $.ig.PivotShared || {}
	$.ig.locale.pt.PivotShared = {
            invalidDataSource: "A origem de dados transmitida é nula ou não é suportada.",
            measureList: "Medidas",
            ok: "OK",
            cancel: "Cancelar",
            addToMeasures: "Adicionar a Medidas",
            addToFilters: "Adicionar a Filtros",
            addToColumns: "Adicionar a Colunas",
            addToRows: "Adicionar a Linhas"
    };

    $.ig.PivotShared.locale = $.ig.PivotShared.locale || $.ig.locale.pt.PivotShared;
	return $.ig.locale.pt.PivotShared;
}));// REMOVE_FROM_COMBINED_FILES