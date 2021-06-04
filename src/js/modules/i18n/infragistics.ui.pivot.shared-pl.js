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
	$.ig.locale.pl = $.ig.locale.pl || {};
	
	$.ig.PivotShared = $.ig.PivotShared || {}
	$.ig.locale.pl.PivotShared = {
            invalidDataSource: "Przekazane źródło danych ma wartość null lub nie jest obsługiwane.",
            measureList: "Miary",
            ok: "OK",
            cancel: "Anuluj",
            addToMeasures: "Dodaj do miar",
            addToFilters: "Dodaj do filtrów",
            addToColumns: "Dodaj do kolumn",
            addToRows: "Dodaj do wierszy"
    };

    $.ig.PivotShared.locale = $.ig.PivotShared.locale || $.ig.locale.pl.PivotShared;
	return $.ig.locale.pl.PivotShared;
}));// REMOVE_FROM_COMBINED_FILES