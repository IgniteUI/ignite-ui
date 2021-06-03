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
	$.ig.locale.ro = $.ig.locale.ro || {};
	
	$.ig.PivotShared = $.ig.PivotShared || {}
	$.ig.locale.ro.PivotShared = {
            invalidDataSource: "Sursa de date transmisă este nulă sau nu este acceptată.",
            measureList: "Măsuri",
            ok: "OK",
            cancel: "Anulare",
            addToMeasures: "Adăugați la Măsuri",
            addToFilters: "Adăugați la filtre",
            addToColumns: "Adăugați la Coloane",
            addToRows: "Adăugați la rânduri"
    };

    $.ig.PivotShared.locale = $.ig.PivotShared.locale || $.ig.locale.ro.PivotShared;
	return $.ig.locale.ro.PivotShared;
}));// REMOVE_FROM_COMBINED_FILES