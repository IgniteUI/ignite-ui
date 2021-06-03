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
	$.ig.locale.nl = $.ig.locale.nl || {};
	
	$.ig.PivotShared = $.ig.PivotShared || {}
	$.ig.locale.nl.PivotShared = {
            invalidDataSource: "De doorgegeven gegevensbron is null of wordt niet ondersteund.",
            measureList: "Meetwaarden",
            ok: "OK",
            cancel: "Annuleren",
            addToMeasures: "Toevoegen aan meetwaarden",
            addToFilters: "Toevoegen aan filters",
            addToColumns: "Toevoegen aan kolommen",
            addToRows: "Toevoegen aan rijen"
    };

    $.ig.PivotShared.locale = $.ig.PivotShared.locale || $.ig.locale.nl.PivotShared;
	return $.ig.locale.nl.PivotShared;
}));// REMOVE_FROM_COMBINED_FILES