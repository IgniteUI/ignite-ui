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
	$.ig.locale.da = $.ig.locale.da || {};
	
	$.ig.PivotShared = $.ig.PivotShared || {}
	$.ig.locale.da.PivotShared = {
            invalidDataSource: "Den overførte datakilde er enten null eller understøttes ikke.",
            measureList: "Mål",
            ok: "Okay",
            cancel: "Annuller",
            addToMeasures: "Føj til mål",
            addToFilters: "Føj til filtre",
            addToColumns: "Føj til kolonner",
            addToRows: "Føj til rækker"
    };

    $.ig.PivotShared.locale = $.ig.PivotShared.locale || $.ig.locale.da.PivotShared;
	return $.ig.locale.da.PivotShared;
}));// REMOVE_FROM_COMBINED_FILES