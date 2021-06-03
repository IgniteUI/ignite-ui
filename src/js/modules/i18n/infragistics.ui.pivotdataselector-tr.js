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
	$.ig.locale.tr = $.ig.locale.tr || {};

    $.ig.locale.tr.PivotDataSelector = {
                invalidBaseElement: " temel öğe olarak desteklenmez. Bunun yerine DIV kullanın.",
                catalog: "Katalog",
                cube: "Küp",
                measureGroup: "Ölçü Grubu",
                measureGroupAll: "(Tümü)",
                rows: "Satırlar",
                columns: "Sütunlar",
                measuren: "Ölçü",
                filters: "Filtreler",
                deferUpdate: "Güncellemeyi Ertele",
                updateLayout: "Düzeni Güncelle",
                selectAll: "Tümünü Seç"
     }
 
    $.ig.PivotDataSelector.locale = $.ig.PivotDataSelector.locale || $.ig.locale.tr.PivotDataSelector;
	return $.ig.locale.tr.PivotDataSelector;
}));// REMOVE_FROM_COMBINED_FILES