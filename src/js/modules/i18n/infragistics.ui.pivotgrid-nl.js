/*!@license
* Infragistics.Web.ClientUI Pivot Grid localization resources <build_number>
*
* Copyright (c) 2011-<year> Infragistics Inc.
*
* http://www.infragistics.com/
*
*/

/*global define */
(function (factory) {
	if (typeof define === "function" && define.amd) {
		define( ["jquery"], factory );
	} else {
		return factory(jQuery);
	}
}
(function ($) {
	$.ig = $.ig || {};
	$.ig.PivotGrid = $.ig.PivotGrid || {};
	$.ig.locale = $.ig.locale || {};
	$.ig.locale.nl = $.ig.locale.nl || {};

    $.ig.locale.nl.PivotGrid = {
		filtersHeader: "Filtervelden hier neerzetten",
		measuresHeader: "Gegevensitems hier neerzetten",
		rowsHeader: "Rijvelden hier neerzetten",
		columnsHeader: "Kolomvelden hier neerzetten",
		disabledFiltersHeader: "Filtervelden",
		disabledMeasuresHeader: "Gegevensitems",
		disabledRowsHeader: "Rijvelden",
		disabledColumnsHeader: "Kolomvelden",
		noSuchAxis: "As onbekend"
     }
 
    $.ig.PivotGrid.locale = $.ig.PivotGrid.locale || $.ig.locale.nl.PivotGrid;
	return $.ig.locale.nl.PivotGrid;
}));// REMOVE_FROM_COMBINED_FILES