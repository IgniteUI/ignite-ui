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
	$.ig.locale.pl = $.ig.locale.pl || {};

    $.ig.locale.pl.PivotGrid = {
		filtersHeader: "Upuść pola filtru tutaj",
		measuresHeader: "Upuść elementy danych tutaj",
		rowsHeader: "Upuść pola wierszy tutaj",
		columnsHeader: "Upuść pola kolumn tutaj",
		disabledFiltersHeader: "Pola filtru",
		disabledMeasuresHeader: "Elementy danych",
		disabledRowsHeader: "Pola wierszy",
		disabledColumnsHeader: "Pola kolumn",
		noSuchAxis: "Nie ma takiej osi"
     }
 
    $.ig.PivotGrid.locale = $.ig.PivotGrid.locale || $.ig.locale.pl.PivotGrid;
	return $.ig.locale.pl.PivotGrid;
}));// REMOVE_FROM_COMBINED_FILES