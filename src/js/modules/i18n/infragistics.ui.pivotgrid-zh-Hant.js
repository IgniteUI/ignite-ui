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
	$.ig.locale['zh-Hant'] = $.ig.locale['zh-Hant'] || {};

    $.ig.locale['zh-Hant'].PivotGrid = {
		filtersHeader: "將篩選器欄位拖放至此處",
		measuresHeader: "將資料項目拖放至此處",
		rowsHeader: "將行欄位拖放到此處",
		columnsHeader: "將列欄位拖至此處",
		disabledFiltersHeader: "篩選條件欄位",
		disabledMeasuresHeader: "資料項目",
		disabledRowsHeader: "行欄位",
		disabledColumnsHeader: "列欄位",
		noSuchAxis: "無此軸"
     }
 
    $.ig.PivotGrid.locale = $.ig.PivotGrid.locale || $.ig.locale['zh-Hant'].PivotGrid;
	return $.ig.locale['zh-Hant'].PivotGrid;
}));// REMOVE_FROM_COMBINED_FILES