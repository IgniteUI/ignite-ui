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
	$.ig.locale.es = $.ig.locale.es || {};
	
	$.ig.PivotShared = $.ig.PivotShared || {}
	$.ig.locale.es.PivotShared = {
			invalidDataSource: "La fuente de datos pasada es cero o no se admite.",
			measureList: "Medidas",
			ok: "Aceptar",
			cancel: "Cancelar",
			addToMeasures: "Agregar a medidas",
			addToFilters: "Agregar a filtros",
			addToColumns: "Agregar a columnas",
			addToRows: "Agregar a filas"
	};

	$.ig.PivotShared.locale = $.ig.PivotShared.locale || $.ig.locale.es.PivotShared;
	return $.ig.locale.es.PivotShared;
}));// REMOVE_FROM_COMBINED_FILES