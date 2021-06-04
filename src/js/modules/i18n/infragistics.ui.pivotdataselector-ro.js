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
	$.ig.locale.ro = $.ig.locale.ro || {};

    $.ig.locale.ro.PivotDataSelector = {
                invalidBaseElement: " nu este acceptat ca element de bază. Folosiți în schimb DIV.",
                catalog: "Catalog",
                cube: "Cub",
                measureGroup: "Grup de măsuri",
                measureGroupAll: "(Toate)",
                rows: "Rânduri",
                columns: "Coloane",
                measuren: "Measuren",
                filters: "Filtre",
                deferUpdate: "Amânați actualizarea",
                updateLayout: "Actualizați aspectul",
                selectAll: "Selectează tot"
     }
 
    $.ig.PivotDataSelector.locale = $.ig.PivotDataSelector.locale || $.ig.locale.ro.PivotDataSelector;
	return $.ig.locale.ro.PivotDataSelector;
}));// REMOVE_FROM_COMBINED_FILES