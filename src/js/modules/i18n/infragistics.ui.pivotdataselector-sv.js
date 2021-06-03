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
	$.ig.locale.sv = $.ig.locale.sv || {};

    $.ig.locale.sv.PivotDataSelector = {
                invalidBaseElement: " stöds inte som baselement. Använd DIV istället.",
                catalog: "Katalog",
                cube: "Kub",
                measureGroup: "Mätgrupp",
                measureGroupAll: "(Allt)",
                rows: "Rader",
                columns: "Kolumner",
                measuren: "Mätn",
                filters: "Filter",
                deferUpdate: "Uppskjuta uppdatering",
                updateLayout: "Uppdatera layout",
                selectAll: "Välj alla"
     }
 
    $.ig.PivotDataSelector.locale = $.ig.PivotDataSelector.locale || $.ig.locale.sv.PivotDataSelector;
	return $.ig.locale.sv.PivotDataSelector;
}));// REMOVE_FROM_COMBINED_FILES