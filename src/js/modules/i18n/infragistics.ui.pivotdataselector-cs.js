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
	$.ig.locale.cs = $.ig.locale.cs || {};

    $.ig.locale.cs.PivotDataSelector = {
                invalidBaseElement: " není podporován jako základní prvek. Místo toho použijte DIV.",
                catalog: "Katalog",
                cube: "Krychle",
                measureGroup: "Skupina opatření",
                measureGroupAll: "(Všechno)",
                rows: "Řádky",
                columns: "Sloupce",
                measuren: "Měřeno",
                filters: "Filtry",
                deferUpdate: "Odložit aktualizaci",
                updateLayout: "Aktualizovat rozložení",
                selectAll: "Vybrat vše"
     }
 
    $.ig.PivotDataSelector.locale = $.ig.PivotDataSelector.locale || $.ig.locale.cs.PivotDataSelector;
	return $.ig.locale.cs.PivotDataSelector;
}));// REMOVE_FROM_COMBINED_FILES