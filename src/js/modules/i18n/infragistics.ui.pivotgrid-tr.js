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
	$.ig.locale.tr = $.ig.locale.tr || {};

    $.ig.locale.tr.PivotGrid = {
		filtersHeader: "Filtre Alanlarını Buraya Bırakın",
		measuresHeader: "Veri Öğelerini Buraya Bırakın",
		rowsHeader: "Satır Alanlarını Buraya Bırakın",
		columnsHeader: "Sütun Alanlarını Buraya Bırakın",
		disabledFiltersHeader: "Alanları Filtrele",
		disabledMeasuresHeader: "Veri Öğeleri",
		disabledRowsHeader: "Satır Alanları",
		disabledColumnsHeader: "Sütun Alanları",
		noSuchAxis: "Böyle bir eksen yok"
     }
 
    $.ig.PivotGrid.locale = $.ig.PivotGrid.locale || $.ig.locale.tr.PivotGrid;
	return $.ig.locale.tr.PivotGrid;
}));// REMOVE_FROM_COMBINED_FILES