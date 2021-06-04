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
	$.ig.locale.hu = $.ig.locale.hu || {};

    $.ig.locale.hu.PivotGrid = {
		filtersHeader: "Szűrőmezők ejtése ide",
		measuresHeader: "Adatelemek ejtése ide",
		rowsHeader: "Sormezők ejtése ide",
		columnsHeader: "Oszlopmezők ejtése ide",
		disabledFiltersHeader: "Szűrőmezők",
		disabledMeasuresHeader: "Adatelemek",
		disabledRowsHeader: "Sormezők",
		disabledColumnsHeader: "Oszlopmezők",
		noSuchAxis: "Nincs ilyen tengely"
     }
 
    $.ig.PivotGrid.locale = $.ig.PivotGrid.locale || $.ig.locale.hu.PivotGrid;
	return $.ig.locale.hu.PivotGrid;
}));// REMOVE_FROM_COMBINED_FILES