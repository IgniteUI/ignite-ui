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
	$.ig.locale.cs = $.ig.locale.cs || {};
	
	$.ig.PivotShared = $.ig.PivotShared || {}
	$.ig.locale.cs.PivotShared = {
            invalidDataSource: "Předaný zdroj dat buď null, nebo není podporován.",
            measureList: "Opatření",
            ok: "OK",
            cancel: "Zrušení",
            addToMeasures: "Přidat k opatřením",
            addToFilters: "Přidat do filtrů",
            addToColumns: "Přidat do sloupců",
            addToRows: "Přidat do řádků"
    };

    $.ig.PivotShared.locale = $.ig.PivotShared.locale || $.ig.locale.cs.PivotShared;
	return $.ig.locale.cs.PivotShared;
}));// REMOVE_FROM_COMBINED_FILES