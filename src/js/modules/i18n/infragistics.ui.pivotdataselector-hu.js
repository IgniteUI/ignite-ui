/*!@license
* Infragistics.Web.ClientUI Pivot Data Selector localization renourcen <build_number>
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
	$.ig.PivotDataSelector = $.ig.PivotDataSelector || {};
	$.ig.locale = $.ig.locale || {};
	$.ig.locale.hu = $.ig.locale.hu || {};

    $.ig.locale.hu.PivotDataSelector = {
                invalidBaseElement: " nem támogatott alapelemként. Használja helyette a DIV-et.",
                catalog: "Katalógus",
                cube: "Kocka",
                measureGroup: "Mértékcsoport",
                measureGroupAll: "(Összes)",
                rows: "Sorok",
                columns: "Oszlopok",
                measuren: "Mértékek",
                filters: "Szűrők",
                deferUpdate: "Frissítés később",
                updateLayout: "Elrendezés frissítése",
                selectAll: "Összes kijelölése"
     }
 
    $.ig.PivotDataSelector.locale = $.ig.PivotDataSelector.locale || $.ig.locale.hu.PivotDataSelector;
	return $.ig.locale.hu.PivotDataSelector;
}));// REMOVE_FROM_COMBINED_FILES