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
	$.ig.locale.sv = $.ig.locale.sv || {};
	
	$.ig.PivotShared = $.ig.PivotShared || {}
	$.ig.locale.sv.PivotShared = {
            invalidDataSource: "Den skickade datakällan är antingen null eller stöds inte.",
            measureList: "Mått",
            ok: "OK",
            cancel: "Avbryt",
            addToMeasures: "Lägg till i Mått",
            addToFilters: "Lägg till i Filter",
            addToColumns: "Lägg till i Kolumner",
            addToRows: "Lägg till i Rader"
    };

    $.ig.PivotShared.locale = $.ig.PivotShared.locale || $.ig.locale.sv.PivotShared;
	return $.ig.locale.sv.PivotShared;
}));// REMOVE_FROM_COMBINED_FILES