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
	$.ig.locale.nb = $.ig.locale.nb || {};

    $.ig.locale.nb.PivotDataSelector = {
                invalidBaseElement: " støttes ikke som grunnelement. Bruk DIV i stedet.",
                catalog: "Katalog",
                cube: "Kube",
                measureGroup: "Målgruppe",
                measureGroupAll: "(Alle)",
                rows: "Rader",
                columns: "Kolonner",
                measuren: "Measuren",
                filters: "Filtre",
                deferUpdate: "Utsett oppdatering",
                updateLayout: "Oppdater oppsett",
                selectAll: "Velg alle"
     }
 
    $.ig.PivotDataSelector.locale = $.ig.PivotDataSelector.locale || $.ig.locale.nb.PivotDataSelector;
	return $.ig.locale.nb.PivotDataSelector;
}));// REMOVE_FROM_COMBINED_FILES