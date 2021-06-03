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
	$.ig.locale.pl = $.ig.locale.pl || {};

    $.ig.locale.pl.PivotDataSelector = {
                invalidBaseElement: " nie jest obsługiwany jako element podstawowy. Zamiast tego użyj elementu DIV.",
                catalog: "Katalog",
                cube: "Sześcian",
                measureGroup: "Grupa miar",
                measureGroupAll: "(Wszystko)",
                rows: "Wiersze",
                columns: "Kolumny",
                measuren: "Miary",
                filters: "Filtry",
                deferUpdate: "Odrocz aktualizację",
                updateLayout: "Zaktualizuj układ",
                selectAll: "Zaznacz wszystko"
     }
 
    $.ig.PivotDataSelector.locale = $.ig.PivotDataSelector.locale || $.ig.locale.pl.PivotDataSelector;
	return $.ig.locale.pl.PivotDataSelector;
}));// REMOVE_FROM_COMBINED_FILES