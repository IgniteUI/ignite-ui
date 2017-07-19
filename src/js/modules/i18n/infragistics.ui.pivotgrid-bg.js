/*!@license
* Infragistics.Web.ClientUI Pivot Grid localization resources <build_number>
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
		factory(jQuery);
	}
}
(function ($) {
 	$ = $ || {};
    $.ig = $.ig || {};
	$.ig.PivotGrid = $.ig.PivotGrid || {};
	$.ig.locale = $.ig.locale || {};
	$.ig.locale.bg = $.ig.locale.bg || {};

    $.ig.locale.bg.PivotGrid = {
                filtersHeader: "Пусни филтърните полета тук",
                measuresHeader: "Пусни данните тук",
                rowsHeader: "Пусни полетата за редове тук",
                columnsHeader: "Пусни полетата за колони тук",
                disabledFiltersHeader: "Полета за филтриране",
                disabledMeasuresHeader: "Данни",
                disabledRowsHeader: "Полета за редове",
                disabledColumnsHeader: "Полета за колони",
                noSuchAxis: "Няма такава ос"
     }
 
    $.ig.PivotGrid.locale = $.ig.PivotGrid.locale || $.ig.locale.bg.PivotGrid;
	return $.ig.locale.bg.PivotGrid;
}));// REMOVE_FROM_COMBINED_FILES