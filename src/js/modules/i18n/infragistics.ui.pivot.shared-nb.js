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
	$.ig.locale.nb = $.ig.locale.nb || {};
	
	$.ig.PivotShared = $.ig.PivotShared || {}
	$.ig.locale.nb.PivotShared = {
            invalidDataSource: "Den passerte datakilden er null eller ikke støttet.",
            measureList: "Målinger",
            ok: "OK",
            cancel: "Avbryt",
            addToMeasures: "Legg til tiltak",
            addToFilters: "Legg til i filtre",
            addToColumns: "Legg til i kolonner",
            addToRows: "Legg til i rader"
    };

    $.ig.PivotShared.locale = $.ig.PivotShared.locale || $.ig.locale.nb.PivotShared;
	return $.ig.locale.nb.PivotShared;
}));// REMOVE_FROM_COMBINED_FILES