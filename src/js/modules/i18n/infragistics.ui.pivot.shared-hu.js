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
	$.ig.locale.hu = $.ig.locale.hu || {};
	
	$.ig.PivotShared = $.ig.PivotShared || {}
	$.ig.locale.hu.PivotShared = {
            invalidDataSource: "Az átadott adatforrás nullértékű vagy nem támogatott.",
            measureList: "Mértékek",
            ok: "OK",
            cancel: "Mégse",
            addToMeasures: "Hozzáadás a mértékekhez",
            addToFilters: "Hozzáadás a Szűrőkhöz",
            addToColumns: "Hozzáadás az Oszlopokhoz",
            addToRows: "Hozzáadás a sorokhoz"
    };

    $.ig.PivotShared.locale = $.ig.PivotShared.locale || $.ig.locale.hu.PivotShared;
	return $.ig.locale.hu.PivotShared;
}));// REMOVE_FROM_COMBINED_FILES