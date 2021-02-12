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
	$.ig.locale.it = $.ig.locale.it || {};
	
	$.ig.PivotShared = $.ig.PivotShared || {}
	$.ig.locale.it.PivotShared = {
            invalidDataSource: "L'origine dati passata è nulla o non è supportata.",
            measureList: "Misure",
            ok: "OK",
            cancel: "Annulla",
            addToMeasures: "Aggiungi a misure",
            addToFilters: "Aggiungi a filtri",
            addToColumns: "Aggiungi a colonne",
            addToRows: "Aggiungi a righe"
    };

    $.ig.PivotShared.locale = $.ig.PivotShared.locale || $.ig.locale.it.PivotShared;
	return $.ig.locale.it.PivotShared;
}));// REMOVE_FROM_COMBINED_FILES