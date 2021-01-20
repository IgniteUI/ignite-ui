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
            invalidDataSource: "The passed data source either null or not supported.",
            measureList: "Measures",
            ok: "OK",
            cancel: "Cancel",
            addToMeasures: "Add to Measures",
            addToFilters: "Add to Filters",
            addToColumns: "Add to Columns",
            addToRows: "Add to Rows"
    };

    $.ig.PivotShared.locale = $.ig.PivotShared.locale || $.ig.locale.it.PivotShared;
	return $.ig.locale.it.PivotShared;
}));// REMOVE_FROM_COMBINED_FILES