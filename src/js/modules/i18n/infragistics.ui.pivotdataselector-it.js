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
	$.ig.locale.it = $.ig.locale.it || {};

    $.ig.locale.it.PivotDataSelector = {
                invalidBaseElement: " non è supportato come elemento base. Utilizzare invece DIV.",
                catalog: "Catalogo",
                cube: "Cubo",
                measureGroup: "Gruppo di misure",
                measureGroupAll: "(Tutti)",
                rows: "Righe",
                columns: "Colonne",
                measuren: "Misura",
                filters: "Filtri",
                deferUpdate: "Rinvia aggiornamento",
                updateLayout: "Aggiorna layout",
                selectAll: "Seleziona tutto"
     }
 
    $.ig.PivotDataSelector.locale = $.ig.PivotDataSelector.locale || $.ig.locale.it.PivotDataSelector;
	return $.ig.locale.it.PivotDataSelector;
}));// REMOVE_FROM_COMBINED_FILES