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
	$.ig.locale.da = $.ig.locale.da || {};

    $.ig.locale.da.PivotDataSelector = {
                invalidBaseElement: " understøttes ikke som basiselement. Brug DIV i stedet.",
                catalog: "Katalog",
                cube: "Terning",
                measureGroup: "Målgruppe",
                measureGroupAll: "(Alle)",
                rows: "Rækker",
                columns: "Kolonner",
                measuren: "Mål",
                filters: "Filtre",
                deferUpdate: "Udskyd opdatering",
                updateLayout: "Opdater layout",
                selectAll: "Vælg alle"
     }
 
    $.ig.PivotDataSelector.locale = $.ig.PivotDataSelector.locale || $.ig.locale.da.PivotDataSelector;
	return $.ig.locale.da.PivotDataSelector;
}));// REMOVE_FROM_COMBINED_FILES