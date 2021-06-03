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
	$.ig.locale.nl = $.ig.locale.nl || {};

    $.ig.locale.nl.PivotDataSelector = {
                invalidBaseElement: " wordt niet ondersteund als basiselement. Gebruik in plaats daarvan DIV.",
                catalog: "Catalogus",
                cube: "Kubus",
                measureGroup: "Meetgroep",
                measureGroupAll: "(Alle)",
                rows: "Rijen",
                columns: "Kolommen",
                measuren: "Meetwaarden",
                filters: "Filters",
                deferUpdate: "Update uitstellen",
                updateLayout: "Lay-out bijwerken",
                selectAll: "Alles selecteren"
     }
 
    $.ig.PivotDataSelector.locale = $.ig.PivotDataSelector.locale || $.ig.locale.nl.PivotDataSelector;
	return $.ig.locale.nl.PivotDataSelector;
}));// REMOVE_FROM_COMBINED_FILES